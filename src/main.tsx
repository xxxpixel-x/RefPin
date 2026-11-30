import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { IS_DESKTOP, IS_EXTENSION_PAGE } from './config/runtime';
import './index.css';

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
