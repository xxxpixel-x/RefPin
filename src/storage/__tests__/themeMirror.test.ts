import { afterEach, expect, it, vi } from 'vitest';
import { mirrorTheme, parseMirroredTheme, THEME_STORAGE_KEY, watchMirroredTheme } from '../themeMirror';

afterEach(() => vi.unstubAllGlobals());

function stubChrome(initial?: unknown) {
  const listeners = new Set<(changes: Record<string, { newValue?: unknown }>, area: string) => void>();
  const local = {
    get: vi.fn().mockResolvedValue(initial === undefined ? {} : { [THEME_STORAGE_KEY]: initial }),
    set: vi.fn().mockResolvedValue(undefined),
  };
  vi.stubGlobal('chrome', {
    runtime: { id: 'refpin' },
    storage: { local, onChanged: { addListener: (fn: never) => listeners.add(fn), removeListener: (fn: never) => listeners.delete(fn) } },
  });
  return { local, listeners };
}

it('只接受三种主题值', () => {
  expect(['light', 'sepia', 'dark', 'blue', null].map(parseMirroredTheme)).toEqual(['light', 'sepia', 'dark', null, null]);
});

it('扩展里切主题时写入扩展存储，网页与桌面不写', () => {
  mirrorTheme('dark');
  const { local } = stubChrome();
  mirrorTheme('sepia');
  expect(local.set).toHaveBeenCalledOnce();
  expect(local.set).toHaveBeenCalledWith({ [THEME_STORAGE_KEY]: 'sepia' });
});

it('注入页读取已存主题并跟随后续修改，取消后不再通知', async () => {
  const { listeners } = stubChrome('sepia');
  const seen: unknown[] = [];
  const stop = watchMirroredTheme(theme => seen.push(theme));
  await vi.waitFor(() => expect(seen).toEqual(['sepia']));
  for (const fn of listeners) {
    fn({ [THEME_STORAGE_KEY]: { newValue: 'dark' } }, 'local');
    fn({ other: { newValue: 'x' } }, 'local');
    fn({ [THEME_STORAGE_KEY]: { newValue: 'light' } }, 'session');
  }
  expect(seen).toEqual(['sepia', 'dark']);
  stop();
  expect(listeners.size).toBe(0);
});
