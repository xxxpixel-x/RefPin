import { LocalizedError, message, t } from '../i18n/core';
import { listenOpenPdf, takePendingPdf } from './tauriEvents';
import type { PdfPath, ReaderPlatform } from './web';

function pdfPath(path: string): PdfPath {
  return { path, name: path.split(/[/\\]/).pop() || path };
}

export const desktop: ReaderPlatform = {
  extensionBridge: false,
  browserAI: false,
  pathArchives: true,
  bundledOcr: true,
  nativeSave: true,
  limits: { archives: 300, pdfs: 30, pdfBytes: 128 * 1024 * 1024 },
  async fetchRemote(url, init) {
    const { fetch } = await import('@tauri-apps/plugin-http');
    // 插件通过 maxRedirections 控制 Rust 客户端；RequestInit.redirect 本身不会传过去。
    const rejectRedirect = init?.redirect === 'error';
    const response = await fetch(url, { ...init, ...(rejectRedirect && { maxRedirections: 0 }) });
    if (rejectRedirect && response.status >= 300 && response.status < 400) {
      await response.body?.cancel();
      throw new TypeError('Unexpected redirect');
    }
    return response;
  },
  async pickPdf() {
    const { open } = await import('@tauri-apps/plugin-dialog');
    const path = await open({ multiple: false, directory: false,
      filters: [{ name: t('file.format', { format: 'PDF' }), extensions: ['pdf'] }] });
    return path ? pdfPath(path) : null;
  },
  async pickFile({ format, extensions, mime }) {
    const { open } = await import('@tauri-apps/plugin-dialog');
    const path = await open({ multiple: false, directory: false,
      filters: [{ name: t('file.format', { format }), extensions }] });
    if (!path) return null;
    const { readFile } = await import('@tauri-apps/plugin-fs');
    return new File([await readFile(path)], pdfPath(path).name, { type: mime });
  },
  setWindowTheme(theme) {
    void import('@tauri-apps/api/window')
      .then(({ getCurrentWindow }) => getCurrentWindow().setTheme(theme))
      .catch(() => { /* 旧系统不支持切换标题栏主题时保持系统外观。 */ });
  },
  installShell() {
    // WebView2 默认右键菜单（返回、刷新、打印…）会暴露网页外壳，刷新还会丢掉阅读状态。
    // 输入框和已选中的文字保留系统菜单，方便复制粘贴；开发构建保留以便“检查元素”。
    const onContextMenu = (event: MouseEvent) => {
      if (import.meta.env.DEV) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input, textarea, [contenteditable=""], [contenteditable="true"]')) return;
      if (window.getSelection()?.toString().trim()) return;
      event.preventDefault();
    };
    document.addEventListener('contextmenu', onContextMenu);
    return () => document.removeEventListener('contextmenu', onContextMenu);
  },
  async readPdfByPath(path) {
    try {
      const { readFile } = await import('@tauri-apps/plugin-fs');
      return new Blob([await readFile(path)], { type: 'application/pdf' });
    } catch {
      throw new LocalizedError(message('archive.pathMissing', { name: pdfPath(path).name }));
    }
  },
  onOpenFile(cb, onError) {
    let active = true;
    let unlisten: (() => void) | undefined;
    void (async () => {
      let reading = Promise.resolve();
      const drain = () => {
        reading = reading.then(async () => {
          if (!active) return;
          const path = await takePendingPdf();
          if (active && path) cb(pdfPath(path));
        }).catch(() => { if (active) onError(); });
      };
      unlisten = await listenOpenPdf(drain);
      if (active) drain();
      else unlisten();
    })().catch(() => { if (active) onError(); });
    return () => { active = false; unlisten?.(); };
  },
  async saveFile(name, bytes) {
    const { save } = await import('@tauri-apps/plugin-dialog');
    const extension = name.split('.').pop()!;
    const path = await save({ defaultPath: name,
      filters: [{ name: t('file.format', { format: extension.toUpperCase() }), extensions: [extension] }] });
    if (!path) return false;
    const { writeFile } = await import('@tauri-apps/plugin-fs');
    await writeFile(path, bytes instanceof Blob ? new Uint8Array(await bytes.arrayBuffer()) : bytes);
    return true;
  },
};
