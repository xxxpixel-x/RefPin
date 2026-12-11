import { useEffect, useRef } from 'react';
import { Modal } from '../ui/Modal';
import { X } from 'lucide-react';
import { t } from '../../i18n/core';
import type { MessageKey } from '../../i18n/types';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const mod = isMac ? '⌘' : 'Ctrl';

const SHORTCUTS = [
  { keys: [mod, 'K'], label: 'shortcuts.palette' },
  { keys: [mod, 'F'], label: 'shortcuts.search' },
  { keys: ['S'], label: 'shortcuts.snip' },
  { keys: ['['], label: 'shortcuts.assets' },
  { keys: [']'], label: 'shortcuts.dock' },
  { keys: ['G'], label: 'shortcuts.glossary' },
  { keys: ['T'], label: 'shortcuts.translate' },
  { keys: ['R'], label: 'shortcuts.ruler' },
  { keys: ['Alt', '↑ / ↓'], label: 'shortcuts.rulerStep' },
  { keys: ['Alt', '← / →'], label: 'shortcuts.history' },
  { keys: ['Esc'], label: 'shortcuts.close' },
  { keys: ['?'], label: 'shortcuts.help' },
] as const satisfies ReadonlyArray<{ keys: readonly string[]; label: MessageKey }>;

export function ShortcutHelp({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { closeRef.current?.focus(); }, []);

  return (
    <Modal labelledBy="shortcut-help-title" onClose={onClose} className="w-[min(24rem,calc(100vw-32px))] p-4">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 id="shortcut-help-title" className="text-sm font-semibold">{t('shortcuts.title')}</h2>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t('common.close')}
            className="rounded-md p-1 text-paper-muted hover:bg-paper-bg hover:text-paper-ink">
            <X size={15} />
          </button>
        </div>
        <dl className="space-y-1.5">
          {SHORTCUTS.map(({ keys, label }) => (
            <div key={label} className="flex items-center justify-between gap-3 text-xs">
              <dt className="text-paper-muted">{t(label)}</dt>
              <dd className="flex shrink-0 items-center gap-1">
                {keys.map(key => (
                  <kbd key={key} className="rounded border border-paper-border bg-paper-bg px-1.5 py-0.5 font-mono text-xs text-paper-ink">{key}</kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Modal>
  );
}
