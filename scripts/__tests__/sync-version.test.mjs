import { expect, it } from 'vitest';
import { planVersionSync } from '../sync-version.mjs';

const manifest = 'src/extension/manifest.json';
const tauri = 'src-tauri/tauri.conf.json';
const cargo = 'src-tauri/Cargo.toml';
const lock = 'src-tauri/Cargo.lock';
const local = '[[package]]\nname = "reader"\nversion = "1.0.0"\n';
const registry = local + 'source = "registry+https://example.com/index"\n';
const library = '[[package]]\nname = "library"\nversion = "1.0.0"\n';

const files = {
  'package.json': '{"name":"site","version":"1.2.3"}',
  [manifest]: '{ "manifest_version": 3, "version": "1.0.0" }\n',
  [tauri]: '{\r\n  "plugin": { "version": "1.0.0" },\r\n  "version": "1.0.0"\r\n}\r\n',
  [cargo]: "[package]\r\nname = 'reader'\r\nversion = '1.0.0' # app\r\n[dependencies.library]\r\nversion = '1.0.0'\r\n",
  [lock]: 'version = 4\n\n' + registry + '\n' + local + '\n' + library,
};

it('以 npm 版本为准，仅改两个 JSON 顶层和 Cargo 本包，保留其他版本、注释和换行', () => {
  const { changes } = planVersionSync(files);
  expect(Object.fromEntries(changes)).toEqual({
    [manifest]: '{ "manifest_version": 3, "version": "1.2.3" }\n',
    [tauri]: files[tauri].replace('"1.0.0"\r\n}', '"1.2.3"\r\n}'),
    [cargo]: files[cargo].replace("'1.0.0' # app", "'1.2.3' # app"),
    [lock]: 'version = 4\n\n' + registry + '\n' + local.replace('1.0.0', '1.2.3') + '\n' + library,
  });
});

it('重复同步无需写入，单文件漂移时只报告该文件', () => {
  const synced = { ...files, ...Object.fromEntries(planVersionSync(files).changes) };
  expect(planVersionSync(synced)).toEqual({ version: '1.2.3', changes: [] });
  expect(planVersionSync({ ...synced, [lock]: files[lock] }).changes).toEqual([[lock, synced[lock]]]);
});

it('锁文件末尾的本包和同名注册表依赖可以有完全相同的前几行', () => {
  const contents = registry + '\n' + local;
  const { changes } = planVersionSync({ ...files, [lock]: contents });
  expect(Object.fromEntries(changes)[lock]).toBe(registry + '\n' + local.replace('1.0.0', '1.2.3'));
});

it.each([registry + library, local + local])('锁文件缺少本包或含有重复本包时终止', contents => {
  expect(() => planVersionSync({ ...files, [lock]: contents })).toThrow(/Cargo\.lock/);
});

it('其他表或嵌套对象的版本不能替代缺失的本包版本', () => {
  const missing = files[cargo].replace("version = '1.0.0' # app", '');
  expect(() => planVersionSync({ ...files, [cargo]: missing })).toThrow(/Cargo\.toml/);
  expect(() => planVersionSync({ ...files, [tauri]: '{"plugin":{"version":"1.0.0"}}' })).toThrow(/tauri\.conf\.json/);
});
