// 全局提示气泡：替代浏览器原生 title 提示。元素写 data-tip="…" 即可，
// 鼠标悬停稍候或键盘聚焦时出现，跟随三套主题，自动避开视口边缘。
// 用原生 DOM 实现，同一份逻辑可以装进主窗口、扩展页和钉板弹出窗口。

const SHOW_DELAY = 450;
const GAP = 6;
const MARGIN = 8;

export function installTooltips(doc: Document = document): () => void {
  const view = doc.defaultView;
  if (!view || !doc.body) return () => {};
  const tip = doc.createElement('div');
  tip.setAttribute('role', 'tooltip');
  tip.id = 'refpin-tooltip';
  tip.className = 'pointer-events-none fixed left-0 top-0 z-[2147483000] w-max max-w-[min(20rem,calc(100vw-16px))] '
    + 'rounded-md bg-paper-ink px-2 py-1 text-[11px] font-medium leading-snug text-paper-card shadow-float break-words';
  tip.style.visibility = 'hidden';
  doc.body.append(tip);

  let owner: HTMLElement | null = null;
  let pending: HTMLElement | null = null;
  let timer = 0;

  const show = (el: HTMLElement) => {
    if (owner && owner !== el) hide();
    pending = null;
    const text = el.dataset.tip?.trim();
    if (!text || !el.isConnected) return;
    owner = el;
    tip.textContent = text;
    tip.style.visibility = 'visible';
    const rect = el.getBoundingClientRect();
    let top = rect.bottom + GAP;
    if (top + tip.offsetHeight > view.innerHeight - MARGIN) top = Math.max(MARGIN, rect.top - GAP - tip.offsetHeight);
    const left = Math.min(rect.left + rect.width / 2 - tip.offsetWidth / 2, view.innerWidth - tip.offsetWidth - MARGIN);
    tip.style.transform = `translate(${Math.round(Math.max(MARGIN, left))}px, ${Math.round(top)}px)`;
    // 提示与读屏名称不同时（文字按钮的补充说明），作为描述交给读屏。
    if (el.getAttribute('aria-label') !== text && !el.hasAttribute('aria-describedby')) el.setAttribute('aria-describedby', tip.id);
  };

  const hide = () => {
    view.clearTimeout(timer);
    pending = null;
    if (!owner) return;
    if (owner.getAttribute('aria-describedby') === tip.id) owner.removeAttribute('aria-describedby');
    owner = null;
    tip.style.visibility = 'hidden';
  };

  const target = (node: EventTarget | null) =>
    node instanceof view.Element ? node.closest<HTMLElement>('[data-tip]') : null;

  const onPointerOver = (event: PointerEvent) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const el = target(event.target);
    if (el === owner || el === pending) return;
    hide();
    if (!el) return;
    pending = el;
    timer = view.setTimeout(() => show(el), SHOW_DELAY);
  };
  const onPointerOut = (event: PointerEvent) => {
    const current = owner ?? pending;
    if (current && !(event.relatedTarget instanceof view.Node && current.contains(event.relatedTarget))) hide();
  };
  const onFocusIn = (event: FocusEvent) => {
    const el = target(event.target);
    let keyboard = true;
    try { keyboard = !!el?.matches(':focus-visible'); } catch { /* 旧引擎不认识 :focus-visible。 */ }
    if (el && keyboard) show(el);
  };
  const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') hide(); };

  const listeners: [string, EventListener][] = [
    ['pointerover', onPointerOver as EventListener], ['pointerout', onPointerOut as EventListener],
    ['focusin', onFocusIn as EventListener], ['focusout', hide], ['pointerdown', hide],
    ['keydown', onKeyDown as EventListener], ['scroll', hide],
  ];
  for (const [type, fn] of listeners) doc.addEventListener(type, fn, true);
  return () => {
    hide();
    for (const [type, fn] of listeners) doc.removeEventListener(type, fn, true);
    tip.remove();
  };
}
