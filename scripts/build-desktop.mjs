import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { copyOcrLicenses } from './copy-ocr-licenses.mjs';

const output = new URL('../dist-desktop/', import.meta.url);
const cache = new URL('../node_modules/.cache/refpin-ocr/', import.meta.url);
const modelsDir = new URL('ocr-models/', output);
const { revision, models } = JSON.parse(await readFile(new URL('../src/engine/ocrModels.json', import.meta.url), 'utf8'));
const modelsOnly = process.argv.includes('--models-only');
await mkdir(cache, { recursive: true });
if (!modelsOnly) await mkdir(modelsDir, { recursive: true });

async function prepareModel({ code, bytes, sha256 }) {
  const name = code + '.traineddata.gz';
  const cached = new URL(sha256 + '.gz', cache);
  const verified = data => data?.length === bytes && createHash('sha256').update(data).digest('hex') === sha256;
  let data = await readFile(cached).catch(error => { if (error.code !== 'ENOENT') throw error; });
  if (!verified(data)) {
    for (const root of ['https://cdn.jsdelivr.net/gh/naptha/tessdata@' + revision,
      'https://raw.githubusercontent.com/naptha/tessdata/' + revision]) {
      try {
        const response = await fetch(root + '/4.0.0_fast/' + name, { signal: AbortSignal.timeout(45000) });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        data = Buffer.from(await response.arrayBuffer());
        if (!verified(data)) throw new Error('SHA-256 或长度不匹配');
        break;
      } catch (error) { console.warn(name + '：' + error.message); }
    }
    if (!verified(data)) throw new Error('无法准备已校验的 OCR 模型 ' + name);
    const temp = new URL(randomUUID() + '.tmp', cache);
    try { await writeFile(temp, data); await rename(temp, cached); }
    finally { await rm(temp, { force: true }); }
  }
  if (!modelsOnly) await writeFile(new URL(name, modelsDir), data);
}

await Promise.all(models.map(prepareModel));
if (!modelsOnly) {
  // 桌面版不需要 PWA 的离线缓存和安装清单。
  await rm(new URL('sw.js', output), { force: true });
  await rm(new URL('manifest.webmanifest', output), { force: true });
  const indexHtml = new URL('index.html', output);
  const html = await readFile(indexHtml, 'utf8');
  const stripped = html.replace(/^[ \t]*<link rel="manifest"[^>]*>\r?\n?/m, '');
  if (stripped === html) throw new Error('index.html 中未找到 manifest 链接');
  await writeFile(indexHtml, stripped);
  copyOcrLicenses(fileURLToPath(output));
}
