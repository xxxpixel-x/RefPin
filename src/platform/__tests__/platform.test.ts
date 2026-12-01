import { afterEach, expect, it, vi } from 'vitest';

const native = vi.hoisted(() => ({
  fetch: vi.fn(), readFile: vi.fn(), writeFile: vi.fn(), open: vi.fn(), save: vi.fn(),
  listen: vi.fn(), invoke: vi.fn(),
}));
vi.mock('@tauri-apps/plugin-http', () => ({ fetch: native.fetch }));
vi.mock('@tauri-apps/plugin-fs', () => ({ readFile: native.readFile, writeFile: native.writeFile }));
vi.mock('@tauri-apps/plugin-dialog', () => ({ open: native.open, save: native.save }));
vi.mock('../tauriEvents', () => ({ listenOpenPdf: native.listen, takePendingPdf: native.invoke }));

function runtime(protocol: string, desktop = false) {
  vi.resetModules();
  vi.stubGlobal('window', { location: { protocol }, ...(desktop && { __TAURI_INTERNALS__: {} }) });
  return import('..');
}
afterEach(() => { vi.unstubAllGlobals(); vi.resetAllMocks(); });

it.each([
  ['https:', false, true, true, 30, 5, 15],
  ['chrome-extension:', false, false, true, 30, 5, 15],
  ['http:', true, false, false, 300, 30, 128],
] as const)('根据窗口选择平台 %s / %s', async (protocol, desktop, bridge, browserAI, archives, pdfs, mib) => {
  const { platform } = await runtime(protocol, desktop);
  expect(platform).toMatchObject({ extensionBridge: bridge, browserAI, bundledOcr: desktop, pathArchives: desktop,
    limits: { archives, pdfs, pdfBytes: mib * 1024 * 1024 } });
});

it('网页与扩展透传浏览器请求及凭据策略', async () => {
  const browserFetch = vi.fn().mockResolvedValue(new Response());
  vi.stubGlobal('fetch', browserFetch);
  for (const protocol of ['https:', 'chrome-extension:']) {
    const { fetchRemote } = await runtime(protocol);
    const init = { credentials: 'include' as const };
    await fetchRemote('https://publisher.example/p.pdf', init);
    expect(browserFetch).toHaveBeenLastCalledWith('https://publisher.example/p.pdf', init);
  }
  expect(native.fetch).not.toHaveBeenCalled();
});

it('桌面直连学术站点，保留 PDF 头部、长度与重定向校验', async () => {
  await runtime('http:', true);
  const { openRemotePdf, MAX_REMOTE_PDF_BYTES } = await import('../../services/arxivFetch');
  const { canUseExtensionSettings, DEFAULT_TRANSLATE_CONFIG, browserModelReady } = await import('../../services/translator');
  expect(canUseExtensionSettings(DEFAULT_TRANSLATE_CONFIG)).toBe(false);
  const availability = vi.fn().mockResolvedValue('available');
  expect(await browserModelReady({ availability }, {})).toBe(false);
  expect(availability).not.toHaveBeenCalled();
  const signal = new AbortController().signal;
  const paper = { pdfUrl: 'https://arxiv.org/pdf/1706.03762', displayName: 'p.pdf' };
  native.fetch.mockResolvedValueOnce(new Response('%PDF-1.5'))
    .mockResolvedValueOnce(new Response('HTML'))
    .mockResolvedValueOnce(new Response('%PDF-', { headers: { 'Content-Length': String(MAX_REMOTE_PDF_BYTES + 1) } }))
    .mockResolvedValueOnce(new Response(null, { status: 302 }));
  expect(await (await openRemotePdf(paper, signal)).text()).toBe('%PDF-1.5');
  expect(native.fetch).toHaveBeenCalledWith(paper.pdfUrl, expect.objectContaining({ signal, maxRedirections: 0 }));
  for (let i = 0; i < 3; i++) await expect(openRemotePdf(paper, signal)).rejects.toThrow();
  await expect(openRemotePdf({ ...paper, pdfUrl: 'http://127.0.0.1/p.pdf' }, signal)).rejects.toThrow();
  expect(native.fetch).toHaveBeenCalledTimes(4);
});

it('选择文件只取得路径，另存为只写入用户确认的位置', async () => {
  const { pickPdf, saveFile } = await runtime('http:', true);
  const path = 'C:\\论文\\图 表.pdf';
  native.open.mockResolvedValueOnce(path).mockResolvedValueOnce(null);
  expect(await pickPdf()).toEqual({ path, name: '图 表.pdf' });
  expect(await pickPdf()).toBeNull();
  expect(native.readFile).not.toHaveBeenCalled();
  native.save.mockResolvedValueOnce(null).mockResolvedValueOnce('D:\\笔记.zip');
  const data = new Blob(['PK']);
  expect(await saveFile('笔记.zip', data)).toBe(false);
  expect(native.writeFile).not.toHaveBeenCalled();
  expect(await saveFile('笔记.zip', data)).toBe(true);
  expect(native.writeFile).toHaveBeenCalledWith('D:\\笔记.zip', new Uint8Array([80, 75]));
});

it('先订阅再领取冷启动路径，已打开窗口可接收第二次启动', async () => {
  const { onOpenFile } = await runtime('http:', true);
  const cb = vi.fn(), failed = vi.fn(), unlisten = vi.fn();
  native.listen.mockResolvedValue(unlisten);
  native.invoke.mockResolvedValueOnce('C:\\a.pdf').mockResolvedValueOnce('C:\\b.pdf');
  const stale = onOpenFile(cb, failed);
  stale();
  const stop = onOpenFile(cb, failed);
  await vi.waitFor(() => expect(cb).toHaveBeenCalledWith({ path: 'C:\\a.pdf', name: 'a.pdf' }));
  // 被丢弃的那次订阅随即取消，只有最后一次订阅会领取路径。
  expect(native.listen).toHaveBeenCalledTimes(2);
  const notify = native.listen.mock.calls[1][0];
  notify();
  await vi.waitFor(() => expect(cb).toHaveBeenCalledWith({ path: 'C:\\b.pdf', name: 'b.pdf' }));
  stop();
  notify();
  await Promise.resolve();
  expect(native.invoke).toHaveBeenCalledTimes(2);
  expect(unlisten).toHaveBeenCalledTimes(2);
  expect(failed).not.toHaveBeenCalled();
});
