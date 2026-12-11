export interface PdfPath { path: string; name: string }
export type PickedPdf = File | PdfPath;
export type OpenFileListener = (source: PickedPdf | FileSystemFileHandle) => void;
export interface FileKind { format: string; extensions: string[]; mime: string }
export type WindowTheme = 'light' | 'dark';

export interface ReaderPlatform {
  extensionBridge: boolean;
  browserAI: boolean;
  pathArchives: boolean;
  bundledOcr: boolean;
  nativeSave: boolean;
  limits: { archives: number; pdfs: number; pdfBytes: number };
  fetchRemote(url: string, init?: RequestInit): Promise<Response>;
  pickPdf(): Promise<PickedPdf | null>;
  readPdfByPath(path: string): Promise<Blob>;
  onOpenFile(cb: OpenFileListener, onError: () => void): () => void;
  saveFile(name: string, bytes: Blob | Uint8Array): Promise<boolean>;
  /** 选一个任意类型的本地文件并读成 File；取消返回 null。 */
  pickFile(kind: FileKind): Promise<File | null>;
  /** 让原生窗口外壳（标题栏）跟随阅读主题；浏览器里无事可做。 */
  setWindowTheme(theme: WindowTheme): void;
  /** 安装平台外壳行为（如屏蔽桌面 WebView 的默认右键菜单），返回卸载函数。 */
  installShell(): () => void;
}

function chooseFile(accept: string): Promise<File | null> {
  return new Promise(resolve => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.hidden = true;
    const finish = (file: File | null) => { input.remove(); resolve(file); };
    input.onchange = () => finish(input.files?.[0] ?? null);
    input.oncancel = () => finish(null);
    document.body.append(input);
    input.click();
  });
}

export const web: ReaderPlatform = {
  extensionBridge: true,
  browserAI: true,
  pathArchives: false,
  bundledOcr: false,
  nativeSave: false,
  limits: { archives: 30, pdfs: 5, pdfBytes: 15 * 1024 * 1024 },
  fetchRemote: (url, init) => fetch(url, init),
  pickPdf: () => chooseFile('application/pdf'),
  pickFile: ({ extensions, mime }) => chooseFile([...extensions.map(ext => '.' + ext), mime].join(',')),
  setWindowTheme() { /* 浏览器窗口外壳由浏览器自己管理。 */ },
  installShell: () => () => {},
  async readPdfByPath() { throw new Error('File path unavailable'); },
  onOpenFile(cb) {
    let active = true;
    if ('launchQueue' in window) {
      const queue = window.launchQueue as { setConsumer(cb: (params: { files?: FileSystemFileHandle[] }) => void): void };
      queue.setConsumer(({ files }) => {
        const handle = files?.find(item => item.kind === 'file' && /\.pdf$/i.test(item.name));
        if (active && handle) cb(handle);
      });
    }
    return () => { active = false; };
  },
  async saveFile(name, bytes) {
    const url = URL.createObjectURL(bytes instanceof Blob ? bytes : new Blob([bytes]));
    const anchor = document.createElement('a');
    try {
      anchor.href = url;
      anchor.download = name;
      document.body.append(anchor);
      anchor.click();
      return true;
    } finally {
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  },
};
