// 扩展内阅读主题同步到 chrome.storage.local，注入网页的预览浮卡据此换肤。
// 网页版与桌面版没有扩展存储，调用即为空操作。
export const THEME_STORAGE_KEY = 'refpin.theme.v1';
export type MirroredTheme = 'light' | 'sepia' | 'dark';

function extensionStorage() {
  return typeof chrome !== 'undefined' && chrome.runtime?.id ? chrome.storage?.local : undefined;
}

export function mirrorTheme(theme: MirroredTheme) {
  try { void extensionStorage()?.set({ [THEME_STORAGE_KEY]: theme }).catch(() => {}); } catch { /* 扩展上下文已失效。 */ }
}

export function parseMirroredTheme(value: unknown): MirroredTheme | null {
  return value === 'light' || value === 'sepia' || value === 'dark' ? value : null;
}

/** 读取并订阅扩展主题；返回取消订阅函数。 */
export function watchMirroredTheme(onTheme: (theme: MirroredTheme | null) => void): () => void {
  const storage = extensionStorage();
  if (!storage) return () => {};
  void storage.get(THEME_STORAGE_KEY).then(row => onTheme(parseMirroredTheme(row[THEME_STORAGE_KEY]))).catch(() => {});
  const listener = (changes: Record<string, { newValue?: unknown }>, area: string) => {
    if (area === 'local' && THEME_STORAGE_KEY in changes) onTheme(parseMirroredTheme(changes[THEME_STORAGE_KEY].newValue));
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
