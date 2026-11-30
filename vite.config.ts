import { readFile } from 'node:fs/promises';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { models } from './src/engine/ocrModels.json';

// 保留原始 gzip 字节供引擎校验；Vite 的静态文件中间件会对 .gz 设置 Content-Encoding。
const serveOcrModels: Plugin = {
  name: 'refpin-bundled-ocr',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/ocr-models', async (request, response, next) => {
      const model = models.find(item => request.url === '/' + item.code + '.traineddata.gz');
      if (!model) return next();
      try {
        const data = await readFile(new URL('./node_modules/.cache/refpin-ocr/' + model.sha256 + '.gz', import.meta.url));
        response.setHeader('Content-Type', 'application/octet-stream');
        response.end(data);
      } catch (error) { next(error); }
    });
  },
};

export default defineConfig(({ mode }) => ({
  base: './',
  define: mode === 'desktop' ? {
    'import.meta.env.VITE_OCR_MODEL_BASE_URL': JSON.stringify('./ocr-models'),
  } : {},
  plugins: [react(), ...(mode === 'desktop' ? [serveOcrModels] : [])],
  optimizeDeps: mode === 'desktop' ? {
    // 首次使用文件或 HTTP 插件时重新优化会刷新页面，丢失已领取的冷启动路径。
    include: ['@tauri-apps/api/core', '@tauri-apps/api/event', '@tauri-apps/plugin-dialog', '@tauri-apps/plugin-fs', '@tauri-apps/plugin-http'],
  } : {},
  build: {
    outDir: mode === 'desktop' ? 'dist-desktop' : 'dist',
  },
  server: mode === 'desktop' ? {
    host: '127.0.0.1',
    port: 1420,
    strictPort: true,
    watch: { ignored: ['**/src-tauri/**'] },
  } : {
    port: 5173,
    host: true,
  },
}));
