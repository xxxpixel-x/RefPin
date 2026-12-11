// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { installTooltips } from '../tooltip';

let uninstall: () => void;
beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '<button data-tip="放大" aria-label="放大">+</button><button data-tip="一键翻译整篇">翻译</button><span>无提示</span>';
  uninstall = installTooltips(document);
});
afterEach(() => { uninstall(); vi.useRealTimers(); });

// jsdom 没有 PointerEvent，用 MouseEvent 补上 pointerType。
class PointerEvent extends MouseEvent {
  pointerType: string;
  constructor(type: string, init: MouseEventInit & { pointerType?: string } = {}) {
    super(type, init);
    this.pointerType = init.pointerType ?? 'mouse';
  }
}
const tip = () => document.getElementById('refpin-tooltip')!;
const hover = (el: Element, related: Element | null = null) =>
  el.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse', relatedTarget: related }));

it('鼠标悬停稍候显示提示，移开立即隐藏', () => {
  const [zoomButton] = document.getElementsByTagName('button');
  hover(zoomButton);
  expect(tip().style.visibility).toBe('hidden');
  vi.advanceTimersByTime(450);
  expect(tip().style.visibility).toBe('visible');
  expect(tip().textContent).toBe('放大');
  // 提示与 aria-label 相同，不重复挂 describedby。
  expect(zoomButton.hasAttribute('aria-describedby')).toBe(false);
  zoomButton.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, relatedTarget: document.body }));
  expect(tip().style.visibility).toBe('hidden');
});

it('移到相邻按钮后重新计时，文字按钮把提示作为补充说明', () => {
  const [zoomButton, textButton] = document.getElementsByTagName('button');
  hover(zoomButton);
  vi.advanceTimersByTime(450);
  zoomButton.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, relatedTarget: textButton }));
  hover(textButton);
  expect(tip().style.visibility).toBe('hidden');
  vi.advanceTimersByTime(450);
  expect(tip().textContent).toBe('一键翻译整篇');
  expect(textButton.getAttribute('aria-describedby')).toBe('refpin-tooltip');
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  expect(tip().style.visibility).toBe('hidden');
  expect(textButton.hasAttribute('aria-describedby')).toBe(false);
});

it('触屏和点击不弹提示，卸载后移除节点', () => {
  const [zoomButton] = document.getElementsByTagName('button');
  zoomButton.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'touch' }));
  vi.advanceTimersByTime(1000);
  expect(tip().style.visibility).toBe('hidden');
  hover(zoomButton);
  zoomButton.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  vi.advanceTimersByTime(1000);
  expect(tip().style.visibility).toBe('hidden');
  uninstall();
  expect(document.getElementById('refpin-tooltip')).toBeNull();
  uninstall = () => {};
});
