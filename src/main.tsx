import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { IS_DESKTOP, IS_EXTENSION_PAGE } from './config/runtime';
import { installTooltips } from './components/ui/tooltip';
import { platform } from './platform';
import { useReaderStore } from './store/useReaderStore';
import './index.css';

// 原生窗口外壳跟随阅读主题：暖纸按浅色处理。
const syncWindowTheme = (theme: string) => platform.setWindowTheme(theme === 'dark' ? 'dark' : 'light');
syncWindowTheme(useReaderStore.getState().theme);
useReaderStore.subscribe((state, previous) => { if (state.theme !== previous.theme) syncWindowTheme(state.theme); });
platform.installShell();
installTooltips();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

if (import.meta.env.PROD && import.meta.env.MODE !== 'desktop' &&
    !IS_DESKTOP && !IS_EXTENSION_PAGE && 'serviceWorker' in navigator) {
  void navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {
    // Private sessions may disable offline installation.
  });
}
