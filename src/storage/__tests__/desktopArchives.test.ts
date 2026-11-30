import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { PaperArchive } from '../../types/paper';

const readFile = vi.hoisted(() => vi.fn());
vi.mock('@tauri-apps/plugin-fs', () => ({ readFile }));
const row: PaperArchive = { paperHash: 'b'.repeat(64), fileName: '图.pdf', localPath: 'D:\\论文\\图.pdf',
  numPages: 2, lastPage: 2, lastScrollTop: 800, scale: 1, lastOpenedAt: 10, hasCachedPdf: false, pinnedItems: [], highlights: [] };
const signal = new AbortController().signal;
beforeEach(() => {
  vi.resetModules();
  vi.stubGlobal('window', { location: { protocol: 'http:' }, __TAURI_INTERNALS__: {} });
});
afterEach(() => { vi.unstubAllGlobals(); vi.resetAllMocks(); });

it('路径档案直接读取原件，已选文件不写入 PDF 缓存', async () => {
  const { reopenArchivedPdf, savePdfBlob } = await import('../paperDb');
  const open = vi.fn();
  vi.stubGlobal('indexedDB', { open });
  readFile.mockResolvedValue(new TextEncoder().encode('%PDF-本地'));
  const file = await reopenArchivedPdf(row, signal);
  expect(await file?.text()).toBe('%PDF-本地');
  expect(readFile).toHaveBeenCalledWith(row.localPath);
  expect(await savePdfBlob(row.paperHash, file!)).toBe(false);
  expect(open).not.toHaveBeenCalled();
});

it('原件已移动时提示重新选择，不显示底层错误或打开其他来源', async () => {
  const { reopenArchivedPdf } = await import('../paperDb');
  readFile.mockRejectedValue(new Error('system path'));
  await expect(reopenArchivedPdf({ ...row, remoteUrl: 'https://example.org/paper.pdf' }, signal)).rejects.toMatchObject({
    uiMessage: { key: 'archive.pathMissing', params: { name: '图.pdf' } },
  });
});

it('恢复更新的备份时保留本机路径，其他设备的路径和私有链接不能导入', async () => {
  const { planArchiveImport } = await import('../paperDb');
  const imported = { ...row, localPath: 'E:\\foreign.pdf', remoteUrl: 'https://example.org/private.pdf', lastOpenedAt: 11 };
  expect(planArchiveImport([row], [imported]).updates[0]).toEqual({ ...row, lastOpenedAt: 11 });
  const fresh = planArchiveImport([], [imported]).updates[0];
  expect(fresh.localPath).toBeUndefined();
  expect(fresh.remoteUrl).toBeUndefined();
});
