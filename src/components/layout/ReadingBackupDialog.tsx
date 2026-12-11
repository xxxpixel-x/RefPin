import { useId, useState } from 'react';
import { Modal } from '../ui/Modal';
import { Switch } from '../ui/toggles';
import { IS_EXTENSION_PAGE } from '../../config/runtime';
import { formatMessage, LocalizedError, message, useI18n, type DisplayMessage } from '../../i18n';
import { platform } from '../../platform';
import { createReadingBackup, MAX_BACKUP_BYTES, parseReadingBackup, type ParsedReadingBackup } from '../../storage/readingBackup';
import type { BackupAction } from './SettingsMenu';

interface Props {
  action: BackupAction;
  onClose: () => void;
  onBeforeExport: () => Promise<void>;
  onImport: (backup: ParsedReadingBackup) => Promise<DisplayMessage>;
}

export function ReadingBackupDialog({ action, onClose, onBeforeExport, onImport }: Props) {
  const { t } = useI18n();
  const titleId = useId();
  const [includeKey, setIncludeKey] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<DisplayMessage>();
  const [result, setResult] = useState<DisplayMessage>();
  const exporting = action === 'export';

  async function run(pick = false) {
    setBusy(true);
    setError(undefined);
    try {
      if (pick) {
        const file = await platform.pickFile({ format: 'JSON', extensions: ['json'], mime: 'application/json' });
        if (!file) return;
        if (file.size > MAX_BACKUP_BYTES) throw new LocalizedError(message('backup.tooLarge'));
        setResult(await onImport(parseReadingBackup(await file.text())));
      } else {
        await onBeforeExport();
        const backup = await createReadingBackup(includeKey);
        const date = new Date(backup.exportedAt);
        const stamp = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, '0')).join('');
        const blob = new Blob([JSON.stringify(backup)], { type: 'application/json' });
        if (blob.size > MAX_BACKUP_BYTES) throw new LocalizedError(message('backup.tooLarge'));
        const name = 'refpin-backup-' + stamp + '.json';
        // 走平台层：桌面弹系统“另存为”，浏览器交给下载。取消时留在对话框里。
        if (!await platform.saveFile(name, blob)) return;
        setResult(message(platform.nativeSave ? 'backup.saved' : 'backup.downloaded', { name }));
      }
    } catch (err) {
      setError(err instanceof LocalizedError ? err.uiMessage : message(exporting ? 'backup.exportFailed' : 'backup.importFailed'));
    } finally { setBusy(false); }
  }

  return <Modal labelledBy={titleId} onClose={() => { if (!busy) onClose(); }} className="w-[min(26rem,90vw)] p-5 text-sm">
    <h2 id={titleId} className="font-semibold">{t(exporting ? 'backup.export' : 'backup.import')}</h2>
    {result ? <p role="status" className="mt-3">{formatMessage(result)}</p> : <>
      <p className="mt-2 text-xs leading-relaxed text-paper-muted">{t(exporting ? 'backup.exportHint' : 'backup.importHint')}</p>
      {exporting && <>
        <Switch checked={includeKey} disabled={busy || IS_EXTENSION_PAGE} onChange={setIncludeKey} className="mt-4 text-sm">
          <span>{t('backup.includeKey')}</span>
        </Switch>
        {IS_EXTENSION_PAGE && <p className="mt-2 text-xs text-paper-muted">{t('backup.extensionConfig')}</p>}
        {includeKey && <p role="alert" className="mt-2 rounded-md bg-paper-goldbg p-2 text-xs text-paper-goldtext">{t('backup.keyRisk')}</p>}
      </>}
    </>}
    {error && <p role="alert" className="mt-3 text-xs text-paper-ink">{formatMessage(error)}</p>}
    <div className="mt-5 flex justify-end gap-2 text-xs">
      <button type="button" disabled={busy} onClick={onClose}
        className="rounded-md border border-paper-border px-3 py-2 hover:bg-paper-bg">{t(result ? 'common.close' : 'common.cancel')}</button>
      {!result && <button type="button" disabled={busy}
        onClick={() => void run(!exporting)}
        className="rounded-md bg-paper-ink px-3 py-2 font-medium text-paper-card disabled:opacity-60">
        {t(busy ? 'backup.working' : exporting ? (platform.nativeSave ? 'backup.save' : 'backup.download') : 'backup.choose')}
      </button>}
    </div>
  </Modal>;
}
