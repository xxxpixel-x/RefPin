import { IS_DESKTOP, IS_EXTENSION_PAGE } from '../config/runtime';
import { desktop } from './desktop';
import { extension } from './extension';
import { web } from './web';

export const platform = IS_DESKTOP ? desktop : IS_EXTENSION_PAGE ? extension : web;
export const { fetchRemote, pickPdf, pickFile, readPdfByPath, onOpenFile, saveFile } = platform;
export type { PickedPdf, PdfPath, FileKind, WindowTheme } from './web';
