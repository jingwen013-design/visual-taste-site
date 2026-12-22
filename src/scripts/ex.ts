// 练习组件：C-Compare、C-Edit、C-Analysis、C-Identify、C-Task、C-Video。
import * as store from './store';
import { $, $$, h, toast, fmtDate } from './util';
import { filterCss, tempLayer, frameGeom, clamp } from '../lib/edit';

const now = () => new Date().toISOString();
const BLEND_OK = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('mix-blend-mode', 'multiply');

function reveal(root: HTMLElement, on: boolean) {
  const w = $('[data-reveal-wrap]', root) as HTMLDetailsElement | null;
  if (!w) return;
  w.classList.toggle('on', on);
  w.open = on;
  root.classList.toggle('revealed', on);
}
function openCredits(root: HTMLElement, on: boolean) {
  $$('details[data-credit]', root).forEach((d) => ((d as HTMLDetailsElement).open = on));
}
export function changed() {
  document.dispatchEvent(new CustomEvent('vt:answers'));
}

// ---------- C-Compare ----------
function initCompare(root: HTMLElement) {
  const id = root.dataset.ex!;
  const reasonIn = $('[data-reason]', root) as HTMLInputElement;
  const submit = $('[data-submit]', root) as HTMLButtonElement;
  const hint = $('[data-hint]', root)!;
  const radios = $$<HTMLInputElement>('input[type=radio]', root);
  const failed = new Set<string>();
  const state = () => {
    const pick = radios.find((r) => r.checked)?.value;
    const reason = reasonIn.value.trim();
    submit.disabled = !pick || !reason;
    hint.classList.toggle('warn', failed.size > 0);
    hint.textContent = failed.size ? '两张图都显示后再作答' : !pick && !reason ? '先选一个，再写一句理由' : !pick ? '还没选' : !reason ? '还差一句理由' : '';
  };
  root.addEventListener('vt:stagefail', (e) => { failed.add(((e.target as HTMLElement).closest('[data-opt]') as HTMLElement)?.dataset.opt || '?'); state(); });
  root.addEventListener('vt:stageload', (e) => { failed.delete(((e.target as HTMLElement).closest('[data-opt]') as HTMLElement)?.dataset.opt || '?'); state(); });
  radios.forEach((r) => r.addEventListener('change', state));
  reasonIn.addEventListener('input', state);
  const showRevealed = (a: any) => {
    radios.forEach((r) => { r.checked = (a.choice || []).includes(r.value); r.disabled = true; });
    reasonIn.value = a.reason || '';
    reasonIn.disabled = true;
    submit.hidden = true;
    hint.textContent = '';
    const mine = $('[data-mine]', root)!;
    mine.replaceChildren(h('b', { text: `你的选择：${(a.choice || []).join('、')}` }), document.createTextNode(' · 你的理由：'), document.createTextNode(a.reason || ''));
    $$('.stage', root).forEach((s) => s.classList.remove('ann-pending'));
    openCredits(root, true);
    reveal(root, true);
  };
  submit.addEventListener('click', () => {
    const pick = radios.find((r) => r.checked)?.value;
    const c = store.clip(reasonIn.value.trim());
    if (!pick || !c.text) return state();
    if (c.cut) toast('理由超过 2000 字，已截断');
    const d = store.update((d) => {
      const old = d.answers[id];
      d.answers[id] = { type: 'compare', choice: [pick], reason: c.text, submitted_at: old?.submitted_at || now(), updated_at: now() };
    }, { record: true });
    showRevealed(d.answers[id]);
    changed();
  });
  $('[data-redo]', root)?.addEventListener('click', () => {
    radios.forEach((r) => { r.disabled = false; });
    reasonIn.disabled = false;
    submit.hidden = false;
    reveal(root, false);
    openCredits(root, false);
    $$('.stage', root).forEach((s) => { if ($('svg.ann', s)) s.classList.add('ann-pending'); });
    state();
    radios[0]?.focus();
  });
  const a = store.read().answers[id];
  if (a && a.choice) showRevealed(a);
  else { reveal(root, false); state(); }
}

// ---------- C-Edit ----------
function initEdit(root: HTMLElement) {
  const id = root.dataset.ex!;
  const cfgEl = $('[data-edit-config]', root);
  if (!cfgEl) return;
  const cfg = JSON.parse(cfgEl.textContent || '{}');
  const stage = $('[data-edit-stage]', root);
  if (!stage) return;
  const img = $('img', stage) as HTMLImageElement;
  const layer = $('[data-temp]', stage) as HTMLElement;
  const params: any[] = cfg.params;
  const frameP = params.find((p) => p.control === 'frame');
  const vals: Record<string, any> = {};
  const reset = () => { for (const p of params) vals[p.param] = Array.isArray(p.initial) ? [...p.initial] : p.initial; };
  reset();
  let holding = false;
  let raf = 0;
  const fmt = (p: any, v: number) => (p.param === 'temperature' ? (v > 0 ? `暖 ${v}` : v < 0 ? `冷 ${-v}` : '0') : `${v}${p.unit || ''}`);
  const render = () => {
    raf = 0;
    const v = holding ? {} : vals;
    img.style.filter = filterCss(v);
    const t = tempLayer(holding ? 0 : vals.temperature || 0, BLEND_OK);
    layer.style.display = t.display;
    layer.style.background = t.background;
    layer.style.opacity = t.opacity;
    layer.style.mixBlendMode = t.blend;
    if (frameP) {
      const g = frameGeom(cfg.aspect, frameP.frame, vals.crop);
      vals.crop = [g.cx, g.cy];
      img.style.width = `${g.width}%`;
      img.style.left = `${g.left}%`;
      img.style.top = `${g.top}%`;
      const box = $('[data-box]', root);
      if (box) Object.assign(box.style, { left: `${(g.cx - g.size / 2) * 100}%`, top: `${(g.cy - g.fh / 2) * 100}%`, width: `${g.size * 100}%`, height: `${g.fh * 100}%` });
    }
    for (const p of params) {
      if (p.control === 'slider') {
        const r = $(`input[data-param="${p.param}"]`, root) as HTMLInputElement;
        if (r && Number(r.value) !== vals[p.param]) r.value = String(vals[p.param]);
        const o = $(`[data-out="${p.param}"]`, root);
        if (o) o.textContent = fmt(p, vals[p.param]);
      } else if (p.control === 'toggle') {
        $$(`button[data-param="${p.param}"]`, root).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.val) === vals[p.param])));
      }
    }
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };
  $$<HTMLInputElement>('input[type=range][data-param]', root).forEach((r) => r.addEventListener('input', () => { vals[r.dataset.param!] = Number(r.value); schedule(); }));
  $$('button[data-param]', root).forEach((b) => b.addEventListener('click', () => { vals[b.dataset.param!] = Number(b.dataset.val); schedule(); }));
  // 取景框：小地图任意位置按下即跟手
  const mm = $('[data-minimap]', root);
  if (mm && frameP) {
    const move = (e: PointerEvent) => {
      const r = mm.getBoundingClientRect();
      // 小地图里图片按 contain 显示；容器比例即图片比例
      vals.crop = [clamp((e.clientX - r.left) / r.width, 0, 1), clamp((e.clientY - r.top) / r.height, 0, 1)];
      schedule();
    };
    mm.addEventListener('pointerdown', (e) => { e.preventDefault(); mm.setPointerCapture(e.pointerId); move(e); });
    mm.addEventListener('pointermove', (e) => { if (mm.hasPointerCapture(e.pointerId)) move(e); });
    $$('[data-nudge]', root).forEach((b) => b.addEventListener('click', () => {
      const [dx, dy] = b.dataset.nudge!.split(',').map(Number);
      vals.crop = [vals.crop[0] + dx * 0.02, vals.crop[1] + dy * 0.02];
      schedule();
    }));
  }
  const hold = $('[data-hold]', root);
  if (hold) {
    const on = (e: Event) => { e.preventDefault(); holding = true; hold.textContent = '松开回到调整后'; schedule(); };
    const off = () => { if (!holding) return; holding = false; hold.textContent = '按住看原图'; schedule(); };
    hold.addEventListener('pointerdown', on);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => hold.addEventListener(ev, off));
    hold.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') on(e); });
    hold.addEventListener('keyup', off);
    hold.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  $('[data-reset]', root)?.addEventListener('click', () => { reset(); schedule(); });
  const showResult = (values: any) => {
    const ul = $('[data-result]', root)!;
    ul.replaceChildren(...params.map((p) => {
      const v = values[p.param];
      if (p.control === 'frame') {
        const dist = Math.hypot(v[0] - p.target[0], v[1] - p.target[1]);
        return h('li', { text: dist <= p.tolerance ? `${p.label}：和解析一致` : `${p.label}：你的取景框中心在 (${v[0].toFixed(2)}, ${v[1].toFixed(2)})，解析建议 (${p.target[0]}, ${p.target[1]})` });
      }
      return h('li', { text: Math.abs(v - p.target) <= p.tolerance ? `${p.label}：你停在 ${fmt(p, v)}，和解析一致` : `${p.label}：你停在 ${fmt(p, v)}，解析建议 ${fmt(p, p.target)}` });
    }));
    reveal(root, true);
    openCredits(root, true);
  };
  $('[data-submit]', root)?.addEventListener('click', () => {
    const values: any = {};
    for (const p of params) values[p.param] = Array.isArray(vals[p.param]) ? vals[p.param].map((x: number) => Math.round(x * 1000) / 1000) : vals[p.param];
    store.update((d) => {
      const old = d.answers[id];
      d.answers[id] = { type: 'edit', values, submitted_at: old?.submitted_at || now(), updated_at: now() };
    }, { record: true });
    showResult(values);
    changed();
  });
  $('[data-target]', root)?.addEventListener('click', () => {
    const from = { ...vals };
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      for (const p of params) {
        if (p.control === 'frame') vals.crop = [from.crop[0] + (p.target[0] - from.crop[0]) * e, from.crop[1] + (p.target[1] - from.crop[1]) * e];
        else if (p.control === 'toggle') vals[p.param] = k < 1 ? from[p.param] : p.target;
        else vals[p.param] = Math.round(from[p.param] + (p.target - from[p.param]) * e);
      }
      render();
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    stage.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
  const a = store.read().answers[id];
  if (a?.values) {
    for (const p of params) if (a.values[p.param] !== undefined) vals[p.param] = a.values[p.param];
    showResult(a.values);
  } else reveal(root, false);
  render();
}

// ---------- C-Analysis ----------
function countSentences(t: string) {
  return (t.match(/[^。！？!?…]+[。！？!?…]+/g) || []).length + (/[^。！？!?…\s]\s*$/.test(t) ? 1 : 0);
}
function initAnalysis(root: HTMLElement) {
  const id = root.dataset.ex!;
  const ta = $('[data-text]', root) as HTMLTextAreaElement;
  const cnt = $('[data-count]', root)!;
  const min = Number(root.dataset.min || 3);
  const max = Number(root.dataset.max || 5);
  const upd = () => {
    const n = countSentences(ta.value);
    cnt.textContent = `已写 ${n} 句（建议 ${min}–${max} 句）${n && n < min ? ' · 少于建议，也可以提交' : ''}`;
    cnt.classList.toggle('warn', n > 0 && n < min);
  };
  let draftTimer: any = null;
  const saveDraft = () => {
    draftTimer = null;
    const c = store.clip(ta.value);
    store.update((d) => { const old = d.answers[id] || { type: 'analysis' }; d.answers[id] = { ...old, type: 'analysis', text: c.text, updated_at: now() }; });
  };
  // 失焦或离开页面时立即落盘，避免 2 秒内切走丢草稿
  const flushDraft = () => { if (draftTimer) { clearTimeout(draftTimer); saveDraft(); } };
  ta.addEventListener('input', () => {
    upd();
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 2000);
  });
  ta.addEventListener('blur', flushDraft);
  window.addEventListener('pagehide', flushDraft);
  const checks = $$<HTMLInputElement>('[data-check]', root);
  const done = () => {
    const a = store.read().answers[id] || {};
    checks.forEach((c) => (c.checked = (a.checklist || []).includes(c.dataset.check!)));
    openCredits(root, true);
    reveal(root, true);
    $('[data-submit]', root)!.textContent = '更新我的分析';
  };
  $('[data-submit]', root)!.addEventListener('click', () => {
    clearTimeout(draftTimer); draftTimer = null;
    const c = store.clip(ta.value.trim());
    if (!c.text) { cnt.textContent = '先写几句再提交'; cnt.classList.add('warn'); ta.focus(); return; }
    if (c.cut) toast('超过 2000 字，已截断');
    store.update((d) => {
      const old = d.answers[id] || {};
      d.answers[id] = { type: 'analysis', text: c.text, checklist: old.checklist || [], submitted_at: old.submitted_at || now(), updated_at: now() };
    }, { record: true });
    done();
    changed();
    toast('已提交，下面是参考分析');
  });
  checks.forEach((c) => c.addEventListener('change', () => {
    store.update((d) => {
      const a = d.answers[id] || { type: 'analysis', text: ta.value };
      a.checklist = checks.filter((x) => x.checked).map((x) => x.dataset.check);
      a.updated_at = now();
      d.answers[id] = a;
    }, { record: true });
    const s = $('[data-saved]', root);
    if (s) s.textContent = `已勾 ${checks.filter((x) => x.checked).length} / ${checks.length}`;
  }));
  const a = store.read().answers[id];
  if (a?.text) ta.value = a.text;
  upd();
  if (a?.submitted_at) done(); else reveal(root, false);
}

// ---------- C-Identify ----------
function initIdentify(root: HTMLElement) {
  const id = root.dataset.ex!;
  const multi = root.dataset.multi === '1';
  const answer = (root.dataset.answer || '').split(',').filter(Boolean);
  const needReason = root.dataset.reasonRequired === '1';
  const inputs = $$<HTMLInputElement>('.id-opt input', root);
  const reasonIn = $('[data-reason]', root) as HTMLInputElement | null;
  const submit = $('[data-submit]', root) as HTMLButtonElement;
  const hint = $('[data-hint]', root)!;
  const state = () => {
    const any = inputs.some((i) => i.checked);
    const r = !needReason || !!reasonIn?.value.trim();
    submit.disabled = !any || !r;
    hint.textContent = !any ? (multi ? '可以多选' : '先选一个') : !r ? '还差你的依据' : '';
  };
  inputs.forEach((i) => i.addEventListener('change', state));
  reasonIn?.addEventListener('input', state);
  const show = (a: any) => {
    const choice: string[] = a.choice || [];
    inputs.forEach((i) => {
      i.checked = choice.includes(i.value);
      i.disabled = true;
      const opt = i.closest('.id-opt') as HTMLElement;
      const isAns = answer.includes(i.value);
      opt.classList.toggle('right', isAns);
      opt.classList.toggle('wrong', !isAns && i.checked);
      const m = $('[data-mark]', opt);
      if (m) m.textContent = isAns ? (i.checked ? '✓ 你选对了' : '✓ 正确答案') : i.checked ? '✗ 不对' : '';
    });
    if (reasonIn) { reasonIn.value = a.reason || ''; reasonIn.disabled = true; }
    submit.hidden = true;
    hint.textContent = '';
    const v = $('[data-verdict]', root)!;
    v.classList.toggle('ok', !!a.correct);
    v.classList.toggle('no', !a.correct);
    if (!v.dataset.base) v.dataset.base = v.textContent || '';
    v.textContent = `${a.correct ? '答对了' : '没答对'} · ${v.dataset.base}`;
    const mine = $('[data-mine]', root)!;
    mine.replaceChildren(h('b', { text: `你的选择：${choice.join('、')}` }), ...(a.reason ? [document.createTextNode(' · 你的依据：'), document.createTextNode(a.reason)] : []));
    openCredits(root, true);
    reveal(root, true);
  };
  submit.addEventListener('click', () => {
    const choice = inputs.filter((i) => i.checked).map((i) => i.value);
    if (!choice.length) return;
    const c = store.clip(reasonIn?.value.trim() || '');
    const correct = choice.length === answer.length && choice.every((k) => answer.includes(k));
    const d = store.update((d) => {
      const old = d.answers[id];
      d.answers[id] = { type: 'identify', choice, reason: c.text, correct, submitted_at: old?.submitted_at || now(), updated_at: now() };
    }, { record: true });
    show(d.answers[id]);
    changed();
  });
  $('[data-redo]', root)?.addEventListener('click', () => {
    inputs.forEach((i) => { i.disabled = false; const o = i.closest('.id-opt')!; o.classList.remove('right', 'wrong'); const m = $('[data-mark]', o); if (m) m.textContent = ''; });
    if (reasonIn) reasonIn.disabled = false;
    submit.hidden = false;
    reveal(root, false);
    openCredits(root, false);
    state();
  });
  const a = store.read().answers[id];
  if (a?.choice) show(a); else { reveal(root, false); state(); }
}

// ---------- C-Task ----------
function initTask(root: HTMLElement) {
  const id = root.dataset.task!;
  const checks = $$<HTMLInputElement>('[data-check]', root);
  const refls = $$<HTMLTextAreaElement>('[data-refl]', root);
  const btn = $('[data-done]', root) as HTMLButtonElement;
  const status = $('[data-status]', root)!;
  const saved = $('[data-saved]', root)!;
  const draw = () => {
    const t = store.read().tasks[id];
    const done = t?.status === 'done';
    status.textContent = done ? '已完成' : '待完成';
    status.classList.toggle('done', done);
    btn.textContent = done ? `已完成 · ${fmtDate(t.done_at)}（撤销）` : '标记完成';
    btn.classList.toggle('primary', !done);
  };
  const save = (patch: (t: any) => void) => {
    store.update((d) => {
      const t = d.tasks[id] || { status: 'todo', checklist: [], reflection: [], done_at: null };
      patch(t);
      t.updated_at = now();
      d.tasks[id] = t;
    }, { record: true });
    saved.textContent = '已保存在本机';
    changed();
  };
  checks.forEach((c) => c.addEventListener('change', () => save((t) => { t.checklist = checks.filter((x) => x.checked).map((x) => x.dataset.check); })));
  let timer: any = null;
  const saveRefl = () => { timer = null; save((t) => { t.reflection = refls.map((x) => store.clip(x.value).text); }); };
  // 失焦或离开页面时立即落盘
  const flushRefl = () => { if (timer) { clearTimeout(timer); saveRefl(); } };
  refls.forEach((ta) => {
    ta.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(saveRefl, 1000); });
    ta.addEventListener('blur', flushRefl);
  });
  window.addEventListener('pagehide', flushRefl);
  btn.addEventListener('click', () => {
    const cur = store.read().tasks[id];
    const done = cur?.status === 'done';
    save((t) => { t.status = done ? 'todo' : 'done'; t.done_at = done ? null : now(); t.reflection = refls.map((x) => store.clip(x.value).text); });
    draw();
    if (!done) toast('好。照片留在你的相册里。');
  });
  const t = store.read().tasks[id];
  if (t) {
    checks.forEach((c) => (c.checked = (t.checklist || []).includes(c.dataset.check!)));
    refls.forEach((x, i) => (x.value = t.reflection?.[i] || ''));
  }
  draw();
}

// ---------- C-Video ----------
function initVideo(root: HTMLElement) {
  const b = $('[data-embed]', root) as HTMLButtonElement | null;
  if (!b) return;
  b.addEventListener('click', () => {
    const f = h('iframe', {
      src: b.dataset.embed, title: b.getAttribute('aria-label') || '视频', loading: 'lazy',
      allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
      allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin',
    });
    b.replaceWith(f);
  });
}

export function initExercises() {
  $$('[data-type="compare"]').forEach(initCompare);
  $$('[data-type="edit"]').forEach(initEdit);
  $$('[data-type="analysis"]').forEach(initAnalysis);
  $$('[data-type="identify"]').forEach(initIdentify);
  $$('[data-task]').forEach(initTask);
  $$('[data-video]').forEach(initVideo);
}
