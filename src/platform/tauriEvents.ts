// 桌面版“打开文件”用到的两次 Tauri 调用。单独成模块，网页与扩展构建不会加载 @tauri-apps/api，测试也能直接替换。
export async function listenOpenPdf(handler: () => void): Promise<() => void> {
  const { listen } = await import('@tauri-apps/api/event');
  return listen('refpin-open-pdf', handler);
}

export async function takePendingPdf(): Promise<string | null> {
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<string | null>('take_pending_pdf');
}
