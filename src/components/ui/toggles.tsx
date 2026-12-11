import type { ReactNode } from 'react';
import clsx from 'clsx';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** 无可见文字时必填，作为读屏名称。 */
  label?: string;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

/** 琥珀金开关，用于即时生效的功能开关。传 children 时整行可点。 */
export function Switch({ checked, onChange, label, disabled, className, children }: SwitchProps) {
  const track = (
    <span aria-hidden className={clsx('flex h-4 w-7 shrink-0 items-center rounded-full px-0.5 transition-colors',
      checked ? 'bg-paper-gold' : 'bg-paper-muted/60')}>
      <span className={clsx('h-3 w-3 rounded-full bg-paper-card shadow-sm transition-transform', checked && 'translate-x-3')} />
    </span>
  );
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={children ? undefined : label} disabled={disabled}
      onClick={() => onChange(!checked)}
      className={clsx('inline-flex items-center gap-1.5 rounded-full disabled:cursor-not-allowed disabled:opacity-50', className)}>
      {children}
      {track}
    </button>
  );
}
