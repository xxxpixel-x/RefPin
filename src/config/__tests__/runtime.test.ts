import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => vi.unstubAllGlobals());

it.each([
  ['Windows 桌面窗口', { location: { protocol: 'http:' }, __TAURI_INTERNALS__: {} }, true],
  ['普通网页', { location: { protocol: 'http:' } }, false],
  ['扩展页面', { location: { protocol: 'chrome-extension:' } }, false],
  ['无窗口环境', undefined, false],
])('%s 的桌面标识', async (_, host, expected) => {
  vi.resetModules();
  vi.stubGlobal('window', host);
  const { IS_DESKTOP } = await import('../runtime');
  expect(IS_DESKTOP).toBe(expected);
});
