import { useState, type InputHTMLAttributes } from 'react';
import { Eye, EyeOff, Search, X } from 'lucide-react';
import clsx from 'clsx';
import { t } from '../../i18n/core';

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange' | 'className'>;

interface SecretInputProps extends InputProps {
  value: string;
  onValueChange: (value: string) => void;
  /** 外框样式：边框、圆角、背景与聚焦描边都在外框上。 */
  className?: string;
  inputClassName?: string;
}

/**
 * 密钥输入框：自带显示/隐藏切换，隐藏 Edge/WebView2 的原生“显示密码”眼睛，
 * 并告诉浏览器和密码管理器这不是登录表单，避免弹出“保存密码？”。
 */
export function SecretInput({ value, onValueChange, className, inputClassName, ...rest }: SecretInputProps) {
  const [visible, setVisible] = useState(false);
  const label = t(visible ? 'secret.hide' : 'secret.show');
  return (
    <span className={clsx('flex items-center focus-within:border-paper-gold', className)}>
      <input
        {...rest}
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={event => onValueChange(event.target.value)}
        autoComplete="new-password"
        spellCheck={false}
        data-1p-ignore=""
        data-lpignore="true"
        data-form-type="other"
        className={clsx('min-w-0 flex-1 bg-transparent outline-none placeholder:text-paper-muted', inputClassName)}
      />
      <button
        type="button"
        onClick={() => setVisible(show => !show)}
        aria-label={label}
        aria-pressed={visible}
        data-tip={label}
        className="-mr-1 ml-1 shrink-0 rounded p-0.5 text-paper-muted transition hover:text-paper-ink"
      >
        {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
      </button>
    </span>
  );
}

interface SearchFieldProps extends InputProps {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
}

/** 带放大镜和清除按钮的搜索框，替代 type="search" 的原生清除叉号。 */
export function SearchField({ value, onValueChange, className, ...rest }: SearchFieldProps) {
  return (
    <span className={clsx(
      'flex items-center gap-1.5 rounded-lg border border-paper-border bg-paper-card px-2.5 py-1.5 transition focus-within:border-paper-gold',
      className,
    )}>
      <Search className="h-3.5 w-3.5 shrink-0 text-paper-muted" aria-hidden />
      <input
        {...rest}
        type="text"
        value={value}
        onChange={event => onValueChange(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Escape' && value) { event.stopPropagation(); onValueChange(''); }
          rest.onKeyDown?.(event);
        }}
        autoComplete="off"
        spellCheck={false}
        className="min-w-0 flex-1 bg-transparent text-xs text-paper-ink outline-none placeholder:text-paper-muted"
      />
      {value && (
        <button type="button" onClick={() => onValueChange('')} aria-label={t('common.clear')} data-tip={t('common.clear')}
          className="shrink-0 rounded text-paper-muted transition hover:text-paper-ink">
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </span>
  );
}
