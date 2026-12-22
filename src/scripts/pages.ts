// 各页面逻辑：章节页进度、首页、作品墙、作品页、品味库、数据导出导入、搜索、体检页。
import * as store from './store';
import { $, $$, h, toast, fmtDate, url, BASE } from './util';
import { initStage, syncFavButtons, allTags, openFavSheet } from './app';

const now = () => new Date().toISOString();
const json = (sel: string, root: ParentNode = document) => { const el = $(sel, root); try { return el ? JSON.parse(el.textContent || 'null') : null; } catch { return null; } };
const stripBase = (p: string) => (p.startsWith(BASE) ? '/' + p.slice(BASE.length) : p);

// ---------- 章节页 ----------
function initChapter() {
  const root = $('[data-chapter-page]');
  if (!root) return;
  const ch = root.dataset.chapter!;
  const path = root.dataset.path!;
  const title = root.dataset.title!;
  let anchor = (location.hash || '').slice(1);
  store.update((d) => {
    d.progress[ch] = { ...(d.progress[ch] || {}), visited_at: now(), scroll: d.progress[ch]?.scroll ?? 0 };
    d.last_position = { path, chapter: ch, anchor, title, at: now() };
  });
  // 段内目录高亮
  const links = new Map($$('[data-nav]').map((a) => [a.dataset.nav!, a]));
  const segs = $$('section[data-seg]');
  let curNav = '';
  const setCur = (id: string) => {
    if (!id || curNav === id) return;
    curNav = id;
    anchor = id;
    links.forEach((a, k) => a.classList.toggle('cur', k === id));
    const a = links.get(id);
    const ol = a?.closest('ol');
    if (a && ol && ol.scrollWidth > ol.clientWidth) ol.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
  };
  if ('IntersectionObserver' in window && segs.length) {
    const vis = new Map<string, boolean>();
    const io = new IntersectionObserver((es) => {
      for (const e of es) vis.set((e.target as HTMLElement).dataset.seg!, e.isIntersecting);
      const first = segs.find((s) => vis.get(s.dataset.seg!));
      if (first) setCur(first.dataset.seg!);
    }, { rootMargin: '-110px 0px -55% 0px' });
    segs.forEach((s) => io.observe(s));
  }
  window.addEventListener('pagehide', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const scroll = max > 0 ? Math.round((scrollY / max) * 100) / 100 : 0;
    store.update((d) => {
      d.progress[ch] = { ...(d.progress[ch] || {}), visited_at: d.progress[ch]?.visited_at || now(), scroll };
      d.last_position = { path, chapter: ch, anchor, title, at: now() };
    });
  });
  // 精讲段领域筛选
  $$('[data-field-filter]').forEach((bar) => {
    const sec = bar.closest('section')!;
    bar.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button');
      if (!b) return;
      const f = b.dataset.f || '';
      $$('button', bar).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $$('[data-work-card]', sec).forEach((c) => { c.hidden = !!f && c.dataset.field !== f; });
    });
  });
  const progress = () => {
    const d = store.read();
    $$('[data-ex-progress]').forEach((p) => {
      const sec = p.closest('section')!;
      const ids = $$('[data-ex]', sec).map((x) => x.dataset.ex!);
      const done = ids.filter((i) => d.answers[i]?.submitted_at);
      const right = done.filter((i) => d.answers[i]?.correct).length;
      p.textContent = ids.length ? `已作答 ${done.length} / ${ids.length}${p.dataset.exProgress === 'identify' ? `，答对 ${right}` : ''}` : '';
    });
    const box = $('[data-chapter-summary]');
    if (box) {
      const ex = (box.dataset.exIds || '').split(',').filter(Boolean);
      const ts = (box.dataset.taskIds || '').split(',').filter(Boolean);
      const ana = (box.dataset.anaIds || '').split(',').filter(Boolean);
      const done = ex.filter((i) => d.answers[i]?.submitted_at).length;
      const tdone = ts.filter((i) => d.tasks[i]?.status === 'done').length;
      $('[data-sum-line]', box)!.textContent = `本章小结：已作答 ${done} / ${ex.length}${ts.length ? ` · 任务 ${tdone} / ${ts.length}` : ''}`;
      const miss: string[] = [];
      if (ana.some((i) => !d.answers[i]?.submitted_at)) miss.push('陌生作品分析');
      ts.forEach((t, i) => { if (d.tasks[t]?.status !== 'done') miss.push(`拍摄任务 ${i + 1}`); });
      const m = $('[data-sum-missing]', box)!;
      m.hidden = !miss.length;
      m.textContent = miss.length ? `还差：${miss.join(' / ')}` : '';
    }
  };
  progress();
  document.addEventListener('vt:answers', progress);
}

// ---------- 首页 ----------
function initHome() {
  const today = $('[data-today]');
  if (!today) return;
  const d = store.read();
  // 继续上次
  const lp = d.last_position;
  const r = $('[data-resume]') as HTMLAnchorElement | null;
  if (r && lp?.path) {
    r.href = url(lp.path) + (lp.anchor ? `#${lp.anchor}` : '');
    $('[data-resume-k]', r)!.textContent = '继续上次';
    const segName: Record<string, string> = { 'look-first': '先看再讲', concepts: '概念', lecture: '跨领域精讲', compare: '对比练习', edit: '改一处', analysis: '陌生作品分析', tasks: '拍摄任务', more: '视频与延伸', demo: '示范', figures: '图例', practice: '小练习', problem: '在解决什么问题', checklist: '看它时注意什么', works: '代表作品', identify: '辨认练习' };
    $('[data-resume-t]', r)!.textContent = `${lp.title || lp.path}${lp.anchor && segName[lp.anchor] ? ` › ${segName[lp.anchor]}` : ''}`;
    $('[data-resume-d]', r)!.textContent = `上次：${fmtDate(lp.at)}`;
  }
  // 今日一图：本地日期距 1970-01-01 的天数 mod 池大小
  const pool: any[] = json('[data-today-pool]') || [];
  if (pool.length) {
    const t = new Date();
    const days = Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5);
    const w = pool[days % pool.length];
    const key = `today-${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    const st = h('div', { class: 'stage', 'data-stage': '', 'data-display': w.src, 'data-large': w.large, 'data-aspect': w.a, 'data-title': `${w.t} · ${w.by}`, style: `--a:${w.a}` },
      h('img', { src: w.src, alt: w.alt, width: w.w, height: Math.round(w.w / w.a), decoding: 'async', draggable: 'false' }),
      h('div', { class: 'fallback', role: 'note' }, h('strong', { text: '图片暂时无法加载' }), h('span', { text: `${w.t} · ${w.by} · ${w.d}` }), w.inst ? h('span', { text: w.inst }) : null,
        h('div', { class: 'row' }, h('button', { class: 'btn small', type: 'button', 'data-retry': '', text: '重试' }), h('a', { class: 'btn small', href: w.src_url, target: '_blank', rel: 'noopener', text: '到来源页看原图 ↗' }))),
      h('button', { class: 'zoom-hit', type: 'button', 'data-zoom': '', 'aria-label': '看大图' }));
    const band = h('figure', { class: `stage-band${w.a < 0.6 ? ' tall' : ''}` }, st);
    $('[data-today-stage]')!.append(band);
    initStage(st);
    $('[data-today-q]')!.textContent = w.q;
    const who = $('[data-today-who]')!;
    who.replaceChildren(document.createTextNode(`${w.t}${w.pl ? ' · ' + w.pl : ''} · ${w.by} · ${w.d} `), h('a', { href: url(`works/${w.id}/`), text: '作品页 ›' }));
    const cr = $('[data-today-credit]')!;
    cr.replaceChildren(document.createTextNode(`${w.attr || w.by} · ${w.t} · ${w.d}${w.inst ? ' · ' + w.inst : ''}${w.photo ? ' · ' + w.photo : ''} · `),
      w.licUrl ? h('a', { href: w.licUrl, target: '_blank', rel: 'noopener license', text: `${w.lic} ↗` }) : document.createTextNode(w.lic), document.createTextNode(' · '),
      h('a', { href: w.src_url, target: '_blank', rel: 'noopener', text: '来源 ↗' }));
    const ta = $('[data-today-text]') as HTMLTextAreaElement;
    const prev = d.answers[key];
    if (prev?.text) { ta.value = prev.text; ($('[data-today-write]') as HTMLDetailsElement).open = true; }
    let tm: any;
    ta.addEventListener('input', () => {
      clearTimeout(tm);
      tm = setTimeout(() => {
        const c = store.clip(ta.value);
        store.update((x) => { const old = x.answers[key]; x.answers[key] = { type: 'analysis', text: c.text, work: w.id, submitted_at: old?.submitted_at || now(), updated_at: now() }; }, { record: !prev });
        $('[data-today-saved]')!.textContent = '已保存在本机';
      }, 800);
    });
  }
  // 学习路径进度
  $$('[data-part-progress]').forEach((a) => {
    const ids = (a.dataset.partProgress || '').split(',').filter(Boolean);
    const total = Number((a.querySelector('.ct')?.textContent || '').match(/\d+/)?.[0] || ids.length) || 1;
    const seen = ids.filter((i) => d.progress[i]?.visited_at).length;
    const bar = $('.bar i', a) as HTMLElement | null;
    if (bar) bar.style.width = `${(seen / total) * 100}%`;
    if (seen) a.setAttribute('aria-label', `${a.querySelector('.nm')?.textContent}，已看 ${seen} 章`);
  });
  const me = $('[data-me-summary]');
  if (me) {
    const fav = Object.values<any>(d.favorites).filter((f) => !f.deleted).length;
    const done = Object.values<any>(d.tasks).filter((t) => t.status === 'done').length;
    $('[data-me-ct]', me)!.textContent = `收藏 ${fav} · 任务 ${done} / ${me.dataset.taskTotal}`;
  }
}

// ---------- 备份提醒 ----------
function initNudge() {
  const bar = $('[data-backup-nudge]');
  if (!bar) return;
  let closed = false;
  try { closed = sessionStorage.getItem('vt:nudge-closed') === '1'; } catch { /* ignore */ }
  const n = store.nudgeCount(store.read());
  if (!n || closed) return;
  $('[data-nudge-text]', bar)!.textContent = `你有 ${n} 条新记录还没备份`;
  bar.hidden = false;
  $('[data-nudge-close]', bar)!.addEventListener('click', () => { bar.hidden = true; try { sessionStorage.setItem('vt:nudge-closed', '1'); } catch { /* ignore */ } });
}

// ---------- 部分目录页：已看过 ----------
function initPart() {
  const d = store.read();
  $$('[data-chcard]').forEach((c) => { const s = $('[data-seen]', c); if (s && d.progress[c.dataset.chcard!]?.visited_at) s.hidden = false; });
}

// ---------- 作品墙 ----------
function initWall() {
  const wall = $('[data-wall]');
  if (!wall) return;
  const cards = $$('[data-w]', wall);
  const sel: Record<string, Set<string>> = { field: new Set(), era: new Set(), el: new Set() };
  const favOnly = $('[data-wall-fav]') as HTMLInputElement;
  const q = new URLSearchParams(location.search);
  for (const k of Object.keys(sel)) for (const v of (q.get(k) || '').split(',').filter(Boolean)) sel[k].add(v);
  favOnly.checked = q.get('fav') === '1';
  const sheet = $('[data-wall-sheet]')!;
  let openGroup = '';
  const apply = (push = true) => {
    const fav = store.read().favorites;
    let n = 0;
    for (const c of cards) {
      const ok = (!sel.field.size || sel.field.has(c.dataset.field!)) && (!sel.era.size || sel.era.has(c.dataset.era!))
        && (!sel.el.size || (c.dataset.el || '').split(' ').some((e) => sel.el.has(e))) && (!favOnly.checked || (fav[c.dataset.w!] && !fav[c.dataset.w!].deleted));
      c.hidden = !ok;
      if (ok) n++;
    }
    $('[data-wall-count]')!.textContent = String(n);
    $('[data-wall-empty]')!.hidden = n > 0;
    const picked = $('[data-wall-picked]')!;
    const chips: HTMLElement[] = [];
    for (const [k, s] of Object.entries(sel)) for (const v of s) {
      const z = ($(`[data-wall-group="${k}"] [data-k="${CSS.escape(v)}"]`, sheet) as HTMLElement | null)?.dataset.z || v;
      chips.push(h('span', { class: 'chip' }, z, h('button', { type: 'button', 'aria-label': `去掉 ${z}`, text: '×', onclick: () => { s.delete(v); apply(); } })));
    }
    picked.replaceChildren(...(chips.length ? [h('span', { class: 'meta', text: '已选：' }), ...chips, h('button', { class: 'btn small ghost', type: 'button', text: '清除', onclick: () => { Object.values(sel).forEach((s) => s.clear()); apply(); } })] : []));
    picked.hidden = !chips.length;
    $$('[data-wall-group] [data-k]', sheet).forEach((b) => b.setAttribute('aria-pressed', String(sel[(b.parentElement as HTMLElement).dataset.wallGroup!].has(b.dataset.k!))));
    $$('[data-wall-open]').forEach((b) => { const k = b.dataset.wallOpen!; const n2 = sel[k].size; b.textContent = `${{ field: '领域', era: '年代', el: '视觉要素' }[k]}${n2 ? ` · ${n2}` : ''} ▾`; b.setAttribute('aria-pressed', String(n2 > 0)); });
    if (push) {
      const p = new URLSearchParams();
      for (const [k, s] of Object.entries(sel)) if (s.size) p.set(k, [...s].join(','));
      if (favOnly.checked) p.set('fav', '1');
      const qs = p.toString();
      history.replaceState(history.state, '', location.pathname + (qs ? `?${qs}` : ''));
    }
  };
  $$('[data-wall-open]').forEach((b) => b.addEventListener('click', () => {
    openGroup = b.dataset.wallOpen!;
    $$('[data-wall-group]', sheet).forEach((g) => (g.hidden = g.dataset.wallGroup !== openGroup));
    $('[data-wall-sheet-title]', sheet)!.textContent = `按${{ field: '领域', era: '年代', el: '视觉要素' }[openGroup]}筛选`;
    sheet.hidden = false;
  }));
  $$('[data-wall-group] [data-k]', sheet).forEach((b) => b.addEventListener('click', () => {
    const s = sel[(b.parentElement as HTMLElement).dataset.wallGroup!];
    const k = b.dataset.k!;
    if (s.has(k)) s.delete(k); else s.add(k);
    apply();
  }));
  $$('[data-wall-close]').forEach((b) => b.addEventListener('click', () => { sheet.hidden = true; }));
  $('[data-wall-clear-group]')?.addEventListener('click', () => { sel[openGroup]?.clear(); apply(); });
  $('[data-wall-clear]')?.addEventListener('click', () => { Object.values(sel).forEach((s) => s.clear()); favOnly.checked = false; apply(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') sheet.hidden = true; });
  favOnly.addEventListener('change', () => apply());
  apply(false);
}

// ---------- 作品页 ----------
function initWork() {
  const root = $('[data-work-page]');
  if (!root) return;
  const id = root.dataset.workPage!;
  const sel = $('[data-note-select]') as HTMLSelectElement | null;
  const show = (ch: string) => {
    $$('[data-note-pane]').forEach((p) => (p.hidden = p.dataset.notePane !== ch));
    $$('[data-note-text]').forEach((p) => (p.hidden = p.dataset.noteText !== ch));
    if (sel) sel.value = ch;
    $$('[data-note-pane]:not([hidden]) [data-stage]').forEach((s) => initStage(s));
  };
  const from = new URLSearchParams(location.search).get('from');
  if (from && $(`[data-note-pane="${CSS.escape(from)}"]`)) show(from);
  sel?.addEventListener('change', () => show(sel.value));
  const back = $('[data-back]') as HTMLAnchorElement | null;
  if (back && document.referrer && new URL(document.referrer).origin === location.origin) back.addEventListener('click', (e) => { e.preventDefault(); history.back(); });
  const mine = () => {
    const f = store.read().favorites[id];
    const box = $('[data-my-fav]')!;
    box.hidden = !f || f.deleted;
    if (f && !f.deleted) {
      $('[data-my-reason]', box)!.textContent = f.reason || '还没写理由';
      $('[data-my-tags]', box)!.textContent = (f.tags || []).map((t: string) => `#${t}`).join(' ');
    }
  };
  mine();
  document.addEventListener('vt:favchange', mine);
}

// ---------- 品味库 ----------
function thumbEl(w: any) {
  if (!w?.th) return h('span', { class: 'stage' }, h('span', { class: 'fallback', style: { display: 'flex' }, text: '仅链接' }));
  const st = h('span', { class: 'stage', 'data-stage': '', 'data-tier': 'thumb', style: `--a:${w.a}` },
    h('img', { src: w.th, alt: w.alt, loading: 'lazy', decoding: 'async' }), h('span', { class: 'fallback', text: '图片暂时无法加载' }));
  queueMicrotask(() => initStage(st));
  return st;
}
function initMeFav() {
  const list = $('[data-favlist]');
  if (!list) return;
  const cat = json('[data-me-catalog]') || {};
  let tag = '';
  const sortSel = $('[data-fav-sort]') as HTMLSelectElement;
  const draw = () => {
    const d = store.read();
    const favs = Object.entries<any>(d.favorites).filter(([, f]) => !f.deleted);
    const tags = allTags(d);
    const bar = $('[data-tagbar]')!;
    bar.replaceChildren(...(tags.length ? [h('button', { class: 'chip', type: 'button', 'aria-pressed': String(!tag), text: '全部', onclick: () => { tag = ''; draw(); } }),
      ...tags.map((t) => h('button', { class: 'chip', type: 'button', 'aria-pressed': String(tag === t), text: t, onclick: () => { tag = tag === t ? '' : t; draw(); } }))] : []));
    let rows = favs.filter(([, f]) => !tag || (f.tags || []).includes(tag));
    const s = sortSel.value;
    rows.sort((a, b) => s === 'title' ? (cat.works?.[a[0]]?.t || a[0]).localeCompare(cat.works?.[b[0]]?.t || b[0], 'zh') : Date.parse(b[1][s === 'updated' ? 'updated_at' : 'created_at'] || 0) - Date.parse(a[1][s === 'updated' ? 'updated_at' : 'created_at'] || 0));
    $('[data-fav-count]')!.textContent = favs.length ? `${rows.length} / ${favs.length} 件` : '';
    $('[data-fav-empty]')!.hidden = favs.length > 0;
    list.replaceChildren(...rows.map(([id, f]) => {
      const w = cat.works?.[id];
      return h('li', {},
        w ? h('a', { class: 'cv', href: w.u, 'aria-label': w.t }, thumbEl(w)) : h('span', { class: 'cv' }),
        h('div', {},
          w ? h('a', { class: 'nm', href: w.u, text: w.t }) : h('span', { class: 'nm', text: `${id}（该条目已下线）` }),
          w ? h('div', { class: 'by', text: `${w.by} · ${w.d}` }) : null,
          h('div', { class: f.reason ? 'rs' : 'rs none', text: f.reason ? `理由：${f.reason}` : '还没写理由' }),
          (f.tags || []).length ? h('div', { class: 'tg', text: f.tags.map((t: string) => `#${t}`).join(' ') }) : null,
          h('div', { class: 'tools', style: { margin: '6px 0 0' } }, h('button', { class: 'btn small', type: 'button', text: '编辑', onclick: () => openFavSheet(id, w?.t || id) }))));
    }));
  };
  sortSel.addEventListener('change', draw);
  document.addEventListener('vt:favchange', draw);
  draw();
}
const PARAM_ZH: Record<string, string> = { brightness: '明度', contrast: '对比度', saturation: '饱和度', temperature: '色温', crop: '取景框' };
const TYPE_ZH: Record<string, string> = { compare: '对比', edit: '改一处', analysis: '陌生作品分析', identify: '辨认' };
function initMeEx() {
  const box = $('[data-ex-records]');
  if (!box) return;
  const cat = json('[data-me-catalog]') || {};
  const d = store.read();
  const chs: any[] = cat.chapters || [];
  const chUrl = Object.fromEntries(chs.map((c) => [c.id, c]));
  const by = new Map<string, any[]>();
  for (const e of cat.ex || []) { if (!by.has(e.c)) by.set(e.c, []); by.get(e.c)!.push(e); }
  let total = 0, answered = 0;
  const groups: HTMLElement[] = [];
  for (const [c, list] of [...by.entries()].sort((a, b) => (parseFloat(a[0]) - parseFloat(b[0])) || a[0].localeCompare(b[0], undefined, { numeric: true }))) {
    const TO: Record<string, number> = { compare: 1, edit: 2, analysis: 3, identify: 4 };
    list.sort((a, b) => (TO[a.ty] || 9) - (TO[b.ty] || 9) || a.o - b.o);
    const ch = chUrl[c];
    const n = list.filter((e) => d.answers[e.id]?.submitted_at).length;
    total += list.length; answered += n;
    groups.push(h('section', { class: 'rec-group', id: `c${c.replace('.', '-')}` },
      h('h2', {}, `${c} ${ch?.t || ''}`, h('small', { class: 'meta', text: `${n} / ${list.length}` })),
      h('ul', { class: 'rec' }, ...list.map((e) => {
        const a = d.answers[e.id];
        const st = !a?.submitted_at ? (a?.text ? '草稿' : '未答') : e.ty === 'identify' ? (a.correct ? '答对' : '答错') : '已答';
        const detail = a ? (a.choice ? `我的选择：${a.choice.join('、')}${a.reason ? ' · ' + a.reason : ''}` : a.text ? a.text : a.values ? Object.entries(a.values).map(([k, v]) => `${PARAM_ZH[k] || k} ${Array.isArray(v) ? `中心 (${v.join(', ')})` : v}`).join(' · ') : '') : '';
        return h('li', {}, h('a', { href: ch ? `${ch.u}#${e.id}` : '#' },
          h('div', { class: 'r1' }, h('span', { text: `${TYPE_ZH[e.ty] || e.ty} · ${e.t}` }), h('span', { class: `st ${st === '答对' ? 'ok' : st === '答错' ? 'no' : st === '已答' ? 'done' : ''}`, text: st })),
          detail ? h('div', { class: 'r2', text: detail }) : null));
      }))));
  }
  const todays = Object.entries<any>(d.answers).filter(([k]) => k.startsWith('today-')).sort((a, b) => b[0].localeCompare(a[0]));
  if (todays.length) {
    groups.push(h('section', { class: 'rec-group', id: 'today' }, h('h2', {}, '今日一图', h('small', { class: 'meta', text: `${todays.length} 条` })),
      h('ul', { class: 'rec' }, ...todays.map(([k, a]) => {
        const w = cat.works?.[a.work];
        return h('li', {}, h('a', { href: w?.u || '#' }, h('div', { class: 'r1' }, h('span', { text: `${k.slice(6)} · ${w?.t || a.work || ''}` })), h('div', { class: 'r2', text: a.text || '' })));
      }))));
  }
  const orphan = Object.keys(d.answers).filter((k) => !k.startsWith('today-') && !(cat.ex || []).some((e: any) => e.id === k));
  if (orphan.length) groups.push(h('section', { class: 'rec-group' }, h('h2', { text: '已下线的练习' }), h('ul', { class: 'rec' }, ...orphan.map((k) => h('li', {}, h('div', { class: 'r2', style: { padding: '12px 4px' }, text: `${k}：该条目已下线` }))))));
  box.replaceChildren(...groups);
  $('[data-ex-total]')!.textContent = `已作答 ${answered} / ${total}`;
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
function initMeTasks() {
  const box = $('[data-task-records]');
  if (!box) return;
  const cat = json('[data-me-catalog]') || {};
  const d = store.read();
  const chUrl = Object.fromEntries((cat.chapters || []).map((c: any) => [c.id, c]));
  const by = new Map<string, any[]>();
  for (const t of cat.tasks || []) { if (!by.has(t.c)) by.set(t.c, []); by.get(t.c)!.push(t); }
  let done = 0;
  const all = cat.tasks || [];
  const groups = [...by.entries()].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])).map(([c, list]) => {
    list.sort((a, b) => a.o - b.o);
    return h('section', { class: 'rec-group' }, h('h2', { text: `${c} ${chUrl[c]?.t || ''}` }),
      h('ul', { class: 'rec' }, ...list.map((t) => {
        const r = d.tasks[t.id];
        if (r?.status === 'done') done++;
        return h('li', {}, h('a', { href: chUrl[c] ? `${chUrl[c].u}#${t.id}` : '#' },
          h('div', { class: 'r1' }, h('span', { text: `任务 ${t.o} · ${t.t}` }), h('span', { class: `st ${r?.status === 'done' ? 'done' : ''}`, text: r?.status === 'done' ? `已完成 · ${fmtDate(r.done_at)}` : '待完成' })),
          h('div', { class: 'r2', text: `自评 ${(r?.checklist || []).length} / ${t.n}${(r?.reflection || []).filter(Boolean).length ? ' · 反思：' + r.reflection.filter(Boolean).join(' / ') : ''}` })));
      })));
  });
  box.replaceChildren(...groups);
  $('[data-task-total]')!.textContent = `已完成 ${done} / ${all.length}`;
}

// ---------- 数据导出导入 ----------
function initData() {
  const root = $('[data-me="data"]');
  if (!root) return;
  const info = () => {
    const d = store.read();
    $('[data-last-export]')!.textContent = `上次导出：${d.meta.last_export_at ? new Date(d.meta.last_export_at).toLocaleString('zh-CN') : '还没导出过'}`;
    const c = store.countRecords(d);
    $('[data-record-count]')!.textContent = `本机记录：收藏 ${c.fav} · 作答 ${c.ans} · 任务 ${c.tasks}${d.meta.records_since_export ? ` · 上次导出后新增或修改 ${d.meta.records_since_export} 条` : ''}`;
  };
  const stamp = () => { const t = new Date(); return `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, '0')}${String(t.getDate()).padStart(2, '0')}`; };
  const standalone = matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
  const fileBtn = $('[data-export-file]') as HTMLButtonElement;
  if (standalone) fileBtn.textContent = '分享备份文件';
  const download = (text: string, name: string) => {
    const blob = new Blob([text], { type: 'application/json' });
    const a = h('a', { href: URL.createObjectURL(blob), download: name }) as HTMLAnchorElement;
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  fileBtn.addEventListener('click', async () => {
    const text = store.exportPayload();
    const name = `visual-taste-${stamp()}.json`;
    if (standalone && (navigator as any).share) {
      try {
        const file = new File([text], name, { type: 'application/json' });
        if ((navigator as any).canShare?.({ files: [file] })) await (navigator as any).share({ files: [file], title: name });
        else await (navigator as any).share({ text, title: name });
        store.markExported(); info(); toast('已分享');
      } catch { toast('没有分享。可以改用“复制到剪贴板”'); }
      return;
    }
    download(text, name);
    store.markExported();
    info();
    toast(`已下载 ${name}`);
  });
  $('[data-export-copy]')!.addEventListener('click', async () => {
    const text = store.exportPayload();
    try {
      await navigator.clipboard.writeText(text);
      store.markExported(); info(); toast('已复制，可以粘贴到备忘录或发给自己');
    } catch {
      const ta = $('[data-import-text]') as HTMLTextAreaElement;
      ta.value = text; ta.select();
      toast('浏览器不允许自动复制：内容已放进下面的输入框，请手动全选复制');
    }
  });
  const fileIn = $('[data-import-file]') as HTMLInputElement;
  fileIn.addEventListener('change', async () => {
    const f = fileIn.files?.[0];
    if (!f) return;
    ($('[data-import-text]') as HTMLTextAreaElement).value = await f.text();
    toast(`已读入 ${f.name}，选择导入方式后点“导入”`);
  });
  const out = $('[data-import-result]')!;
  $('[data-import-go]')!.addEventListener('click', () => {
    const text = ($('[data-import-text]') as HTMLTextAreaElement).value.trim();
    const mode = ($('input[name="import-mode"]:checked') as HTMLInputElement).value as 'merge' | 'replace';
    out.hidden = false;
    if (!text) { out.className = 'result-box err'; out.textContent = '先选择文件或粘贴内容。'; return; }
    if (mode === 'replace' && !confirm('覆盖会用导入的内容整体替换本机记录（当前数据会先自动备份在浏览器里）。继续？')) return;
    const r = store.importData(text, mode);
    if (!r.ok) { out.className = 'result-box err'; out.textContent = r.error; return; }
    out.className = 'result-box';
    out.textContent = `${mode === 'merge' ? '已合并' : '已覆盖'}：导入 ${r.fav} 条收藏、${r.ans} 条作答、${r.tasks} 个任务。`;
    info();
    syncFavButtons();
  });
  $('[data-clear]')!.addEventListener('click', () => {
    if (!confirm('清空本机全部记录？会先自动导出一份到下载。')) return;
    if (!confirm('再确认一次：清空后本机的收藏、作答、任务记录都会删除。')) return;
    download(store.exportPayload(), `visual-taste-${stamp()}-before-clear.json`);
    store.clearAll();
    info();
    syncFavButtons();
    toast('已清空，备份已下载');
  });
  info();
}

// ---------- 搜索 ----------
function initSearch() {
  const root = $('[data-search-page]');
  if (!root) return;
  const input = $('[data-q]') as HTMLInputElement;
  const res = $('[data-q-results]')!;
  const full = $('[data-q-full]')!;
  const fullList = $('[data-q-full-list]')!;
  const fullNote = $('[data-q-full-note]')!;
  let type = '';
  let items: any[] = [];
  const expanded = new Set<string>();
  let pf: any = null;
  let pfState: 'init' | 'ok' | 'fail' = 'init';
  const loadIdx = fetch(url('search-index.json')).then((r) => r.json()).then((j) => { items = j.items; }).catch(() => { res.replaceChildren(h('p', { class: 'sr-note', text: '搜索索引加载失败，请刷新再试。' })); });
  const loadPf = (async () => {
    try {
      const p = url('pagefind/');
      pf = await import(/* @vite-ignore */ `${p}pagefind.js`);
      await pf.options({ baseUrl: BASE, bundlePath: p });
      await pf.init();
      pfState = 'ok';
    } catch { pfState = 'fail'; }
  })();
  const mark = (text: string, q: string) => {
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0 || !q) return [document.createTextNode(text)];
    return [document.createTextNode(text.slice(0, i)), h('mark', { text: text.slice(i, i + q.length) }), document.createTextNode(text.slice(i + q.length))];
  };
  const GROUP: Record<string, string> = { chapter: '章节', work: '作品', term: '术语' };
  let seq = 0;
  const run = async () => {
    const q = input.value.trim();
    const my = ++seq;
    const p = new URLSearchParams(location.search);
    if (q) p.set('q', q); else p.delete('q');
    history.replaceState(history.state, '', location.pathname + (p.toString() ? `?${p}` : ''));
    await loadIdx;
    if (my !== seq) return;
    if (!q) { res.replaceChildren(); full.hidden = true; return; }
    const ql = q.toLowerCase();
    const hits = items.filter((it) => (!type || it.k === type) && it.s.some((s: string) => String(s).toLowerCase().includes(ql)));
    const groups: HTMLElement[] = [];
    for (const k of ['chapter', 'work', 'term']) {
      const list = hits.filter((x) => x.k === k);
      if (!list.length) continue;
      const lim = expanded.has(k) ? list.length : 20;
      groups.push(h('section', { class: 'sr-group' }, h('h2', { text: `${GROUP[k]} · ${list.length}` }),
        h('ul', { class: 'sr' }, ...list.slice(0, lim).map((x) => h('li', {}, h('a', { href: x.u },
          h('div', { class: 's1' }, ...mark(x.t, q), x.en ? h('small', { text: x.en }) : null),
          x.sub ? h('div', { class: 's2' }, ...mark(x.sub, q)) : null)))),
        list.length > lim ? h('button', { class: 'btn small more-btn', type: 'button', text: `再显示 ${list.length - lim} 条`, onclick: () => { expanded.add(k); run(); } }) : null));
    }
    res.replaceChildren(...(groups.length ? groups : [h('p', { class: 'sr-note', text: '章节、作品、作者、术语里没有找到。' })]));
    // Pagefind 正文全文
    full.hidden = false;
    await loadPf;
    if (my !== seq) return;
    if (pfState !== 'ok') { fullList.replaceChildren(); fullNote.textContent = '正文全文搜索暂不可用。'; return; }
    fullNote.textContent = '搜索中…';
    try {
      const r = await pf.search(q);
      const data = await Promise.all(r.results.slice(0, 12).map((x: any) => x.data()));
      if (my !== seq) return;
      fullList.replaceChildren(...data.map((x: any) => {
        const ex = h('div', { class: 's2' });
        // Pagefind 的摘录带 <mark>：解析为文本节点 + mark，避免直接注入 HTML
        const tmp = new DOMParser().parseFromString(`<div>${x.excerpt}</div>`, 'text/html');
        tmp.body.firstChild!.childNodes.forEach((n) => ex.append(n.nodeName === 'MARK' ? h('mark', { text: n.textContent || '' }) : document.createTextNode(n.textContent || '')));
        return h('li', {}, h('a', { href: x.url }, h('div', { class: 's1', text: x.meta?.title?.replace(/ · 视觉审美训练站$/, '') || x.url }), ex));
      }));
      fullNote.textContent = data.length ? '' : '正文里没有找到。';
    } catch { fullNote.textContent = '正文全文搜索暂不可用。'; }
  };
  let tm: any;
  input.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(run, 150); });
  $$('[data-q-type] button').forEach((b) => b.addEventListener('click', () => {
    type = b.dataset.t || '';
    $$('[data-q-type] button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    run();
  }));
  const q0 = new URLSearchParams(location.search).get('q');
  if (q0) { input.value = q0; run(); }
  input.focus();
}

// ---------- 图片体检 ----------
function initCheck() {
  const root = $('[data-check-page]');
  if (!root) return;
  const list: any[] = json('[data-check-list]') || [];
  const out = $('[data-check-out]')!;
  const bar = $('[data-check-bar]') as HTMLElement;
  const status = $('[data-check-status]')!;
  let results: any[] = [];
  // ?skip=host1,host2 / ?only=host：按域名筛选（例如另有进程在串行复测 Commons 时跳过它）；跳过的张数单列，不计入成功或失败
  const sp = new URLSearchParams(location.search);
  const hostList = (k: string) => (sp.get(k) || '').split(',').map((x) => x.trim()).filter(Boolean);
  const skipHosts = hostList('skip');
  const onlyHosts = hostList('only');
  const hostOk = (u: string) => {
    const host = new URL(u).hostname;
    const hit = (hs: string[]) => hs.some((x) => host === x || host.endsWith('.' + x));
    return !(skipHosts.length && hit(skipHosts)) && !(onlyHosts.length && !hit(onlyHosts));
  };
  const allJobs = list.flatMap((w) => ['thumb', 'display', 'large'].map((tier) => ({ id: w.id, tier, url: w.t[tier], w })));
  const skipped = allJobs.filter((j) => !hostOk(j.url)).length;
  const skipNote = skipped ? ` · 按域名筛选跳过 ${skipped} 张（未检查）` : '';
  if (skipped) status.textContent = `未开始${skipNote}`;
  const jobsOf = (only?: any[]) => (only || allJobs.filter((j) => hostOk(j.url)));
  const run = async (jobs: any[]) => {
    out.replaceChildren();
    const done: any[] = [];
    const byHost = new Map<string, any[]>();
    for (const j of jobs) { const host = new URL(j.url).hostname; if (!byHost.has(host)) byHost.set(host, []); byHost.get(host)!.push(j); }
    let active = 0;
    const total = jobs.length;
    let fail = 0, bad = 0;
    const one = (j: any) => new Promise<void>((resolve) => {
      const img = new Image();
      let fin = false;
      const t = setTimeout(() => end(false), 20000);
      function end(ok: boolean) {
        if (fin) return; fin = true; clearTimeout(t);
        const w = img.naturalWidth, hh = img.naturalHeight;
        const aspectOk = ok ? Math.abs(w / hh - j.w.a) / j.w.a <= 0.01 : null;
        const want = j.tier === 'display' ? j.w.dw : j.tier === 'large' ? j.w.lw : null;
        const widthOk = ok ? (want == null ? true : w === want) : null;
        const r = { id: j.id, tier: j.tier, url: j.url, ok, w: ok ? w : 0, h: ok ? hh : 0, aspect_ok: aspectOk, width_ok: widthOk };
        done.push(r);
        if (!ok) fail++; else if (!aspectOk || !widthOk) bad++;
        if (!ok || !aspectOk || !widthOk) {
          out.append(h('li', {}, h('span', { class: 'bad', text: `${ok ? '!' : '✗'} ${j.id} · ${j.tier}` }), h('br'), h('span', { class: 'meta', text: `${new URL(j.url).hostname} · ${!ok ? '加载失败' : !aspectOk ? `宽高比 ${(w / hh).toFixed(3)}，记录 ${j.w.a}` : `宽 ${w}，记录 ${j.tier}_w ${want}`}` })));
        }
        bar.style.width = `${(done.length / total) * 100}%`;
        status.textContent = `进度 ${done.length} / ${total} · 失败 ${fail} · 尺寸不符 ${bad}`;
        resolve();
      }
      img.onload = () => end(img.naturalWidth > 0);
      img.onerror = () => end(false);
      img.src = j.url;
    });
    await new Promise<void>((resolveAll) => {
      const hosts = [...byHost.keys()];
      const busy = new Set<string>();
      const pump = () => {
        if (done.length === total) return resolveAll();
        for (const host of hosts) {
          if (active >= 4) break;
          const q = byHost.get(host)!;
          if (busy.has(host) || !q.length) continue;
          busy.add(host); active++;
          // Commons（wikimedia.org）相邻请求 ≥ 8.5 秒（D-51、D-80），其他域名 300 ms
          one(q.shift()).then(() => setTimeout(() => { busy.delete(host); active--; pump(); }, /(^|\.)wikimedia\.org$/.test(host) ? 8500 : 300));
        }
      };
      pump();
    });
    results = done;
    status.textContent = `完成：${total} 张 · 成功 ${total - fail} · 失败 ${fail} · 尺寸不符 ${bad}${fail === 0 && bad === 0 && !skipped ? ' · 全部通过' : ''}${skipNote}`;
    ($('[data-check-copy]') as HTMLButtonElement).disabled = false;
    ($('[data-check-failed]') as HTMLButtonElement).disabled = !results.some((r) => !r.ok);
  };
  $('[data-check-start]')!.addEventListener('click', () => run(jobsOf()));
  $('[data-check-failed]')!.addEventListener('click', () => {
    const failed = results.filter((r) => !r.ok).map((r) => ({ id: r.id, tier: r.tier, url: r.url, w: list.find((w) => w.id === r.id) }));
    run(failed);
  });
  $('[data-check-copy]')!.addEventListener('click', async () => {
    const text = JSON.stringify(results, null, 1);
    try { await navigator.clipboard.writeText(text); toast('已复制结果 JSON'); } catch { const ta = h('textarea', { text }); out.prepend(h('li', {}, ta)); (ta as HTMLTextAreaElement).select(); }
  });
}

export function initPages() {
  initChapter();
  initHome();
  initNudge();
  initPart();
  initWall();
  initWork();
  initMeFav();
  initMeEx();
  initMeTasks();
  initData();
  initSearch();
  initCheck();
  void stripBase;
}
