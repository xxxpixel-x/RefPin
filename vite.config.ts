import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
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
