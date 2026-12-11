import { useEffect, useRef, type RefObject } from 'react';

/**
 * 弹出层的统一关闭行为：点外部或按 Esc 关闭。
 * 监听挂在元素自己的文档上，钉板弹到独立窗口后也照常生效。
 */
export function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!open) return;
    const doc = ref.current?.ownerDocument ?? document;
    const outside = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) latest.current();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      latest.current();
    };
    doc.addEventListener('pointerdown', outside);
    doc.addEventListener('keydown', escape, true);
    return () => {
      doc.removeEventListener('pointerdown', outside);
      doc.removeEventListener('keydown', escape, true);
    };
  }, [open, ref]);
}
