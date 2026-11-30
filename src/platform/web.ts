export interface PdfPath { path: string; name: string }
export type PickedPdf = File | PdfPath;
export type OpenFileListener = (source: PickedPdf | FileSystemFileHandle) => void;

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
}

export const web: ReaderPlatform = {
  extensionBridge: true,
  browserAI: true,
  pathArchives: false,
  bundledOcr: false,
  nativeSave: false,
  limits: { archives: 30, pdfs: 5, pdfBytes: 15 * 1024 * 1024 },
  fetchRemote: (url, init) => fetch(url, init),
  pickPdf() {
    return new Promise(resolve => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'application/pdf';
      input.hidden = true;
      const finish = (file: File | null) => { input.remove(); resolve(file); };
      input.onchange = () => finish(input.files?.[0] ?? null);
      input.oncancel = () => finish(null);
      document.body.append(input);
      input.click();
    });
  },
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
