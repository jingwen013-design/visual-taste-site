#!/usr/bin/env node
// npm run data:merge —— 把 data/_parts/**/ 合并成 data/*.json（schema 第 11 节）。
// 默认严格：任何冲突或缺失引用都失败，不写输出。--lenient（或 VT_LENIENT=1）把失败降为警告并照常输出，仅供开发期搭站。
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, rel, readJson, Issues, imageKey, loadChapters, isLenient, CACHE_DIR, byChapter } from './lib/common.mjs';
import { CHAPTER_BY_ID, ELEMENT_BY_CHAPTER } from '../src/lib/toc.mjs';

const lenient = isLenient();
const issues = new Issues('data:merge');
const PARTS_DIR = path.join(ROOT, 'data/_parts');
const KINDS = ['works', 'works.patch', 'exercises', 'tasks', 'videos', 'glossary'];
const isExample = (id) => typeof id === 'string' && id.startsWith('EXAMPLE-');

function loadShell(file, chapter) {
  const r = rel(file);
  if (!fs.existsSync(file)) {
    issues.warn({ chapter, file: r, code: 'shard-missing', msg: '分片文件不存在，按空处理', fix: '本章没有此类条目时写 { "version": 1, "items": [] }' });
    return [];
  }
  let d;
  try { d = readJson(file); } catch (e) {
    issues.error({ chapter, file: r, code: 'json', msg: `JSON 解析失败：${e.message}`, fix: '修正 JSON 语法' });
    return [];
  }
  if (!d || d.version !== 1 || !Array.isArray(d.items)) {
    issues.error({ chapter, file: r, code: 'shell', msg: '文件外壳必须是 { "version": 1, "items": [...] }', fix: '按 schema 1.1 包外壳' });
    return Array.isArray(d?.items) ? d.items : [];
  }
  return d.items;
}

// ---------- 登记表 ----------
const regFile = path.join(PARTS_DIR, '_registry.json');
let registry = new Map();
if (fs.existsSync(regFile)) {
  try {
    const r = readJson(regFile);
    for (const w of r.works || []) {
      if (registry.has(w.id)) issues.error({ file: rel(regFile), code: 'reg-dup', msg: `登记表中 ${w.id} 出现两次`, fix: '登记表每个 id 只登记一次' });
      registry.set(w.id, w);
    }
  } catch (e) { issues.error({ file: rel(regFile), code: 'json', msg: `登记表 JSON 解析失败：${e.message}` }); }
} else issues.error({ file: 'data/_parts/_registry.json', code: 'reg-missing', msg: '缺少作品 id 登记表' });
const retired = new Map();
for (const w of registry.values()) for (const old of w.replaces || []) retired.set(old, w.id);

const termsFile = path.join(PARTS_DIR, '_terms.json');
let terms = null;
if (fs.existsSync(termsFile)) {
  try {
    const t = readJson(termsFile);
    const arr = Array.isArray(t) ? t : t.items || t.terms || [];
    terms = new Map(arr.map((x) => [x.id, x]));
  } catch (e) { issues.error({ file: rel(termsFile), code: 'json', msg: `_terms.json 解析失败：${e.message}` }); }
} else {
  issues.warn({ file: 'data/_parts/_terms.json', code: 'terms-missing', msg: '_terms.json 尚不存在：术语 owner 暂按所在分片目录认定，未做登记核对', fix: '总控产出 _terms.json 后自动启用核对' });
}

// ---------- 读分片 ----------
const dirs = fs.existsSync(PARTS_DIR)
  ? fs.readdirSync(PARTS_DIR).filter((d) => /^\d\.\d$/.test(d) && fs.statSync(path.join(PARTS_DIR, d)).isDirectory()).sort(byChapter)
  : [];
for (const d of fs.readdirSync(PARTS_DIR)) {
  if (!d.startsWith('_') && !/^\d\.\d$/.test(d)) issues.warn({ file: `data/_parts/${d}`, code: 'stray', msg: '无法识别的分片目录或文件，已忽略' });
}

const works = new Map(); // id -> { rec, chapter, file }
const notesBy = new Map(); // id -> Map(chapter -> {note, file})
const patches = []; // { id, notes, chapter, file }
const coll = { exercises: new Map(), tasks: new Map(), videos: new Map(), glossary: new Map() };
const imageKeys = new Map();

for (const ch of dirs) {
  if (!CHAPTER_BY_ID[ch]) issues.error({ chapter: ch, file: `data/_parts/${ch}/`, code: 'chapter', msg: `分片目录 ${ch} 不是目录表里的章号` });
  const base = path.join(PARTS_DIR, ch);
  const f = (k) => path.join(base, `${k}.json`);
  // works
  for (const w of loadShell(f('works'), ch)) {
    if (isExample(w.id)) continue;
    const file = `data/_parts/${ch}/works.json`;
    if (!w.id) { issues.error({ chapter: ch, file, msg: '作品记录缺 id' }); continue; }
    if (works.has(w.id)) {
      const prev = works.get(w.id);
      issues.error({ chapter: ch, file, code: 'work-dup', msg: `作品 ${w.id} 有两条完整记录（${prev.file} 与本文件）`, fix: `只保留 owner 章（登记表 owner=${registry.get(w.id)?.owner ?? '未登记'}）的完整记录，另一章改写 works.patch.json` });
      continue;
    }
    const reg = registry.get(w.id);
    if (!reg) {
      if (retired.has(w.id)) issues.error({ chapter: ch, file, code: 'work-retired', msg: `作品 ${w.id} 是登记表中已废弃的旧 id`, fix: `改用 ${retired.get(w.id)}` });
      else issues.warn({ chapter: ch, file, code: 'work-unregistered', msg: `作品 ${w.id} 不在登记表中（本章提供了完整记录，按新增处理）`, fix: '总控把它登记进 _registry.json（owner=本章）' });
    } else if (reg.owner !== ch) {
      issues.error({ chapter: ch, file, code: 'work-owner', msg: `作品 ${w.id} 的完整记录写在 ${ch}，但登记表 owner 是 ${reg.owner}`, fix: `把完整记录移到 data/_parts/${reg.owner}/works.json，本章只在 works.patch.json 写本章 note；或由总控把 owner 改为 ${ch}` });
    }
    works.set(w.id, { rec: w, chapter: ch, file });
    for (const n of w.notes || []) {
      if (n.chapter !== ch) issues.warn({ chapter: ch, file, code: 'note-foreign', msg: `${w.id} 的完整记录里带有 ${n.chapter} 章的 note`, fix: `别章的 note 应写在 data/_parts/${n.chapter}/works.patch.json` });
      addNote(w.id, n, file, ch);
    }
    // 图身份键
    if (w.image && w.image.display) {
      const k = imageKey(w.image.display, w.image);
      if (imageKeys.has(k) && imageKeys.get(k) !== w.id) {
        issues.error({ chapter: ch, file, code: 'image-dup', msg: `${w.id} 与 ${imageKeys.get(k)} 指向同一张图（${k}）`, fix: '同一张图只能有一条记录：改用已有 id，或换一张图' });
      } else imageKeys.set(k, w.id);
    }
  }
  for (const p of loadShell(f('works.patch'), ch)) {
    if (isExample(p.id)) continue;
    patches.push({ ...p, chapter: ch, file: `data/_parts/${ch}/works.patch.json` });
  }
  for (const k of ['exercises', 'tasks', 'videos', 'glossary']) {
    for (const it of loadShell(f(k), ch)) {
      if (isExample(it.id)) continue;
      const file = `data/_parts/${ch}/${k}.json`;
      if (!it.id) { issues.error({ chapter: ch, file, msg: '条目缺 id' }); continue; }
      if (coll[k].has(it.id)) {
        issues.error({ chapter: ch, file, code: `${k}-dup`, msg: `${it.id} 有两条记录（${coll[k].get(it.id).file} 与本文件）`, fix: '同一 id 只保留一条；另一处改名或删除' });
        continue;
      }
      coll[k].set(it.id, { rec: it, chapter: ch, file });
    }
  }
}

function addNote(id, n, file, ch) {
  if (!notesBy.has(id)) notesBy.set(id, new Map());
  const m = notesBy.get(id);
  if (m.has(n.chapter)) {
    issues.error({ chapter: ch, file, code: 'note-dup', msg: `作品 ${id} 在 ${n.chapter} 章有两条 note（另一条在 ${m.get(n.chapter).file}）`, fix: '同一作品每章只写一条 note，合并两段文字与标注' });
    return;
  }
  m.set(n.chapter, { note: n, file });
}

// patch
for (const p of patches) {
  if (!works.has(p.id)) {
    const reg = registry.get(p.id);
    issues.error({ chapter: p.chapter, file: p.file, code: 'patch-orphan', msg: `patch 指向 ${p.id}，但没有任何章提供它的完整记录${reg ? `（登记表 owner=${reg.owner}）` : retired.has(p.id) ? `（这是已废弃 id，应改用 ${retired.get(p.id)}）` : '（登记表里也没有）'}`, fix: reg ? `等 ${reg.owner} 章交稿；或确认 id 拼写` : '改用登记表里的 id' });
    continue;
  }
  const extra = Object.keys(p).filter((k) => !['id', 'notes', 'chapter', 'file'].includes(k));
  if (extra.length) issues.error({ chapter: p.chapter, file: p.file, code: 'patch-core', msg: `patch ${p.id} 写了核心字段 ${extra.join(', ')}`, fix: 'patch 只写 { id, notes }' });
  const reg = registry.get(p.id);
  if (reg && !(reg.used_by || []).includes(p.chapter) && reg.owner !== p.chapter) {
    issues.warn({ chapter: p.chapter, file: p.file, code: 'patch-unlisted', msg: `${p.id} 的登记表 used_by 里没有 ${p.chapter}`, fix: '总控在登记表 used_by 里补上本章' });
  }
  for (const n of p.notes || []) {
    if (n.chapter !== p.chapter) issues.error({ chapter: p.chapter, file: p.file, code: 'patch-chapter', msg: `patch ${p.id} 的 note.chapter=${n.chapter}，但文件在 ${p.chapter}/`, fix: 'patch 只写本章那一条 note' });
    addNote(p.id, n, p.file, p.chapter);
  }
}

// ---------- 正文派生 ----------
const { chapters, stray } = loadChapters();
for (const s of stray) issues.error({ file: s, code: 'content-stray', msg: '正文文件不在目录表里（路径应为 content/<部分目录>/<slug>.md）' });
const prod = chapters.filter((c) => c.parsed.fm?.status !== 'draft');
const appear = new Map(); // workId -> Set("chapter|section")
const addAp = (id, chapter, section) => {
  if (!appear.has(id)) appear.set(id, new Set());
  appear.get(id).add(`${chapter}|${section}`);
};
const videoUse = new Map();
const termUse = new Map();
const exUsed = new Set();
const taskUsed = new Set();
const svgDir = path.join(ROOT, 'assets/svg');
const svgExists = (name) => fs.existsSync(path.join(svgDir, `${name}.svg`));
const svgPathOk = (p) => typeof p === 'string' && /^assets\/svg\/[a-z0-9]+(-[a-z0-9]+)*\.svg$/.test(p) && fs.existsSync(path.join(ROOT, p));
const workRef = (id, ctx) => {
  if (works.has(id)) return true;
  const reg = registry.get(id);
  const why = reg ? `（登记表 owner=${reg.owner}，该章尚未提供完整记录）` : retired.has(id) ? `（已废弃 id，应改用 ${retired.get(id)}）` : '（登记表里也没有）';
  issues.error({ ...ctx, code: 'ref-work', msg: `${ctx.what} 引用的作品 ${id} 不存在${why}`, fix: reg ? `等 ${reg.owner} 章交稿，或改用已有作品` : retired.has(id) ? `改用 ${retired.get(id)}` : '改用登记表里的 id，或在本章 works.json 补完整记录' });
  return false;
};

for (const c of prod) {
  const ch = c.chapter.id;
  const file = c.file;
  for (const s of c.parsed.sections) {
    for (const b of s.blocks) {
      if (b.type !== 'shortcode') continue;
      const ctx = { chapter: ch, file: `${file}:${b.line}`, what: b.raw };
      const [first] = b.args.pos;
      if (b.name === 'work' || b.name === 'fig') {
        if (!first) { issues.error({ ...ctx, msg: `${b.raw} 缺作品 id` }); continue; }
        if (workRef(first, ctx)) addAp(first, ch, s.kind);
        if (b.name === 'work' && works.has(first)) {
          const noteCh = b.args.kv.note || ch;
          const has = notesBy.get(first)?.has(noteCh);
          if (!has) issues.error({ ...ctx, code: 'work-note', msg: `${b.raw}：作品在 ${noteCh} 章没有 note${b.args.kv.note ? '' : '（未写 note=）'}`, fix: `在 data/_parts/${ch}/${works.get(first).chapter === ch ? 'works.json' : 'works.patch.json'} 给它写本章 note，或改用 {{fig}}，或写 note=<有 note 的章号>` });
        }
      } else if (b.name === 'gallery') {
        if (b.args.pos.length < 2 || b.args.pos.length > 4) issues.error({ ...ctx, msg: `{{gallery}} 需要 2–4 个作品 id（现 ${b.args.pos.length} 个）` });
        for (const id of b.args.pos) if (workRef(id, ctx)) addAp(id, ch, s.kind);
      } else if (b.name === 'svg') {
        if (!first || !svgExists(first)) issues.error({ ...ctx, code: 'ref-svg', msg: `${b.raw}：assets/svg/${first}.svg 不存在`, fix: '补画该 SVG，或改正名字（短代码里只写名字，不带路径和扩展名）' });
      } else if (b.name === 'ex') {
        exUsed.add(first);
        const e = coll.exercises.get(first);
        if (!e) issues.error({ ...ctx, code: 'ref-ex', msg: `${b.raw}：练习 ${first} 不存在`, fix: `在 data/_parts/${ch}/exercises.json 补这条练习，或改正 id` });
        else if (e.rec.chapter !== ch) issues.warn({ ...ctx, code: 'ex-chapter', msg: `练习 ${first} 的 chapter=${e.rec.chapter}，却出现在 ${ch} 章正文` });
      } else if (b.name === 'task') {
        taskUsed.add(first);
        if (!coll.tasks.has(first)) issues.error({ ...ctx, code: 'ref-task', msg: `${b.raw}：任务 ${first} 不存在` });
      } else if (b.name === 'video') {
        if (!coll.videos.has(first)) issues.error({ ...ctx, code: 'ref-video', msg: `${b.raw}：视频 ${first} 不存在`, fix: '在本章 videos.json 建记录，或改用已有视频 id' });
        else { if (!videoUse.has(first)) videoUse.set(first, new Set()); videoUse.get(first).add(ch); }
      }
    }
  }
  for (const il of c.parsed.inlines) {
    const ctx = { chapter: ch, file: `${file}:${il.line}`, what: `{{${il.name} ${il.id}}}` };
    if (il.name === 'term') {
      if (!coll.glossary.has(il.id)) issues.error({ ...ctx, code: 'ref-term', msg: `术语 ${il.id} 不存在`, fix: terms?.has(il.id) ? `由 owner 章 ${terms.get(il.id).owner} 写进其 glossary.json` : '在 owner 章 glossary.json 补词条并登记 _terms.json，或改用已有术语 id' });
      if (!termUse.has(il.id)) termUse.set(il.id, new Set());
      termUse.get(il.id).add(ch);
    } else if (il.name === 'worklink') {
      workRef(il.id, ctx);
      if (!il.text) issues.error({ ...ctx, msg: `{{worklink ${il.id}}} 必须写显示文字（|文字）` });
    } else if (il.name === 'ch') {
      if (!CHAPTER_BY_ID[il.id]) issues.error({ ...ctx, code: 'ref-ch', msg: `{{ch ${il.id}}} 不是目录表里的章号` });
    }
  }
  // cover
  const cover = c.parsed.fm?.cover;
  if (cover) workRef(cover, { chapter: ch, file, what: `frontmatter cover` });
}

// 练习与任务的作品引用
for (const { rec: e, chapter: ch, file } of coll.exercises.values()) {
  const ctx = { chapter: ch, file, what: `练习 ${e.id}` };
  const kind = { compare: 'compare', edit: 'edit', analysis: 'analysis', identify: 'identify' }[e.type];
  if (!kind) { issues.error({ ...ctx, msg: `练习 ${e.id} 的 type 非法：${e.type}` }); continue; }
  if (e.work && workRef(e.work, ctx)) addAp(e.work, e.chapter, kind);
  for (const o of e.options || []) {
    if (o.work && workRef(o.work, ctx)) addAp(o.work, e.chapter, kind);
    if (o.svg && !svgPathOk(o.svg)) issues.error({ ...ctx, code: 'ref-svg', msg: `练习 ${e.id} 选项 ${o.key} 的 svg「${o.svg}」不存在或路径写法不对`, fix: '写 assets/svg/<名>.svg，并确认文件存在' });
  }
  if (!exUsed.has(e.id) && prod.some((c) => c.chapter.id === e.chapter)) issues.warn({ ...ctx, code: 'ex-unused', msg: `练习 ${e.id} 没有在正文里用 {{ex}} 引用`, fix: '在正文对应段落加 {{ex ' + e.id + '}}，或删掉这条练习' });
}
for (const { rec: t, chapter: ch, file } of coll.tasks.values()) {
  const ctx = { chapter: ch, file, what: `任务 ${t.id}` };
  for (const x of t.examples || []) {
    if (x.work && workRef(x.work, ctx)) addAp(x.work, t.chapter, 'task');
    if (x.svg && !svgPathOk(x.svg)) issues.error({ ...ctx, code: 'ref-svg', msg: `任务 ${t.id} 示例 svg「${x.svg}」不存在或路径写法不对` });
  }
  if (!taskUsed.has(t.id) && prod.some((c) => c.chapter.id === t.chapter)) issues.warn({ ...ctx, code: 'task-unused', msg: `任务 ${t.id} 没有在正文里用 {{task}} 引用` });
}
for (const { rec: w, chapter: ch, file } of works.values()) {
  for (const a of w.alternatives || []) workRef(a, { chapter: ch, file, what: `${w.id}.alternatives` });
  if (w.diagram_svg && !svgPathOk(w.diagram_svg)) issues.error({ chapter: ch, file, code: 'ref-svg', msg: `${w.id}.diagram_svg「${w.diagram_svg}」不存在或路径写法不对` });
}

// ---------- 视频去重 ----------
const vkeys = new Map();
for (const { rec: v, chapter: ch, file } of coll.videos.values()) {
  const k = `${v.youtube_id}@${v.start}`;
  if (vkeys.has(k)) issues.error({ chapter: ch, file, code: 'video-dup', msg: `视频 ${v.id} 与 ${vkeys.get(k)} 是同一视频同一起点（${k}）`, fix: `删掉本章这条，正文改写 {{video ${vkeys.get(k)}}}` });
  else vkeys.set(k, v.id);
}

// ---------- 术语 ----------
const zhKeys = new Map();
for (const { rec: g, chapter: ch, file } of coll.glossary.values()) {
  if (zhKeys.has(g.zh)) issues.error({ chapter: ch, file, code: 'term-zh-dup', msg: `术语「${g.zh}」对应两个 id：${zhKeys.get(g.zh)} 与 ${g.id}`, fix: '保留一个 id，正文统一改用它' });
  else zhKeys.set(g.zh, g.id);
  if (terms) {
    const t = terms.get(g.id);
    if (!t) issues.error({ chapter: ch, file, code: 'term-unregistered', msg: `术语 ${g.id} 不在 _terms.json`, fix: '总控登记，或改用已登记的 id' });
    else if (t.owner !== ch) issues.error({ chapter: ch, file, code: 'term-owner', msg: `术语 ${g.id} 写在 ${ch}，但 _terms.json owner 是 ${t.owner}`, fix: `移到 data/_parts/${t.owner}/glossary.json` });
  }
  for (const r of g.related || []) if (!coll.glossary.has(r)) issues.warn({ chapter: ch, file, code: 'term-related', msg: `术语 ${g.id}.related 引用了不存在的 ${r}` });
}

// ---------- 输出 ----------
const sortById = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const outWorks = [...works.values()].map(({ rec, chapter }) => {
  const notes = [...(notesBy.get(rec.id)?.values() || [])].map((x) => x.note).sort((a, b) => byChapter(a.chapter, b.chapter));
  const aps = [...(appear.get(rec.id) || [])].map((s) => { const [chapter, section] = s.split('|'); return { chapter, section }; })
    .sort((a, b) => byChapter(a.chapter, b.chapter) || a.section.localeCompare(b.section));
  const els = [...(rec.elements || [])];
  for (const a of aps) if (a.section === 'lecture' && ELEMENT_BY_CHAPTER[a.chapter] && !els.includes(ELEMENT_BY_CHAPTER[a.chapter])) els.push(ELEMENT_BY_CHAPTER[a.chapter]);
  const out = {};
  for (const [k, v] of Object.entries(rec)) {
    if (k === 'appearances') continue;
    if (k === 'notes') { out.appearances = aps; out.notes = notes; continue; }
    out[k] = k === 'elements' ? els.slice(0, 8) : v;
  }
  if (!('notes' in out)) { out.appearances = aps; out.notes = notes; }
  if ('appearances' in rec) issues.warn({ chapter, file: `data/_parts/${chapter}/works.json`, code: 'derived-written', msg: `${rec.id} 在分片里写了派生字段 appearances（已忽略）` });
  return out;
}).sort(sortById);

const strip = (rec, k) => { const o = { ...rec }; delete o[k]; return o; };
const outVideos = [...coll.videos.values()].map(({ rec }) => ({ ...strip(rec, 'chapters'), chapters: [...(videoUse.get(rec.id) || [])].sort(byChapter) })).sort(sortById);
const outGloss = [...coll.glossary.values()].map(({ rec, chapter }) => {
  const owner = terms?.get(rec.id)?.owner || chapter;
  const used = [...(termUse.get(rec.id) || [])].filter((c) => c !== owner).sort(byChapter);
  return { ...strip(rec, 'chapters'), chapters: [owner, ...used] };
}).sort(sortById);
const outEx = [...coll.exercises.values()].map((x) => x.rec).sort(sortById);
const outTasks = [...coll.tasks.values()].map((x) => x.rec).sort(sortById);

fs.mkdirSync(CACHE_DIR, { recursive: true });
fs.writeFileSync(path.join(CACHE_DIR, 'merge-issues.json'), JSON.stringify(issues.list, null, 1));
issues.print({ lenient });

if (issues.errors.length && !lenient) {
  console.error('\n合并失败，未写出 data/*.json。开发期可用 `npm run data:merge -- --lenient` 先降为警告。');
  process.exit(1);
}
const write = (name, items) => fs.writeFileSync(path.join(ROOT, 'data', name), JSON.stringify({ version: 1, items }, null, 2) + '\n');
write('works.json', outWorks);
write('exercises.json', outEx);
write('tasks.json', outTasks);
write('videos.json', outVideos);
write('glossary.json', outGloss);
console.log(`\n已写出 data/*.json：作品 ${outWorks.length} · 练习 ${outEx.length} · 任务 ${outTasks.length} · 视频 ${outVideos.length} · 术语 ${outGloss.length}`);
