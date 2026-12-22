// 全站客户端脚本入口：全局框架（主题、顶栏、抽屉、存储提示）、C-Stage、标注、大图、术语、收藏。
// 练习组件见 ex.ts，各页面逻辑见 pages.ts。所有用户文本一律用文本节点渲染。
import * as store from './store';
import { initExercises } from './ex';
import { initPages } from './pages';

import { BASE, url, $, $$, h, toast, fmtDate, overlay, isPopping } from './util';
export { BASE, url, $, $$, h, toast, fmtDate, overlay, isPopping };

// ---------- 主题 ----------
const THEMES = ['system', 'light', 'dark'];
const THEME_LABEL: Record<string, string> = { system: '自动', light: '浅色', dark: '深色' };
function applyTheme(t: string) {
  document.documentElement.setAttribute('data-theme', t);
  const b = $('[data-theme-toggle]');
  if (b) {
    b.setAttribute('aria-label', `切换深浅色：现在是${THEME_LABEL[t] === '自动' ? '跟随系统' : THEME_LABEL[t]}`);
    const l = $('[data-theme-label]', b);
    if (l) l.textContent = THEME_LABEL[t];
  }
}
function initTheme() {
  applyTheme(store.read().prefs.theme || 'system');
  $('[data-theme-toggle]')?.addEventListener('click', () => {
    const cur = store.read().prefs.theme || 'system';
    const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
    store.update((d) => { d.prefs.theme = next; });
    applyTheme(next);
    toast(next === 'system' ? '深浅色：跟随系统' : next === 'light' ? '深浅色：浅色' : '深浅色：深色');
  });
}

// ---------- 顶栏收起 ----------
function initTopbar() {
  let last = window.scrollY;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (y > last + 8 && y > 120) document.body.classList.add('bar-hidden');
      else if (y < last - 8 || y < 60) document.body.classList.remove('bar-hidden');
      last = y;
      ticking = false;
    });
  }, { passive: true });
}

// ---------- 抽屉 ----------
function initDrawer() {
  const d = $('[data-drawer]');
  const btn = $('[data-drawer-open]');
  if (!d || !btn) return;
  const close = () => { d.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  btn.addEventListener('click', () => {
    d.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    overlay.open(close);
    ($('nav a.cur, nav details.cur summary, nav summary', d) as HTMLElement | null)?.focus();
  });
  $$('[data-drawer-close]', d).forEach((x) => x.addEventListener('click', () => overlay.close()));
}

// ---------- C-Stage：加载、校正比例、超时、重试、回退 ----------
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { io!.unobserve(e.target); (e.target as any)._vtVisible?.(); }
}, { rootMargin: '200px' }) : null;

export function initStage(st: HTMLElement) {
  if ((st as any)._vtInit) return;
  (st as any)._vtInit = true;
  const img = $('img', st) as HTMLImageElement | null;
  if (!img) return;
  const aspect = Number(st.dataset.aspect || 0);
  let tries = 0;
  let timer: any = null;
  const original = img.getAttribute('src') || '';
  const fail = () => {
    clearTimeout(timer);
    if (tries === 0) {
      tries = 1;
      setTimeout(reload, 3000);
      return;
    }
    st.classList.add('failed');
    st.dispatchEvent(new CustomEvent('vt:stagefail', { bubbles: true }));
  };
  const loaded = () => {
    clearTimeout(timer);
    if (!img.naturalWidth) return fail();
    st.classList.remove('failed');
    if (aspect && st.dataset.tier !== 'thumb' && !st.closest('.lb-view')) {
      const real = img.naturalWidth / img.naturalHeight;
      if (Math.abs(real - aspect) / aspect > 0.01) st.style.setProperty('--a', String(Math.round(real * 1000) / 1000));
    }
    st.dispatchEvent(new CustomEvent('vt:stageload', { bubbles: true }));
  };
  const armTimeout = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (!img.complete || !img.naturalWidth) fail(); }, 15000);
  };
  function reload() {
    st.classList.remove('failed');
    const src = img!.getAttribute('src') || original;
    img!.removeAttribute('src');
    img!.loading = 'eager';
    img!.src = src;
    armTimeout();
  }
  img.addEventListener('load', loaded);
  img.addEventListener('error', fail);
  $$('[data-retry]', st).forEach((b) => b.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); tries = 0; reload(); }));
  if (img.complete) {
    if (img.naturalWidth) loaded();
    else if (img.currentSrc) fail();
  }
  // 15 秒超时从进入视口算起
  if (!img.complete) {
    if (io) { (st as any)._vtVisible = armTimeout; io.observe(st); } else armTimeout();
  }
}

// 手卷段：初始滚到最右端
function initScrollers() {
  $$('[data-scroller][data-rtl]').forEach((s) => {
    const go = () => { s.scrollLeft = s.scrollWidth; };
    go();
    $('img', s)?.addEventListener('load', go);
    window.addEventListener('load', go, { once: true });
  });
}

// ---------- 标注开关与高亮 ----------
function setAnnPref(on: boolean) {
  store.update((d) => { d.prefs.annotations = on; });
  $$('[data-ann-toggle]').forEach((b) => syncAnnToggle(b as HTMLButtonElement, on));
  document.documentElement.classList.toggle('anns-off', !on);
}
function syncAnnToggle(b: HTMLButtonElement, on: boolean) {
  b.setAttribute('aria-pressed', String(on));
  b.textContent = on ? '标注：开' : '标注：关';
}
function initAnnotations() {
  const on = store.read().prefs.annotations !== false;
  $$('[data-ann-toggle]').forEach((b) => syncAnnToggle(b as HTMLButtonElement, on));
  document.documentElement.classList.toggle('anns-off', !on);
  document.addEventListener('click', (ev) => {
    const t = ev.target as HTMLElement;
    const tog = t.closest('[data-ann-toggle]');
    if (tog) { setAnnPref(tog.getAttribute('aria-pressed') !== 'true'); return; }
    const btn = t.closest('[data-ann-btn]') as HTMLElement | null;
    if (btn) {
      const scope = btn.closest('[data-ann-scope]') || document;
      const id = btn.dataset.annBtn!;
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      $$('[data-ann-btn]', scope).forEach((b) => b.setAttribute('aria-pressed', 'false'));
      const stages = $$('[data-stage], [data-stage-static]', scope);
      for (const st of stages) {
        $$('.hl', st).forEach((x) => x.classList.remove('hl'));
        st.classList.toggle('focusing', !pressed);
        if (!pressed) $$(`[data-a="${CSS.escape(id)}"]`, st).forEach((x) => x.classList.add('hl'));
      }
      if (!pressed) {
        btn.setAttribute('aria-pressed', 'true');
        if (document.documentElement.classList.contains('anns-off')) setAnnPref(true);
        if (stages[0]) { const r = stages[0].getBoundingClientRect(); if (r.bottom < 60 || r.top > innerHeight) stages[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      }
      return;
    }
    const zb = t.closest('[data-zoom-btn]');
    if (zb) {
      const scope = zb.closest('[data-ann-scope]');
      const st = scope && ($('[data-stage]', scope) as HTMLElement | null);
      if (st) openLightbox([st], 0);
    }
  });
}

// ---------- 看大图 / 全屏比较层 ----------
let lbItems: HTMLElement[] = [];
let lbIndex = 0;
let lbZoom = 1;
function lbRender() {
  const lb = $('[data-lightbox]')!;
  const view = $('[data-lb-view]', lb)!;
  view.replaceChildren();
  const src = lbItems[lbIndex];
  if (!src) return;
  const clone = src.cloneNode(true) as HTMLElement;
  clone.removeAttribute('id');
  (clone as any)._vtInit = false;
  clone.classList.remove('failed', 'focusing', 'ann-pending');
  $$('.hl', clone).forEach((x) => x.classList.remove('hl'));
  $$('[data-zoom], .zoom-hit', clone).forEach((x) => x.remove());
  const img = $('img', clone) as HTMLImageElement | null;
  const large = src.dataset.large;
  if (img) {
    img.loading = 'eager';
    if (lbZoom >= 2 && large) img.src = large;
    else if (src.dataset.display && !src.hasAttribute('data-view')) img.src = src.dataset.display;
  }
  clone.classList.add('lb-clone');
  if (src.classList.contains('ann-pending') || document.documentElement.classList.contains('anns-off')) clone.classList.add('ann-off');
  view.append(clone);
  const hasAnn = !!$('svg.ann', clone) && !src.classList.contains('ann-pending');
  const annBtn = $('[data-lb-ann]', lb)!;
  annBtn.hidden = !hasAnn;
  annBtn.setAttribute('aria-pressed', String(!clone.classList.contains('ann-off')));
  const a = Number(getComputedStyle(src).getPropertyValue('--a')) || Number(src.dataset.aspect) || 1;
  const fit = () => {
    const vw = view.clientWidth - 16;
    const vh = view.clientHeight - 16;
    const base = Math.min(vw, vh * a);
    clone.style.width = `${Math.round(base * lbZoom)}px`;
    clone.style.height = `${Math.round((base * lbZoom) / a)}px`;
    clone.style.aspectRatio = 'auto';
  };
  fit();
  (lb as any)._fit = fit;
  if (img) initStage(clone);
  $$('[data-lb-zoom]', lb).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.lbZoom) === lbZoom)));
  $('[data-lb-note]', lb)!.hidden = !(lbZoom >= 2 && large);
  const title = src.dataset.title || src.closest('[data-hide-id]') ? '' : '';
  $('[data-lb-title]', lb)!.textContent = src.dataset.key ? `选项 ${src.dataset.key}` : src.dataset.hideId ? '' : src.dataset.title || title;
  const sw = $('[data-lb-switch]', lb)!;
  sw.hidden = lbItems.length < 2;
  $$('button', sw).forEach((b, i) => b.setAttribute('aria-pressed', String(i === lbIndex)));
  // 放大后把视图滚到中间
  requestAnimationFrame(() => { view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2; view.scrollTop = (view.scrollHeight - view.clientHeight) / 2; });
}
export function openLightbox(items: HTMLElement[], index: number) {
  const lb = $('[data-lightbox]');
  if (!lb) return;
  lbItems = items;
  lbIndex = index;
  lbZoom = 1;
  const sw = $('[data-lb-switch]', lb)!;
  sw.replaceChildren(...items.map((it, i) => h('button', { type: 'button', 'aria-pressed': String(i === index), text: it.dataset.key || String(i + 1), onclick: () => { lbIndex = i; lbRender(); } })));
  lb.hidden = false;
  document.documentElement.style.overflow = 'hidden';
  lbRender();
  overlay.open(() => {
    lb.hidden = true;
    document.documentElement.style.overflow = '';
    $('[data-lb-view]', lb)!.replaceChildren();
  });
  ($('[data-lb-close]', lb) as HTMLElement).focus();
}
function initLightbox() {
  const lb = $('[data-lightbox]');
  if (!lb) return;
  $('[data-lb-close]', lb)!.addEventListener('click', () => overlay.close());
  $$('[data-lb-zoom]', lb).forEach((b) => b.addEventListener('click', () => { lbZoom = Number(b.dataset.lbZoom); lbRender(); }));
  $('[data-lb-ann]', lb)!.addEventListener('click', (e) => {
    const st = $('[data-lb-view] > *', lb);
    if (!st) return;
    const off = st.classList.toggle('ann-off');
    (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(!off));
  });
  window.addEventListener('resize', () => { if (!lb.hidden) (lb as any)._fit?.(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') overlay.close();
    if (lbItems.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { lbIndex = (lbIndex + (e.key === 'ArrowRight' ? 1 : lbItems.length - 1)) % lbItems.length; lbRender(); }
  });
  // 左右滑动切换（只在 1× 时，放大后滑动是平移）
  let sx = 0, sy = 0;
  const view = $('[data-lb-view]', lb)!;
  view.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  view.addEventListener('touchend', (e) => {
    if (lbItems.length < 2 || lbZoom !== 1) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { lbIndex = (lbIndex + (dx < 0 ? 1 : lbItems.length - 1)) % lbItems.length; lbRender(); }
  }, { passive: true });
  document.addEventListener('click', (ev) => {
    const t = ev.target as HTMLElement;
    const z = t.closest('[data-zoom]') || (t.closest('[data-zoomable]') && !t.closest('.lb-view') ? t.closest('[data-zoomable]') : null);
    if (!z) return;
    const st = (z.closest('[data-stage], [data-zoomable]') || z) as HTMLElement;
    const grid = st.closest('[data-cmp-grid]');
    if (grid) {
      const items = $$('.cmp-opt', grid).map((o) => $('[data-stage], [data-zoomable]', o)!).filter(Boolean) as HTMLElement[];
      items.forEach((it, i) => { if (!it.dataset.key) it.dataset.key = ($$('.cmp-opt', grid)[i] as HTMLElement).dataset.opt; });
      openLightbox(items, Math.max(0, items.indexOf(st)));
    } else openLightbox([st], 0);
  });
}

// ---------- 术语 ----------
function initTerms() {
  const pop = $('[data-term-pop]');
  if (!pop) return;
  let cur: HTMLElement | null = null;
  const close = () => { pop.hidden = true; cur?.setAttribute('aria-expanded', 'false'); cur = null; };
  const show = (b: HTMLElement) => {
    if (cur === b) { overlay.close(); return; }
    if (cur) { cur.setAttribute('aria-expanded', 'false'); } else overlay.open(close);
    cur = b;
    b.setAttribute('aria-expanded', 'true');
    pop.replaceChildren(
      h('div', { class: 't' }, b.dataset.zh || '', b.dataset.en ? h('span', { text: b.dataset.en }) : null),
      h('p', { text: b.dataset.short || '' }),
      h('a', { href: url(`glossary/#${b.dataset.term}`), text: '术语表 ›' }),
    );
    pop.hidden = false;
    pop.classList.remove('sheet');
    const r = b.getBoundingClientRect();
    const pw = Math.min(300, innerWidth - 24);
    pop.style.maxWidth = `${pw}px`;
    const ph = pop.offsetHeight;
    if (innerWidth < 420 && r.bottom + ph + 12 > innerHeight && r.top - ph - 12 < 0) { pop.classList.add('sheet'); return; }
    let left = Math.min(Math.max(12, r.left + r.width / 2 - pw / 2), innerWidth - pw - 12);
    let top = r.bottom + 8;
    if (top + ph > innerHeight - 12) top = r.top - ph - 8;
    if (top < 12) { pop.classList.add('sheet'); return; }
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
  };
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const b = t.closest('.term') as HTMLElement | null;
    if (b) { e.preventDefault(); show(b); return; }
    if (cur && !t.closest('[data-term-pop]')) overlay.close();
  });
  window.addEventListener('scroll', () => { if (cur && !pop.classList.contains('sheet')) overlay.close(); }, { passive: true });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cur) overlay.close(); });
  // 桌面悬停也能看
  if (matchMedia('(hover: hover)').matches) {
    let ht: any;
    document.addEventListener('mouseover', (e) => {
      const b = (e.target as HTMLElement).closest?.('.term') as HTMLElement | null;
      if (b && b !== cur) { clearTimeout(ht); ht = setTimeout(() => show(b), 350); }
    });
    document.addEventListener('mouseout', (e) => { if ((e.target as HTMLElement).closest?.('.term')) clearTimeout(ht); });
  }
}

// ---------- 收藏 ----------
export function syncFavButtons() {
  const d = store.read();
  $$('[data-fav]').forEach((b) => {
    const f = d.favorites[b.dataset.fav!];
    const on = !!f && !f.deleted;
    b.setAttribute('aria-pressed', String(on));
    const heart = $('.heart', b);
    if (heart) heart.textContent = on ? '♥' : '♡';
    const l = $('[data-fav-label]', b);
    if (l) l.textContent = on ? '已收藏' : '收藏';
  });
  document.dispatchEvent(new CustomEvent('vt:favchange'));
}
export function allTags(d = store.read()) {
  const c = new Map<string, number>();
  for (const f of Object.values<any>(d.favorites)) if (!f.deleted) for (const t of f.tags || []) c.set(t, (c.get(t) || 0) + 1);
  return [...c.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
}
export function openFavSheet(id: string, title: string) {
  const sh = $('[data-fav-sheet]')!;
  const reason = $('[data-fav-reason]', sh) as HTMLTextAreaElement;
  const tagIn = $('[data-fav-tag]', sh) as HTMLInputElement;
  const chips = $('[data-fav-chips]', sh)!;
  const sug = $('[data-fav-suggest]', sh)!;
  const d = store.read();
  const f = d.favorites[id] || {};
  let tags: string[] = [...(f.tags || [])];
  $('[data-fav-name]', sh)!.textContent = title;
  reason.value = f.reason || '';
  tagIn.value = '';
  const drawChips = () => {
    chips.replaceChildren(...tags.map((t) => h('span', { class: 'chip' }, t, h('button', { type: 'button', 'aria-label': `去掉标签 ${t}`, text: '×', onclick: () => { tags = tags.filter((x) => x !== t); drawChips(); } }))));
    const s = allTags().filter((t) => !tags.includes(t)).slice(0, 12);
    sug.replaceChildren(...(s.length ? [h('span', { class: 'meta', style: { fontSize: '13px', alignSelf: 'center' }, text: '用过的：' })] : []), ...s.map((t) => h('button', { type: 'button', class: 'chip', text: t, onclick: () => { tags = store.cleanTags([...tags, t]); drawChips(); } })));
  };
  const addFromInput = () => {
    const parts = tagIn.value.split(/[,，、]/).map((x) => x.trim()).filter(Boolean);
    if (parts.some((p) => p.length > 20)) toast('单个标签最多 20 字，已截断');
    if (parts.length) { tags = store.cleanTags([...tags, ...parts]); tagIn.value = ''; drawChips(); }
  };
  tagIn.onkeydown = (e) => { if (e.key === 'Enter' && !(e as any).isComposing) { e.preventDefault(); addFromInput(); } };
  tagIn.oninput = () => { if (/[,，、]/.test(tagIn.value)) addFromInput(); };
  drawChips();
  const close = () => { sh.hidden = true; document.documentElement.style.overflow = ''; };
  sh.hidden = false;
  overlay.open(close);
  ($('[data-fav-save]', sh) as HTMLButtonElement).onclick = () => {
    addFromInput();
    const c = store.clip(reason.value);
    if (c.cut) toast('理由超过 2000 字，已截断');
    store.update((d2) => {
      const cur = d2.favorites[id] || { created_at: new Date().toISOString() };
      d2.favorites[id] = { ...cur, reason: c.text, tags: store.cleanTags(tags), updated_at: new Date().toISOString() };
      delete d2.favorites[id].deleted;
    }, { record: true });
    syncFavButtons();
    overlay.close();
    toast('已保存');
  };
  $$('[data-fav-close]', sh).forEach((b) => ((b as HTMLElement).onclick = () => overlay.close()));
  ($('[data-fav-remove]', sh) as HTMLButtonElement).onclick = () => {
    if (!confirm('取消收藏？理由和标签会保留，下次收藏时还能编辑。')) return;
    store.update((d2) => {
      if (d2.favorites[id]) { d2.favorites[id].deleted = true; d2.favorites[id].updated_at = new Date().toISOString(); }
    }, { record: true });
    syncFavButtons();
    overlay.close();
    toast('已取消收藏');
  };
  setTimeout(() => reason.focus({ preventScroll: true }), 50);
}
function initFav() {
  syncFavButtons();
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('[data-fav]') as HTMLElement | null;
    if (!b) return;
    const id = b.dataset.fav!;
    const d = store.read();
    const f = d.favorites[id];
    if (!f || f.deleted) {
      store.update((d2) => {
        const t = new Date().toISOString();
        const old = d2.favorites[id];
        d2.favorites[id] = old ? { ...old, updated_at: t } : { reason: '', tags: [], created_at: t, updated_at: t };
        delete d2.favorites[id].deleted;
      }, { record: true });
      syncFavButtons();
    }
    openFavSheet(id, b.dataset.favTitle || '');
  });
  window.addEventListener('storage', (e) => { if (e.key === store.KEY) syncFavButtons(); });
}

// ---------- 启动 ----------
function boot() {
  store.onStorageFail(() => { const n = $('[data-storage-notice]'); if (n) n.hidden = false; });
  store.probe();
  store.read();
  store.persist();
  initTheme();
  initTopbar();
  initDrawer();
  $$('[data-stage]').forEach((s) => initStage(s));
  $$('[data-edit-stage]').forEach((s) => initStage(s));
  $$('[data-view]').forEach((s) => initStage(s));
  initScrollers();
  initAnnotations();
  initLightbox();
  initTerms();
  initFav();
  initExercises();
  initPages();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
