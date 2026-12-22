// 客户端小工具（无副作用，供各模块共用，避免循环引用）。
export const BASE: string = (() => { const b = import.meta.env.BASE_URL || '/'; return b.endsWith('/') ? b : b + '/'; })();
export const url = (p = '') => BASE + p.replace(/^\/+/, '');
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T | null;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
export function h(tag: string, attrs: Record<string, any> = {}, ...kids: (Node | string | null | undefined | false)[]) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of kids) if (c != null && c !== false) el.append(typeof c === 'string' ? document.createTextNode(c) : c);
  return el;
}

let toastTimer: any;
export function toast(msg: string) {
  const t = $('[data-toast]');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}

export const fmtDate = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  return isNaN(+d) ? '' : `${d.getMonth() + 1} 月 ${d.getDate()} 日`;
};

// ---------- 浮层与返回键 ----------
const stack: { close: () => void }[] = [];
let popping = false;
let keepY: number | null = null;
export const overlay = {
  open(close: () => void) {
    stack.push({ close });
    try { history.pushState({ vtOverlay: stack.length }, ''); } catch { /* ignore */ }
  },
  close() {
    if (!stack.length) return;
    keepY = window.scrollY;
    history.back();
  },
};
window.addEventListener('popstate', () => {
  // 关浮层用的是返回键语义；浏览器会恢复推入时的滚动位置，这里保持关闭那一刻的位置
  const y = keepY;
  keepY = null;
  const top = stack.pop();
  if (top) { popping = true; top.close(); popping = false; }
  if (y != null) { window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y)); }
});
export const isPopping = () => popping;

