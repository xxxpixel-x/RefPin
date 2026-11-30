import { web, type ReaderPlatform } from './web';

// 扩展页沿用浏览器选择器和下载，由扩展自己的权限处理跨域请求。
export const extension: ReaderPlatform = { ...web, extensionBridge: false };
