import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { copyOcrLicenses } from './copy-ocr-licenses.mjs';

const output = new URL('../dist-desktop/', import.meta.url);
// Vite 会把 public/sw.js 一并复制，桌面安装包直接读取本地资源。
rmSync(new URL('sw.js', output), { force: true });
copyOcrLicenses(fileURLToPath(output));
