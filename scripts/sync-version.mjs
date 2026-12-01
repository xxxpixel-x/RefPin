import { randomUUID } from 'node:crypto';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const manifest = 'src/extension/manifest.json';
const tauri = 'src-tauri/tauri.conf.json';
const cargo = 'src-tauri/Cargo.toml';
const lock = 'src-tauri/Cargo.lock';
const root = new URL('../', import.meta.url);

function updateJsonVersion(text, version, file) {
  const current = JSON.parse(text).version;
  if (typeof current !== 'string') throw new Error(file + ' 缺少顶层 version 字段');
  if (current === version) return text;

  // 仅替换顶层值，保留紧凑数组、缩进和换行。嵌套的同名字段可能在它之前。
  for (const match of text.matchAll(/("version"\s*:\s*)"(?:\\.|[^"\\])*"/g)) {
    const start = match.index + match[1].length;
    const next = text.slice(0, start) + JSON.stringify(version) + text.slice(match.index + match[0].length);
    if (JSON.parse(next).version === version) return next;
  }
  throw new Error(file + ' 无法定位顶层 version 字段');
}

const nameField = /^[ \t]*name[ \t]*=[ \t]*["']([^"'\r\n]+)["']/m;
const versionField = /^([ \t]*version[ \t]*=[ \t]*)(["'])[^"'\r\n]*\2/m;

function updateCargoTable(text, file, version, matches) {
  const tables = text.split(/(?=^[ \t]*\[[^\r\n]+\][ \t]*(?:#[^\r\n]*)?\r?$)/m);
  const selected = tables.filter(matches);
  if (selected.length !== 1) throw new Error(file + ' 应当恰有一个本包条目，找到 ' + selected.length + ' 个');
  const [table] = selected;
  const name = table.match(nameField)?.[1];
  if (!name || !versionField.test(table)) throw new Error(file + ' 的本包条目缺少 name 或 version 字段');
  tables[tables.indexOf(table)] = table.replace(versionField, (_, prefix, quote) => prefix + quote + version + quote);
  return { name, text: tables.join('') };
}

export function planVersionSync(files) {
  const { version } = JSON.parse(files['package.json']);
  if (typeof version !== 'string' || !version) throw new Error('package.json 缺少 version 字段');

  const crate = updateCargoTable(files[cargo], cargo, version, table => /^[ \t]*\[package\]/.test(table));
  const localCrate = updateCargoTable(files[lock], lock, version, table =>
    /^[ \t]*\[\[package\]\]/.test(table) && !/^[ \t]*source[ \t]*=/m.test(table) &&
    table.match(nameField)?.[1] === crate.name);

  const updated = {
    [manifest]: updateJsonVersion(files[manifest], version, manifest),
    [tauri]: updateJsonVersion(files[tauri], version, tauri),
    [cargo]: crate.text,
    [lock]: localCrate.text,
  };
  return { version, changes: Object.entries(updated).filter(([file, text]) => files[file] !== text) };
}

async function main(args) {
  const check = args.length === 1 && args[0] === '--check';
  if (args.length && !check) throw new Error('用法：node scripts/sync-version.mjs [--check]');
  const files = {};
  for (const file of ['package.json', manifest, tauri, cargo, lock]) {
    files[file] = await readFile(new URL(file, root), 'utf8');
  }
  const { version, changes } = planVersionSync(files);
  if (check && changes.length) {
    throw new Error('以下文件与 package.json 的 ' + version + ' 不一致，请运行 npm run version:sync\n' +
      changes.map(([file]) => file).join('\n'));
  }
  for (const [file, text] of changes) {
    const target = new URL(file, root);
    const temp = new URL(file + '.' + randomUUID() + '.tmp', root);
    try {
      await writeFile(temp, text);
      await rename(temp, target);
    } finally {
      await rm(temp, { force: true });
    }
    console.log('已同步 ' + file);
  }
  console.log('版本一致 ' + version);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
