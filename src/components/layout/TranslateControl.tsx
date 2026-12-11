import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, Check, Languages, Loader2, Settings, Square } from 'lucide-react';
import clsx from 'clsx';
import { IS_EXTENSION_PAGE } from '../../config/runtime';
import { platform } from '../../platform';
import { formatMessage, message, t, type DisplayMessage } from '../../i18n';
import type { PaperTranslationController } from '../../services/usePaperTranslation';
import { TranslateConnectionTest } from './TranslateConnectionTest';
import { SecretInput } from '../ui/fields';
import {
  TRANSLATE_PRESETS,
  readerTranslator,
  testExtensionTranslation,
  usesFreeTranslateChannel,
  type TranslateConfig,
  type TranslateDisplayMode,
} from '../../services/translator';

interface TranslateControlProps {
  translation: PaperTranslationController;
  numPages: number;
}

const fieldBox = 'mt-1 w-full rounded-lg border border-paper-border bg-paper-card px-2.5 py-1.5 text-xs text-paper-ink transition';
const fieldClass = fieldBox + ' outline-none focus:border-paper-gold aria-[invalid=true]:border-paper-goldtext';
const panelClass = 'absolute left-0 top-full z-50 mt-1.5 w-80 max-w-[calc(100vw-24px)] rounded-xl border border-paper-border bg-paper-card p-3 text-xs text-paper-ink shadow-float';

export function TranslateControl({ translation, numPages }: TranslateControlProps) {
  const {
    displayMode,
    doneCount,
    running,
    config,
    extensionSettings,
    settingsOpen,
    setSettingsOpen,
    updateConfig,
    setMode,
    toggleTranslate,
    consentPending,
    acceptConsent,
    dismissConsent,
    resume,
    stop,
  } = translation;

  const [draft, setDraft] = useState<TranslateConfig>(config);
  const [editingLocally, setEditingLocally] = useState(false);
  const summary = editingLocally ? null : extensionSettings?.summary;
  const [notice, setNotice] = useState<DisplayMessage | null>(null);
  const [noticeOk, setNoticeOk] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  useEffect(() => {
    if (!settingsOpen) { setEditingLocally(false); return; }
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setSettingsOpen(false);
        setNotice(null);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSettingsOpen(false);
        setNotice(null);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [settingsOpen, setSettingsOpen]);

  useEffect(() => {
    if (!consentPending) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) dismissConsent();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissConsent();
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [consentPending, dismissConsent]);

  const openCustomApiSettings = () => {
    dismissConsent();
    setEditingLocally(true);
    setDraft({ ...config, provider: 'openai' });
    setNotice(null);
    setSettingsOpen(true);
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    const next: TranslateConfig = {
      ...draft,
      apiBaseUrl: draft.apiBaseUrl.trim(),
      model: draft.model.trim(),
      apiKey: draft.apiKey.trim(),
      ...(!IS_EXTENSION_PAGE && (editingLocally || config.provider === 'openai' || draft.provider === 'openai') && { webOnly: true }),
    };
    if (next.provider !== 'free' && (!/^https?:\/\//i.test(next.apiBaseUrl) || !next.model)) {
      setShowErrors(true);
      setNoticeOk(false);
      setNotice(message('translate.invalidConfig'));
      return;
    }
    setShowErrors(false);
    try {
      await updateConfig(next);
      setNotice(null);
      setSettingsOpen(false);
    } catch {
      setNoticeOk(false);
      setNotice(message('settings.saveFailed'));
    }
  };

  const handleClearKey = async () => {
    try {
      const next = { ...config, apiKey: '' };
      await updateConfig(next);
      setDraft((prev) => ({ ...prev, apiKey: '' }));
      setNoticeOk(true);
      setNotice(message('settings.keyCleared'));
    } catch {
      setNoticeOk(false);
      setNotice(message('settings.clearFailed'));
    }
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-1">
      {displayMode === 'off' ? (
        <div className="flex items-center overflow-hidden rounded-lg border border-paper-border bg-paper-card">
          <button
            type="button"
            onClick={toggleTranslate}
            className="flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 text-xs text-paper-ink transition hover:bg-paper-bg"
            data-tip={t('translate.oneClickHint')}
          >
            <Languages className="h-3.5 w-3.5 text-paper-gold" />
            <span className="hidden xl:inline">{t('translate.oneClick')}</span>
          </button>
          <button
            type="button"
            aria-expanded={settingsOpen}
            aria-label={t('translate.settings')}
            data-tip={t('translate.settings')}
            onClick={() => {
              setDraft(config);
              setNotice(null);
              setSettingsOpen(!settingsOpen);
            }}
            className={clsx(
              'border-l border-paper-border px-1.5 py-1.5 transition',
              settingsOpen
                ? 'bg-paper-goldbg text-paper-goldtext'
                : 'text-paper-muted hover:bg-paper-bg hover:text-paper-ink',
            )}
          >
            <Settings className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1 rounded-lg border border-paper-goldborder bg-paper-goldbg/60 p-0.5">
          <div className="flex items-center rounded-md bg-paper-card p-0.5 text-xs shadow-sm">
            {(
              [
                { id: 'translated', label: t('translate.only') },
                { id: 'bilingual', label: t('translate.bilingual') },
                { id: 'off', label: t('translate.original') },
              ] as Array<{ id: TranslateDisplayMode; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={displayMode === opt.id}
                onClick={() => setMode(opt.id)}
                className={clsx(
                  'rounded px-2 py-0.5 font-medium transition',
                  displayMode === opt.id
                    ? 'bg-paper-ink text-paper-card'
                    : 'text-paper-muted hover:text-paper-ink',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {running ? (
            <button
              type="button"
              onClick={stop}
              data-tip={t('translate.stop')}
              aria-label={t('translate.stop')}
              className="inline-flex items-center gap-1 rounded-md bg-paper-ink px-2 py-1 font-mono text-[11px] font-medium text-paper-card"
            >
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>
                {doneCount}/{numPages}
              </span>
              <Square className="h-2 w-2 fill-current" />
            </button>
          ) : doneCount < numPages ? (
            <button
              type="button"
              onClick={resume}
              className="inline-flex items-center gap-1 rounded-md bg-paper-gold px-2 py-1 text-[11px] font-medium text-paper-card transition hover:opacity-90"
            >
              <Languages className="h-3 w-3" />
              <span>{t('translate.resume')}</span>
              <span className="font-mono text-[11px]">
                {doneCount}/{numPages}
              </span>
            </button>
          ) : (
            numPages > 0 && (
              <span
                className="px-1.5 font-mono text-[11px] text-paper-goldtext"
                data-tip={t('translate.done', { done: doneCount, total: numPages })}
              >
                {doneCount}/{numPages}
              </span>
            )
          )}

          <button
            type="button"
            aria-expanded={settingsOpen}
            aria-label={t('translate.settings')}
            data-tip={t('translate.settings')}
            onClick={() => {
              setDraft(config);
              setNotice(null);
              setSettingsOpen(!settingsOpen);
            }}
            className={clsx(
              'rounded-md p-1 transition',
              settingsOpen
                ? 'bg-paper-card text-paper-goldtext shadow-sm'
                : 'text-paper-muted hover:bg-paper-card hover:text-paper-ink',
            )}
          >
            <Settings className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {consentPending && !settingsOpen && (
        <div
          role="dialog"
          aria-labelledby="translate-consent-title"
          className="absolute left-0 top-full z-50 mt-1.5 w-80 max-w-[calc(100vw-24px)] rounded-xl border border-paper-border bg-paper-card p-3.5 text-paper-ink shadow-float"
        >
          <p id="translate-consent-title" className="text-sm font-semibold">{t('translate.consentTitle')}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-paper-muted">{t('translate.consentBody')}</p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button type="button" onClick={openCustomApiSettings}
              className="rounded-lg border border-paper-border px-3 py-1.5 text-xs text-paper-ink transition hover:bg-paper-bg">
              {t('translate.consentConfigure')}
            </button>
            <button type="button" autoFocus onClick={acceptConsent}
              className="rounded-lg bg-paper-ink px-3 py-1.5 text-xs font-medium text-paper-card transition hover:opacity-90">
              {t('translate.consentContinue')}
            </button>
          </div>
        </div>
      )}

      {settingsOpen && (summary ? (
        <div className={panelClass}>
          <p className="break-words font-medium">
            {t('translate.extensionSettings', {
              provider: t(summary.provider === 'free' ? 'translate.free' : 'translate.custom'),
              model: summary.provider === 'free' || !summary.model ? t('translate.defaultModel') : summary.model,
            })}
          </p>
          <p className="mt-1 text-paper-muted">
            {t('translate.target')} · {t(summary.targetLang === 'en' ? 'language.english' : 'language.chinese')}
          </p>
          <TranslateConnectionTest config={summary} onTest={testExtensionTranslation} />
          <button type="button" onClick={openCustomApiSettings}
            className="mt-2.5 rounded-md border border-paper-border px-2.5 py-1.5 text-paper-ink hover:bg-paper-bg">
            {t('translate.configureHere')}
          </button>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={(e) => void handleSave(e)}
          className={panelClass}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="grid flex-1 grid-cols-2 gap-1 rounded-lg bg-paper-bg p-0.5 text-xs">
              <button
                type="button"
                aria-pressed={draft.provider === 'free'}
                onClick={() => setDraft({ ...draft, provider: 'free' })}
                className={clsx(
                  'rounded-md py-1 font-medium transition',
                  draft.provider === 'free'
                    ? 'bg-paper-card text-paper-ink shadow-sm'
                    : 'text-paper-muted hover:text-paper-ink',
                )}
              >
                {t(platform.browserAI ? 'translate.free' : 'translate.freeOnline')}
              </button>
              <button
                type="button"
                aria-pressed={draft.provider === 'openai'}
                onClick={() => setDraft({ ...draft, provider: 'openai' })}
                className={clsx(
                  'rounded-md py-1 font-medium transition',
                  draft.provider === 'openai'
                    ? 'bg-paper-card text-paper-ink shadow-sm'
                    : 'text-paper-muted hover:text-paper-ink',
                )}
              >
                {t('translate.custom')}
              </button>
            </div>

            <div
              role="group"
              aria-label={t('translate.target')}
              className="grid grid-cols-2 gap-0.5 rounded-lg bg-paper-bg p-0.5 text-[11px]"
            >
              <button
                type="button"
                aria-pressed={draft.targetLang === 'zh-CN'}
                onClick={() => setDraft({ ...draft, targetLang: 'zh-CN' })}
                className={clsx(
                  'rounded-md px-2 py-1 font-medium transition',
                  draft.targetLang === 'zh-CN'
                    ? 'bg-paper-card text-paper-ink shadow-sm'
                    : 'text-paper-muted hover:text-paper-ink',
                )}
              >
                {t('translate.zhShort')}
              </button>
              <button
                type="button"
                aria-pressed={draft.targetLang === 'en'}
                onClick={() => setDraft({ ...draft, targetLang: 'en' })}
                className={clsx(
                  'rounded-md px-2 py-1 font-medium transition',
                  draft.targetLang === 'en'
                    ? 'bg-paper-card text-paper-ink shadow-sm'
                    : 'text-paper-muted hover:text-paper-ink',
                )}
              >
                EN
              </button>
            </div>
          </div>

          {draft.provider === 'openai' && (
            <div className="mt-2.5 space-y-2">
              <div className="flex flex-wrap items-center gap-1">
                <span className="mr-0.5 text-[11px] text-paper-muted">{t('translate.presets')}</span>
                {TRANSLATE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        provider: 'openai',
                        apiBaseUrl: preset.apiBaseUrl,
                        model: preset.model,
                      })
                    }
                    className="rounded border border-paper-border bg-paper-bg px-1.5 py-0.5 text-[11px] text-paper-ink transition hover:border-paper-gold"
                  >
                    {t(preset.labelKey)}
                  </button>
                ))}
              </div>
              <label className="block text-xs text-paper-muted">
                {t('translate.endpoint')}
                <input
                  type="url"
                  inputMode="url"
                  spellCheck={false}
                  aria-required
                  aria-invalid={showErrors && !/^https?:\/\//i.test(draft.apiBaseUrl.trim())}
                  value={draft.apiBaseUrl}
                  onChange={(e) => setDraft({ ...draft, apiBaseUrl: e.target.value })}
                  placeholder={t('translate.baseUrl')}
                  className={fieldClass}
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="block text-xs text-paper-muted">
                  {t('translate.model')}
                  <input
                    aria-required
                    spellCheck={false}
                    aria-invalid={showErrors && !draft.model.trim()}
                    value={draft.model}
                    onChange={(e) => setDraft({ ...draft, model: e.target.value })}
                    placeholder={t('translate.modelHint')}
                    className={fieldClass}
                  />
                </label>
                <label className="block text-xs text-paper-muted">
                  {t('translate.optionalKey')}
                  <SecretInput
                    value={draft.apiKey}
                    onValueChange={(apiKey) => setDraft({ ...draft, apiKey })}
                    placeholder={t('translate.apiKey')}
                    className={fieldBox}
                  />
                </label>
              </div>
            </div>
          )}

          {usesFreeTranslateChannel(draft) && <p className="mt-2 text-xs leading-relaxed text-paper-muted">
            {t(
              draft.provider === 'free'
                ? IS_EXTENSION_PAGE
                  ? 'translate.freeNotice'
                  : 'translate.webFreeNotice'
                : 'translate.keyFallback',
            )}
          </p>}
          <TranslateConnectionTest config={draft} onTest={() => readerTranslator.testConnection(draft)} />

          {notice && (
            <p role={noticeOk ? 'status' : 'alert'} className={clsx('mt-1.5 flex items-start gap-1.5 rounded-md px-2 py-1.5 text-xs',
              noticeOk ? 'bg-paper-bg text-paper-ink' : 'bg-paper-goldbg text-paper-goldtext')}>
              {noticeOk ? <Check className="mt-px h-3.5 w-3.5 shrink-0 text-paper-gold" /> : <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" />}
              <span>{formatMessage(notice)}</span>
            </p>
          )}

          <div className="mt-2.5 flex items-center justify-between">
            <button
              type="button"
              disabled={!config.apiKey}
              onClick={() => void handleClearKey()}
              className="rounded px-2 py-1 text-xs text-paper-muted hover:bg-paper-bg disabled:opacity-40"
            >
              {t('settings.clearKey')}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-paper-ink px-3 py-1.5 text-xs font-medium text-paper-card transition hover:opacity-90"
            >
              {t('settings.save')}
            </button>
          </div>
        </form>
      ))}
    </div>
  );
}
