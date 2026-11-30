export const IS_EXTENSION_PAGE = typeof window !== 'undefined' && window.location.protocol === 'chrome-extension:';
export const IS_DESKTOP = typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
