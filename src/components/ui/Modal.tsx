import { useEffect, useRef, type ReactNode } from 'react';
import clsx from 'clsx';

interface ModalProps {
  onClose: () => void;
  labelledBy?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}

/**
 * 统一的模态对话框：基于原生 <dialog> 的顶层与焦点圈定，
 * 遮罩、圆角、阴影和入场动画全站一致。Esc 与点遮罩都走 onClose，由调用方决定能否关闭。
 */
export function Modal({ onClose, labelledBy, label, className, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby={labelledBy} aria-label={label}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === dialog.current) onClose(); }}
      // 对话框打开时，阅读器的单键快捷键不应再响应。
      onKeyDown={event => event.stopPropagation()}
      className={clsx(
        'animate-fade-in-up rounded-xl border border-paper-border bg-paper-card text-paper-ink shadow-float backdrop:bg-black/40',
        className,
      )}>
      {children}
    </dialog>
  );
}
