#!/usr/bin/env node
// npm run check —— 构建期校验（schema 第 9 节：失败 1–11、17–30；警告 13–16、31–36）。
// 先由 npm 脚本跑 data:merge；本脚本读合并结果 data/*.json、合并问题缓存、正文与 dist/（若已构建）。
// 输出：控制台 + docs/BUILD-REPORT.md（每章概况）+ docs/BUILD-ISSUES.md（按章分组的问题与建议修法）。
// 默认严格：有失败即退出码 1；--lenient 只报告不失败。
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, Issues, imageKey, loadChapters, isLenient, CACHE_DIR, byChapter, CHAPTERS } from './lib/common.mjs';
import { checkFrontmatter } from '../src/lib/chapter-core.mjs';
import { CHAPTER_BY_ID, FIELDS, ELEMENTS } from '../src/lib/toc.mjs';

const lenient = isLenient();
const I = new Issues('check');
const today = new Date();
const FIELD_KEYS = FIELDS.map((f) => f[0]);
const EL_KEYS = ELEMENTS.map((e) => e[0]);
const ID_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const len = (s) => [...String(s ?? '')].length;
const plainLen = (s) => len(String(s ?? '').replace(/\{\{(?:term|worklink|ch)\s+[^{}|]+?(?:\|([^{}]+))?\}\}/g, (_, t) => t || '').replace(/[*_`]/g, ''));

const load = (n) => { try { return readJson(path.join(ROOT, 'data', n)).items || []; } catch (e) { I.error({ file: `data/${n}`, msg: `读不到合并结果：${e.message}`, fix: '先跑 npm run data:merge' }); return []; } };
const works = load('works.json'); const exercises = load('exercises.json'); const tasks = load('tasks.json'); const videos = load('videos.json'); const glossary = load('glossary.json');
const W = new Map(works.map((w) => [w.id, w]));
const ownerFile = new Map();
// 记录每条数据来自哪个分片，便于问题定位
for (const d of fs.readdirSync(path.join(ROOT, 'data/_parts')).filter((x) => /^\d\.\d$/.test(x))) {
  for (const k of ['works', 'exercises', 'tasks', 'videos', 'glossary']) {
    const f = path.join(ROOT, 'data/_parts', d, `${k}.json`);
    if (!fs.existsSync(f)) continue;
    try { for (const it of readJson(f).items || []) ownerFile.set(`${k}:${it.id}`, { chapter: d, file: `data/_parts/${d}/${k}.json` }); } catch { /* 合并脚本已报 */ }
  }
}
const where = (kind, id, fallbackChapter) => ownerFile.get(`${kind}:${id}`) || { chapter: fallbackChapter || '全站', file: `data/${kind}.json` };

// ---------- 合并问题并入（第 17 条） ----------
let mergeIssues = [];
try { mergeIssues = JSON.parse(fs.readFileSync(path.join(CACHE_DIR, 'merge-issues.json'), 'utf8')); } catch { /* 无缓存 */ }
for (const m of mergeIssues) I.add(m.level, { ...m, msg: `[合并] ${m.msg}` });

// ---------- 1. schema ----------
const need = (obj, keys, ctx) => { for (const k of keys) if (!(k in obj)) I.error({ ...ctx, code: 'schema', msg: `${ctx.id} 缺字段 ${k}`, fix: `按 03-schema 补 ${k}（可空写 null，数组写 []）` }); };
const ctxW = (w) => ({ ...where('works', w.id), id: w.id });
const WORK_KEYS = ['id', 'group', 'part_label', 'title', 'creators', 'date', 'field', 'medium', 'dimensions', 'institution', 'location', 'accession', 'embed', 'image', 'alt', 'source_url', 'license', 'derivable', 'diagram_svg', 'alternatives', 'elements', 'summary', 'today_question', 'notes', 'verified', 'verified_by'];
const allIds = new Map();
const idCheck = (id, kind, ctx) => {
  if (!ID_RE.test(id)) I.error({ ...ctx, code: 'id-format', msg: `${kind} id「${id}」格式不合法`, fix: '只用小写字母、数字、连字符' });
  if (allIds.has(id)) I.error({ ...ctx, code: 'id-dup', msg: `id ${id} 同时出现在 ${allIds.get(id)} 与 ${kind}`, fix: '不同文件之间的 id 也不能重复' });
  allIds.set(id, kind);
};

const SVG_DIR = path.join(ROOT, 'assets/svg');
const svgOk = (p) => typeof p === 'string' && /^assets\/svg\/[a-z0-9]+(-[a-z0-9]+)*\.svg$/.test(p) && fs.existsSync(path.join(ROOT, p));

// ---------- 作品 ----------
// 「待复测」类别（D-69）：Commons 档位本轮未实测、已列入 docs/commons-urls-to-verify.txt 交串行进程复测的记录，
// 按 schema 2.1 不写 verified。它们单独计数，不算通过，也不阻塞构建；其余缺 verified 的记录仍是失败。
const PENDING_FILE = path.join(ROOT, 'docs/commons-urls-to-verify.txt');
const PENDING_URLS = new Set(fs.existsSync(PENDING_FILE) ? fs.readFileSync(PENDING_FILE, 'utf8').split('\n').map((x) => x.trim()).filter(Boolean) : []);
const pendingRecs = [];
const isPending = (w) => !w.verified && w.image && [w.image.thumb, w.image.display, w.image.large].every((u) => /^https:\/\/upload\.wikimedia\.org\//.test(u || ''))
  && [w.image.thumb, w.image.display, w.image.large].some((u) => PENDING_URLS.has(u));
const COMMONS_W = new Set([500, 960, 1280, 1920]);
for (const w of works) {
  const ctx = ctxW(w);
  idCheck(w.id, 'works', ctx);
  const pend = isPending(w);
  if (pend) pendingRecs.push({ id: w.id, chapter: ctx.chapter, urls: [w.image.thumb, w.image.display, w.image.large].filter((u) => PENDING_URLS.has(u)) });
  need(w, pend ? WORK_KEYS.filter((k) => k !== 'verified') : WORK_KEYS, ctx);
  if (!w.title?.zh || !w.title?.en) I.error({ ...ctx, code: 'schema', msg: `${w.id}.title 需要 zh 与 en` });
  if (!Array.isArray(w.creators) || !w.creators.length) I.error({ ...ctx, code: 'schema', msg: `${w.id}.creators 至少 1 项` });
  const d = w.date || {};
  if (!d.display || !Number.isInteger(d.start) || !Number.isInteger(d.end) || !['year', 'circa', 'range', 'decade', 'century', 'dynasty'].includes(d.precision) || !('source_url' in d)) I.error({ ...ctx, code: 'schema', msg: `${w.id}.date 不完整（display/start/end/precision/source_url）`, fix: '按 schema 2.1.1 写全' });
  if (w.field === 'architecture' && !d.source_url) I.error({ ...ctx, code: 'schema', msg: `${w.id} 是建筑，date.source_url 必填`, fix: '填官方 / UNESCO 等权威页' });
  if (!FIELD_KEYS.includes(w.field)) I.error({ ...ctx, code: 'schema', msg: `${w.id}.field 非法：${w.field}` });
  for (const e of w.elements || []) if (!EL_KEYS.includes(e)) I.error({ ...ctx, code: 'schema', msg: `${w.id}.elements 含非法值 ${e}` });
  if (pend) { /* 待复测：不写 verified，单独计数 */ } else if (!DATE_RE.test(w.verified || '')) I.error({ ...ctx, code: 'schema', msg: `${w.id}.verified 必须是 YYYY-MM-DD` });
  else if ((today - new Date(w.verified)) / 864e5 > 180) I.warn({ ...ctx, code: 'verified-old', msg: `${w.id} 核验日期早于 180 天（${w.verified}）`, fix: '重新核验' });
  if (len(w.summary) > 40) I.warn({ ...ctx, code: 'len', msg: `${w.id}.summary 超过 40 字（${len(w.summary)}）` });
  if (w.today_question && len(w.today_question) > 40) I.warn({ ...ctx, code: 'len', msg: `${w.id}.today_question 超过 40 字` });
  if (w.today_question && w.embed !== 'image') I.error({ ...ctx, code: 'today', msg: `${w.id} 不是嵌入图却写了 today_question` });
  // 3
  const L = w.license || {};
  if (w.embed === 'image') {
    if (!w.image || !w.alt) I.error({ ...ctx, code: 'embed', msg: `${w.id}：embed=image 但 image 或 alt 为空` });
    if (L.code === 'copyrighted') I.error({ ...ctx, code: 'embed', msg: `${w.id}：版权作品不得 embed=image`, fix: '改 link_only，image 置 null' });
  } else if (w.embed === 'link_only') {
    if (w.image !== null) I.error({ ...ctx, code: 'embed', msg: `${w.id}：link_only 的 image 必须为 null` });
    if (!w.source_url) I.error({ ...ctx, code: 'embed', msg: `${w.id}：link_only 必须有 source_url` });
    if (/wikipedia\.org/.test(w.source_url || '')) I.warn({ ...ctx, code: 'wiki', msg: `${w.id}：link_only 的权威链接是维基百科（警告 33）`, fix: '换官方或收藏机构页面' });
  } else I.error({ ...ctx, code: 'schema', msg: `${w.id}.embed 非法：${w.embed}` });
  if (L.code === 'copyrighted' && (w.embed !== 'link_only' || w.derivable)) I.error({ ...ctx, code: 'license', msg: `${w.id}：copyrighted 必须 link_only 且 derivable=false` });
  if (!['PD', 'CC0', 'CC-BY', 'CC-BY-SA', 'free-embed', 'copyrighted'].includes(L.code)) I.error({ ...ctx, code: 'license', msg: `${w.id}.license.code 非法：${L.code}` });
  // 4 / 24
  if (L.code === 'CC-BY' || L.code === 'CC-BY-SA') {
    if (!L.attribution || !L.version || !L.url) I.error({ ...ctx, code: 'license-by', msg: `${w.id}：CC BY / BY-SA 必须有 version、url、attribution`, fix: '照抄来源页要求的署名' });
    if (/iiifod\.npm\.gov\.tw/.test(w.image?.display || '') && !(L.attribution || '').includes('CC BY 4.0 @ www.npm.gov.tw')) I.error({ ...ctx, code: 'license-npm', msg: `${w.id}：台北故宫署名必须含「CC BY 4.0 @ www.npm.gov.tw」` });
  }
  if (['PD', 'CC0', 'CC-BY', 'CC-BY-SA'].includes(L.code) && w.derivable !== true) I.warn({ ...ctx, code: 'derivable', msg: `${w.id}：许可 ${L.code} 通常 derivable=true` });
  // 19 / 20 图片
  const im = w.image;
  if (im) {
    for (const k of ['thumb', 'display', 'large', 'display_w', 'large_w', 'aspect', 'region', 'seek', 'iiif', 'photo_credit']) if (!(k in im)) I.error({ ...ctx, code: 'schema', msg: `${w.id}.image 缺 ${k}` });
    const tiers = { thumb: im.thumb, display: im.display, large: im.large };
    const keys = new Set();
    for (const [t, u] of Object.entries(tiers)) {
      if (!u) { I.error({ ...ctx, code: 'img-url', msg: `${w.id}.image.${t} 为空` }); continue; }
      if (!u.startsWith('https://')) I.error({ ...ctx, code: 'img-url', msg: `${w.id}.image.${t} 不是 HTTPS` });
      if (/artic\.edu|loc\.gov/.test(u)) I.error({ ...ctx, code: 'img-url', msg: `${w.id}.image.${t} 是 AIC / LoC 直链`, fix: '改用 Commons 镜像' });
      if (/Special:FilePath|utm_|thumb\.wikimedia\.org/.test(u)) I.error({ ...ctx, code: 'img-url', msg: `${w.id}.image.${t} 含 Special:FilePath / utm_ / thumb.wikimedia.org` });
      if (/wikimedia/.test(u) && !u.startsWith('https://upload.wikimedia.org/')) I.error({ ...ctx, code: 'img-url', msg: `${w.id}.image.${t} Commons 图必须用 upload.wikimedia.org` });
      if (u.startsWith('https://upload.wikimedia.org/') && u.includes('/thumb/')) {
        const m = /^(\d+)px-/.exec(u.split("/").pop());
        if (!m || !COMMONS_W.has(Number(m[1]))) I.error({ ...ctx, code: 'img-width', msg: `${w.id}.image.${t} Commons 宽度前缀不在标准集合 {500,960,1280,1920}` });
      }
      keys.add(imageKey(u, im));
    }
    if (keys.size > 1) I.error({ ...ctx, code: 'img-same', msg: `${w.id} 三档不是同一张图 / 同一 region / 同一 seek：${[...keys].join(' | ')}`, fix: '三档只换分辨率参数' });
    const d0 = im.display || '';
    const tierRule = (re, t, u) => { if (u && !re.test(u)) I.error({ ...ctx, code: 'img-tier', msg: `${w.id}.image.${t} 不符合该图源的档位写法（schema 2.2.1）` }); };
    if (/images\.metmuseum\.org/.test(d0)) { tierRule(/\/web-large\//, 'thumb', im.thumb); tierRule(/\/web-large\//, 'display', im.display); tierRule(/\/original\//, 'large', im.large); }
    else if (/clevelandart\.org/.test(d0)) { tierRule(/_web\.jpg$/, 'thumb', im.thumb); tierRule(/_web\.jpg$/, 'display', im.display); tierRule(/_print\.jpg$/, 'large', im.large); }
    else if (/images\.unsplash\.com/.test(d0)) { tierRule(/[?&]w=500\b/, 'thumb', im.thumb); tierRule(/[?&]w=1280\b/, 'display', im.display); tierRule(/[?&]w=2400\b/, 'large', im.large); }
    else if (/ids\.si\.edu/.test(d0)) { tierRule(/max=500\b/, 'thumb', im.thumb); tierRule(/max=1280\b/, 'display', im.display); tierRule(/max=2560\b/, 'large', im.large); }
    else if (/\/default\.jpg$/.test(d0)) {
      const sz = (u) => Number(/\/(\d+),\/0\/default\.jpg$/.exec(u || '')?.[1] || 0);
      if (!/\/\d+,\/0\/default\.jpg$/.test(im.thumb) || sz(im.thumb) > 500) I.error({ ...ctx, code: 'img-tier', msg: `${w.id}.image.thumb IIIF 应为 …/500,/0/default.jpg（宽度写法 W,）` });
      if (sz(im.display) > 1280 || !sz(im.display)) I.error({ ...ctx, code: 'img-tier', msg: `${w.id}.image.display IIIF 应为 …/1280,/0/default.jpg（不足时取实际宽）` });
      const maxL = /npm\.gov\.tw/.test(d0) ? 2400 : 2560;
      if (sz(im.large) > maxL || !sz(im.large)) I.error({ ...ctx, code: 'img-tier', msg: `${w.id}.image.large IIIF 应为 …/${maxL},/0/default.jpg` });
      if (im.display_w !== sz(im.display) && sz(im.display) && im.display_w < sz(im.display)) I.warn({ ...ctx, code: 'img-w', msg: `${w.id}.display_w=${im.display_w} 小于请求宽 ${sz(im.display)}，请核对实际像素宽` });
    }
    if (!(im.aspect >= 0.3 && im.aspect <= 6)) I.error({ ...ctx, code: 'aspect', msg: `${w.id}.image.aspect=${im.aspect} 超出 [0.3, 6]`, fix: '用 IIIF 区域截段另建记录' });
    if (!(im.display_w >= 500)) I.error({ ...ctx, code: 'display-w', msg: `${w.id}.image.display_w=${im.display_w} < 500` });
  }
  // 6 / 21 标注
  for (const n of w.notes || []) {
    const anns = n.annotations || [];
    if (w.embed === 'link_only' && !w.diagram_svg && anns.length) I.error({ ...ctx, code: 'ann', msg: `${w.id}：link_only 且无 diagram_svg，${n.chapter} 的 annotations 必须为空` });
    const seen = new Set();
    for (const a of anns) {
      const actx = { ...ctx, chapter: n.chapter === ctx.chapter ? ctx.chapter : n.chapter };
      if (seen.has(a.id)) I.error({ ...actx, code: 'ann', msg: `${w.id} ${n.chapter} 标注 id ${a.id} 重复` });
      seen.add(a.id);
      if (!a.label) I.error({ ...actx, code: 'ann', msg: `${w.id} ${n.chapter} ${a.id} 缺 label` });
      else if (len(a.label) > 40) I.error({ ...actx, code: 'ann-label', msg: `${w.id} ${n.chapter} ${a.id} 的 label 超过 40 字（${len(a.label)}）`, fix: '压到一句 40 字以内' });
      const inUnit = (v) => typeof v === 'number' && v >= 0 && v <= 1;
      const pts = (p) => Array.isArray(p) && p.every((x) => Array.isArray(x) && x.length === 2 && inUnit(x[0]) && inUnit(x[1]));
      if (a.type === 'gaze' || a.type === 'structure') { if (!pts(a.points) || a.points.length < 2) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（${a.type}）points 至少 2 点且坐标在 [0,1]` }); if (a.type === 'structure' && typeof a.closed !== 'boolean') I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id} structure 缺 closed` }); }
      else if (a.type === 'light') { if (!pts(a.points) || a.points.length !== 2) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（light）必须恰 2 点且在 [0,1]` }); }
      else if (a.type === 'region') {
        const b = a.box;
        if (!['ellipse', 'rect'].includes(a.shape) || !Array.isArray(b) || b.length !== 4 || !b.every(inUnit)) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（region）shape / box 不合法` });
        else if (b[0] + b[2] > 1.0005 || b[1] + b[3] > 1.0005) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（region）box 越界：x+w=${(b[0] + b[2]).toFixed(3)}，y+h=${(b[1] + b[3]).toFixed(3)}`, fix: '把框收进 0–1' });
      } else if (a.type === 'swatch') {
        if (!Array.isArray(a.point) || a.point.length !== 2 || !a.point.every(inUnit)) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（swatch）point 不合法` });
        if (!/^#[0-9A-Fa-f]{6}$/.test(a.hex || '')) I.error({ ...actx, code: 'ann-geo', msg: `${w.id} ${n.chapter} ${a.id}（swatch）hex 不合法：${a.hex}` });
      } else I.error({ ...actx, code: 'ann', msg: `${w.id} ${n.chapter} ${a.id} type 非法：${a.type}` });
    }
  }
  if (w.diagram_svg && !svgOk(w.diagram_svg)) I.error({ ...ctx, code: 'svg', msg: `${w.id}.diagram_svg 不存在或写法不对：${w.diagram_svg}` });
}
if (works.some((w) => w.id.startsWith('EXAMPLE-'))) I.warn({ code: 'example', msg: '仍有 EXAMPLE- 条目（警告 16）' });

// ---------- 练习 ----------
const derivOk = (w) => w && ['PD', 'CC0'].includes(w.license?.code) && w.derivable === true && w.embed === 'image';
for (const e of exercises) {
  const ctx = { ...where('exercises', e.id, e.chapter), id: e.id };
  idCheck(e.id, 'exercises', ctx);
  need(e, ['id', 'type', 'chapter', 'order', 'title', 'question', 'explanation', 'elements'], ctx);
  if (!CHAPTER_BY_ID[e.chapter]) I.error({ ...ctx, msg: `${e.id}.chapter 非法：${e.chapter}` });
  if (len(e.title) > 20) I.warn({ ...ctx, code: 'len', msg: `${e.id}.title 超过 20 字` });
  if (e.type === 'compare') {
    need(e, ['options', 'reason_required', 'reason_placeholder', 'preferred'], ctx);
    const opts = e.options || [];
    if (opts.length < 2 || opts.length > 4) I.error({ ...ctx, code: 'cmp', msg: `${e.id} 选项数 ${opts.length}（2–4）` });
    for (const o of opts) {
      if (!!o.work === !!o.svg) I.error({ ...ctx, code: 'cmp', msg: `${e.id} 选项 ${o.key}：work 与 svg 必须恰一个非空` });
      if (o.svg && o.view) I.error({ ...ctx, code: 'cmp', msg: `${e.id} 选项 ${o.key}：svg 选项的 view 必须为 null` });
      if (o.svg && !svgOk(o.svg)) I.error({ ...ctx, code: 'svg', msg: `${e.id} 选项 ${o.key} svg 不存在：${o.svg}` });
      if (o.view) {
        const w = W.get(o.work);
        if (w && !derivOk(w)) I.error({ ...ctx, code: 'derive', msg: `${e.id} 选项 ${o.key} 带 view，作品 ${o.work} 许可须 PD/CC0、derivable、embed=image（现 ${w.license?.code}）` });
        const c = o.view.crop;
        if (c && w?.image) {
          const tw = c[2] < 0.5 ? w.image.large_w : w.image.display_w;
          if (tw * c[2] < 600) I.error({ ...ctx, code: 'res', msg: `${e.id} 选项 ${o.key} 裁切后像素宽 ${Math.round(tw * c[2])} < 600` });
          if (c[2] < 0.5 && /metmuseum/.test(w.image.display)) I.error({ ...ctx, code: 'met-crop', msg: `${e.id} 选项 ${o.key}：Met 图不得用于 crop 宽 < 0.5`, fix: '换同一图的 Commons 镜像' });
          if (c[0] + c[2] > 1.0005 || c[1] + c[3] > 1.0005) I.error({ ...ctx, code: 'res', msg: `${e.id} 选项 ${o.key} crop 越界` });
        }
      }
    }
    const sameNoView = opts.length === 2 && opts[0].work && opts[0].work === opts[1].work && !opts[0].view && !opts[1].view;
    if (sameNoView) I.error({ ...ctx, code: 'cmp', msg: `${e.id} 两个选项是同一作品且都无 view` });
    if (e.reason_required !== true) I.error({ ...ctx, code: 'cmp', msg: `${e.id}.reason_required 必须为 true` });
    if (e.preferred && !opts.some((o) => o.key === e.preferred)) I.error({ ...ctx, code: 'cmp', msg: `${e.id}.preferred 指向不存在的选项 ${e.preferred}` });
  } else if (e.type === 'edit') {
    const w = W.get(e.work);
    if (w && !derivOk(w)) I.error({ ...ctx, code: 'derive', msg: `${e.id}：改一处作品 ${e.work} 许可须 PD/CC0、derivable=true、embed=image（现 ${w.license?.code}）`, fix: '换 PD/CC0 作品' });
    const ps = e.params || [];
    if (ps.length < 1 || ps.length > 2) I.error({ ...ctx, code: 'edit', msg: `${e.id} params 需 1–2 个` });
    for (const p of ps) {
      if (!['crop', 'brightness', 'contrast', 'saturation', 'temperature'].includes(p.param)) I.error({ ...ctx, code: 'edit', msg: `${e.id} param 非法：${p.param}` });
      if (p.control === 'slider' && ![p.min, p.max, p.step].every((x) => typeof x === 'number')) I.error({ ...ctx, code: 'edit', msg: `${e.id} slider 缺 min/max/step` });
      if (p.control === 'toggle' && !(Array.isArray(p.values) && p.values.length === 2)) I.error({ ...ctx, code: 'edit', msg: `${e.id} toggle 的 values 必须恰 2 个` });
      if (p.control === 'frame') {
        const f = p.frame || {};
        if (!(f.size >= 0.15 && f.size <= 1)) I.error({ ...ctx, code: 'frame', msg: `${e.id} frame.size=${f.size} 不在 [0.15, 1]` });
        if (w?.image) {
          const tw = f.size < 0.5 ? w.image.large_w : w.image.display_w;
          if (tw * f.size < 600) I.error({ ...ctx, code: 'res', msg: `${e.id} 取景框像素宽 ${Math.round(tw * f.size)} < 600` });
          if (f.size < 0.5 && /metmuseum/.test(w.image.display)) I.error({ ...ctx, code: 'met-crop', msg: `${e.id}：Met 图不得用于 frame.size < 0.5`, fix: '换 Commons 镜像' });
          const fh = (f.size * w.image.aspect) / f.aspect;
          if (fh > 1.001) I.warn({ ...ctx, code: 'frame-fit', msg: `${e.id} 取景框高度超出原图（size × 图宽高比 / 框宽高比 = ${fh.toFixed(2)} > 1），页面会自动缩小取景框`, fix: '调小 frame.size 或改 frame.aspect' });
        }
        if (!Array.isArray(p.initial) || !Array.isArray(p.target)) I.error({ ...ctx, code: 'edit', msg: `${e.id} frame 的 initial/target 必须是 [x,y]` });
      } else if (p.control === 'slider' && (p.target < p.min || p.target > p.max || p.initial < p.min || p.initial > p.max)) I.error({ ...ctx, code: 'edit', msg: `${e.id} ${p.param} 的 initial/target 超出 min–max` });
    }
  } else if (e.type === 'analysis') {
    need(e, ['work', 'min_sentences', 'max_sentences', 'reference', 'checklist'], ctx);
    if ((e.checklist || []).length < 3 || (e.checklist || []).length > 6) I.error({ ...ctx, code: 'ana', msg: `${e.id} 自评清单需 3–6 项` });
    if (/^ana-2-\d$/.test(e.id)) {
      const w = W.get(e.work);
      const aps = w?.appearances || [];
      if (w && !(aps.length === 1 && aps[0].section === 'analysis')) I.error({ ...ctx, code: 'ana-unique', msg: `${e.id} 的作品 ${e.work} 在全站还出现在：${aps.filter((a) => a.section !== 'analysis' || a.chapter !== e.chapter).map((a) => `${a.chapter}/${a.section}`).join('、')}（失败 23）`, fix: '陌生作品分析的作品全站只能出现一次：换作品或删掉别处引用' });
    }
  } else if (e.type === 'identify') {
    need(e, ['work', 'options', 'multi', 'answer', 'reason_required'], ctx);
    const opts = e.options || [];
    if (opts.length < 2 || opts.length > 6) I.error({ ...ctx, code: 'id', msg: `${e.id} 选项需 2–6 个` });
    for (const o of opts) {
      if (!o.label && !o.work && !o.svg) I.error({ ...ctx, code: 'id', msg: `${e.id} 选项 ${o.key}：label/work/svg 至少一个非空` });
      if (o.svg && !svgOk(o.svg)) I.error({ ...ctx, code: 'svg', msg: `${e.id} 选项 ${o.key} svg 不存在：${o.svg}` });
    }
    if (!(e.answer || []).length || (e.answer || []).some((k) => !opts.some((o) => o.key === k))) I.error({ ...ctx, code: 'id', msg: `${e.id}.answer 指向不存在的选项` });
    const part = Number(e.chapter.split('.')[0]);
    if ((part === 3 || part === 4) && plainLen(e.explanation) < 40) I.warn({ ...ctx, code: 'id-expl', msg: `${e.id} 解析不足 40 字（警告 35）` });
  } else I.error({ ...ctx, msg: `${e.id}.type 非法：${e.type}` });
  // 31 题干泄题
  if (e.type === 'compare' || e.type === 'identify') {
    const ws = [e.work, ...(e.options || []).map((o) => o.work)].filter(Boolean).map((id) => W.get(id)).filter(Boolean);
    const text = [e.question, ...(e.options || []).map((o) => o.label || '')].join(' ');
    for (const w of ws) {
      const names = [w.title?.zh, ...(w.creators || []).map((c) => c.zh)].filter((n) => n && n !== '佚名' && len(n) >= 2);
      const hit = names.find((n) => text.includes(n));
      if (hit) I.warn({ ...ctx, code: 'leak', msg: `${e.id} 题干或选项标签里出现了「${hit}」（警告 31）`, fix: '题干不写作者名、作品名' });
    }
  }
}

// ---------- 任务 ----------
for (const t of tasks) {
  const ctx = { ...where('tasks', t.id, t.chapter), id: t.id };
  idCheck(t.id, 'tasks', ctx);
  need(t, ['id', 'chapter', 'order', 'title', 'purpose', 'requirements', 'examples', 'checklist', 'reflection', 'elements'], ctx);
  if (len(t.title) > 12) I.warn({ ...ctx, code: 'len', msg: `${t.id}.title 超过 12 字` });
  if ((t.checklist || []).length < 3 || (t.checklist || []).length > 5) I.error({ ...ctx, code: 'task', msg: `${t.id} 自评清单需 3–5 项（现 ${(t.checklist || []).length}）` });
  if ((t.reflection || []).length < 1 || (t.reflection || []).length > 2) I.error({ ...ctx, code: 'task', msg: `${t.id} 反思问题需 1–2 个` });
  if ((t.examples || []).length < 1 || (t.examples || []).length > 3) I.error({ ...ctx, code: 'task', msg: `${t.id} 示例参考需 1–3 项` });
  const r = t.requirements || {};
  if (!r.what || !r.count || !Array.isArray(r.constraints) || !Number.isInteger(r.minutes) || !['indoor', 'outdoor', 'any'].includes(r.setting)) I.error({ ...ctx, code: 'task', msg: `${t.id}.requirements 不完整` });
}

// ---------- 视频 ----------
for (const v of videos) {
  const ctx = { ...where('videos', v.id), id: v.id };
  idCheck(v.id, 'videos', ctx);
  need(v, ['id', 'title', 'channel', 'channel_url', 'kind', 'youtube_id', 'url', 'start', 'end', 'duration', 'language', 'zh_subtitles', 'bilibili', 'bilibili_note', 'note', 'verified'], ctx);
  if (!/^[A-Za-z0-9_-]{11}$/.test(v.youtube_id || '')) I.error({ ...ctx, code: 'video', msg: `${v.id}.youtube_id 不是 11 位` });
  if (!Number.isInteger(v.start)) I.error({ ...ctx, code: 'video', msg: `${v.id}.start 必须是整数` });
  if (v.duration > 1200 && (v.end == null || v.end - v.start > 900)) I.error({ ...ctx, code: 'video-long', msg: `${v.id} 时长 ${v.duration}s > 20 分钟，必须有 end 且片段 ≤ 15 分钟`, fix: '定起止，或只放延伸链接' });
  if (v.bilibili === null && v.bilibili_note !== '暂无官方版本') I.error({ ...ctx, code: 'video', msg: `${v.id}：bilibili 为 null 时 bilibili_note 必须是「暂无官方版本」` });
  if (!['video_essay', 'museum', 'trailer', 'lecture'].includes(v.kind)) I.error({ ...ctx, code: 'video', msg: `${v.id}.kind 非法` });
}

// ---------- 术语 ----------
const TERM_USED = new Set(loadChapters().all.flatMap((c) => c.parsed.inlines.filter((x) => x.name === 'term').map((x) => x.id)));
for (const g of glossary) {
  const ctx = { ...where('glossary', g.id), id: g.id };
  idCheck(g.id, 'glossary', ctx);
  need(g, ['id', 'zh', 'en', 'aliases', 'short', 'related'], ctx);
  if (len(g.short) > 50) I.warn({ ...ctx, code: 'len', msg: `${g.id}.short 超过 50 字` });
  // 警告 34 按正文实际引用判定（含 owner 章自己）；glossary.chapters[0] 恒为 owner，不能用长度判断（D-66）
  if (!TERM_USED.has(g.id)) I.warn({ ...ctx, code: 'term-unused', msg: `术语 ${g.id}（${g.zh}）在正文里一次都没被 {{term}} 引用（警告 34）` });
}

// ---------- 18 禁用字样 ----------
const BAD = /待核|待补|待确认|TODO/;
const walk = (dir, out = []) => { if (!fs.existsSync(dir)) return out; for (const f of fs.readdirSync(dir)) { const p = path.join(dir, f); if (fs.statSync(p).isDirectory()) walk(p, out); else out.push(p); } return out; };
for (const f of [...walk(path.join(ROOT, 'data')).filter((p) => p.endsWith('.json')), ...walk(path.join(ROOT, 'content'))]) {
  const rel = path.relative(ROOT, f);
  if (rel.endsWith('_todo.md')) continue;
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  lines.forEach((l, i) => { const m = BAD.exec(l); if (m) { const ch = /_parts\/(\d\.\d)\//.exec(rel)?.[1] || CHAPTERS.find((c) => rel === `content/${c.dir}/${c.slug}.md`)?.id || '全站'; I.error({ chapter: ch, file: `${rel}:${i + 1}`, code: 'todo-word', msg: `出现禁用字样「${m[0]}」（失败 18）`, fix: '待核事项只写进本章 _todo.md' }); } });
}

// ---------- 26 自绘 SVG ----------
for (const f of fs.existsSync(SVG_DIR) ? fs.readdirSync(SVG_DIR) : []) {
  if (!f.endsWith('.svg')) continue;
  const name = f.slice(0, -4);
  const rel = `assets/svg/${f}`;
  const m = /^c(\d)(\d)-/.exec(name);
  const ch = m ? `${m[1]}.${m[2]}` : '全站';
  const src = fs.readFileSync(path.join(SVG_DIR, f), 'utf8');
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) I.error({ chapter: ch, file: rel, code: 'svg-name', msg: '文件名不合法' });
  if (!/<svg[^>]*\sviewBox=/.test(src)) I.error({ chapter: ch, file: rel, code: 'svg-rule', msg: '缺 viewBox（失败 26）' });
  if (!/<title>[^<]+<\/title>/.test(src)) I.error({ chapter: ch, file: rel, code: 'svg-rule', msg: '缺 <title>（失败 26）' });
  if (/<script|<image|<foreignObject/i.test(src)) I.error({ chapter: ch, file: rel, code: 'svg-rule', msg: '含 <script> / <image> / <foreignObject>（失败 26）' });
  if (/(?:href|src)\s*=\s*"(?:https?:)?\/\//i.test(src) || /url\(\s*['"]?https?:/i.test(src) || /@import/i.test(src)) I.error({ chapter: ch, file: rel, code: 'svg-rule', msg: '含外部引用（失败 26）' });
}

// ---------- 正文 ----------
const { all: chapters, stray } = loadChapters();
for (const s of stray) I.error({ file: s, code: 'content-stray', msg: '正文文件不在目录表里' });
const avail = new Map(chapters.map((c) => [c.chapter.id, c]));
const report = [];
for (const c of chapters) {
  const ch = c.chapter.id;
  const st = c.parsed;
  const part = c.chapter.part;
  const sev = (o) => (part === 2 ? I.error(o) : I.warn(o));
  for (const e of st.errors) I.error({ chapter: ch, file: `${c.file}${e.line ? ':' + e.line : ''}`, code: e.code, msg: `${e.msg}${e.code?.startsWith('h2') ? '（失败 8）' : ''}`, fix: e.code === 'block-blank' ? '块级短代码独占一行，前后各空一行' : e.code === 'md-image' ? '图片改用 {{fig}} / {{work}}' : '' });
  for (const e of st.warnings) I.warn({ chapter: ch, file: `${c.file}${e.line ? ':' + e.line : ''}`, code: e.code, msg: e.msg });
  for (const m of checkFrontmatter(st.fm, st.fmRaw, { slug: c.chapter.slug, dir: c.chapter.dir, part })) I.error({ chapter: ch, file: c.file, code: 'fm', msg: `${m}（失败 25）` });
  const cover = W.get(st.fm?.cover);
  if (st.fm?.cover && cover && cover.embed !== 'image') I.error({ chapter: ch, file: c.file, code: 'cover', msg: `cover ${st.fm.cover} 不是 embed=image（失败 25）` });
  // 21 show=
  const blocks = st.sections.flatMap((s) => s.blocks.map((b) => ({ ...b, sec: s })));
  for (const b of blocks.filter((b) => b.type === 'shortcode' && b.name === 'work' && b.args.kv.show)) {
    const w = W.get(b.args.pos[0]);
    const note = w?.notes?.find((n) => n.chapter === (b.args.kv.note || ch));
    const ids = new Set((note?.annotations || []).map((a) => a.id));
    for (const id of b.args.kv.show.split(',')) if (!ids.has(id.trim())) I.error({ chapter: ch, file: `${c.file}:${b.line}`, code: 'show', msg: `${b.raw}：标注 ${id} 不存在（失败 21）` });
  }
  // 36 ch → draft / 未上线
  for (const il of st.inlines.filter((x) => x.name === 'ch')) {
    const tgt = avail.get(il.id);
    if (!tgt) I.warn({ chapter: ch, file: `${c.file}:${il.line}`, code: 'ch-pending', msg: `{{ch ${il.id}}} 指向的章还没有正文，暂渲染为纯文字` });
    else if (tgt.parsed.fm?.status === 'draft') I.warn({ chapter: ch, file: `${c.file}:${il.line}`, code: 'ch-draft', msg: `{{ch ${il.id}}} 指向 draft 章（警告 36）` });
  }
  // 统计
  const lecSec = st.sections.find((s) => s.kind === 'lecture' || s.kind === 'representative');
  const lecIds = [...new Set((lecSec?.blocks || []).filter((b) => b.type === 'shortcode' && b.name === 'work').map((b) => b.args.pos[0]))];
  const lecW = lecIds.map((id) => W.get(id)).filter(Boolean);
  const fieldsN = new Set(lecW.map((w) => w.field)).size;
  const imgRate = lecW.length ? lecW.filter((w) => w.embed === 'image').length / lecW.length : 0;
  const exs = exercises.filter((e) => e.chapter === ch);
  const cnt = (t) => exs.filter((e) => e.type === t).length;
  const tk = tasks.filter((t) => t.chapter === ch).length;
  const vids = new Set(blocks.filter((b) => b.type === 'shortcode' && b.name === 'video').map((b) => b.args.pos[0])).size;
  const bridges = (st.sections.find((s) => s.anchor === 'concepts')?.blocks || []).filter((b) => b.type === 'bridge').length;
  // 字数口径 D-62：正文（删块级短代码行，行内短代码按显示文字，{{term}} 按 zh）+ 本章精讲 notes，只数汉字
  const G = new Map(glossary.map((g) => [g.id, g.zh]));
  const han = (t) => (String(t).match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const body = c.raw.replace(/^---\n[\s\S]*?\n---\n?/, '').split('\n').filter((l) => !/^\s*\{\{(work|fig|gallery|svg|ex|task|video)\s[^{}]*\}\}\s*$/.test(l)).join('\n')
    .replace(/\{\{(term|worklink|ch)\s+([^{}|]+?)(?:\|([^{}]+))?\}\}/g, (_, n, id, t) => t || (n === 'term' ? G.get(id.trim()) || '' : ''));
  const noteHan = part === 2 ? lecW.reduce((a, w) => a + han(w.notes.find((x) => x.chapter === ch)?.text || ''), 0) : 0;
  st.words = han(body) + noteHan;
  const hasCn = works.some((w) => w.field === 'chinese_art' && (w.appearances || []).some((a) => a.chapter === ch));
  const fixed = { see: 3, lang: 8, style: 5 }[st.fm?.template];
  const secOk = !st.errors.some((e) => e.code?.startsWith('h2'));
  if (part === 1) {
    const small = exs.filter((e) => e.type !== 'edit').length;
    if (small < 1 || small > 2 || cnt('edit') > 0) I.warn({ chapter: ch, file: c.file, code: 'count', msg: `第一部分小练习 ${small} 个${cnt('edit') ? `，另有改一处 ${cnt('edit')} 个` : ''}（应合计 1–2 个、不含改一处，schema 3.6）` });
  }
  if (part === 2) {
    if (lecW.length < 10 || lecW.length > 20) sev({ chapter: ch, file: c.file, code: 'count', msg: `跨领域精讲 ${lecW.length} 件（应 10–20，失败 9）` });
    if (fieldsN < 4) sev({ chapter: ch, file: c.file, code: 'count', msg: `精讲只覆盖 ${fieldsN} 个领域（应 ≥ 4，失败 9）` });
    if (imgRate < 0.7) sev({ chapter: ch, file: c.file, code: 'count', msg: `精讲嵌入真图 ${Math.round(imgRate * 100)}%（应 ≥ 70%，失败 9）` });
    for (const w of lecW) {
      const n = w.notes.find((x) => x.chapter === ch);
      const k = n?.annotations?.length || 0;
      const L = plainLen(n?.text);
      const wf = where('works', w.id, ch);
      const f = wf.chapter === ch ? wf.file : `data/_parts/${ch}/works.patch.json`;
      if (k < 2 || k > 5) sev({ chapter: ch, file: f, code: 'lec-ann', msg: `精讲 ${w.id} 本章标注 ${k} 条（应 2–5，失败 9）`, fix: w.embed === 'link_only' && !w.diagram_svg ? '这件 link_only 没有 diagram_svg，标注无处可画：补示意图或换嵌图作品' : '补到 2–5 条' });
      if (L < 150 || L > 300) sev({ chapter: ch, file: f, code: 'lec-len', msg: `精讲 ${w.id} 本章正文 ${L} 字（应 150–300，失败 9）` });
    }
    if (cnt('compare') < 6 || cnt('compare') > 10) sev({ chapter: ch, file: c.file, code: 'count', msg: `对比练习 ${cnt('compare')} 组（应 6–10，失败 10）` });
    if (cnt('edit') < 2 || cnt('edit') > 3) sev({ chapter: ch, file: c.file, code: 'count', msg: `改一处 ${cnt('edit')} 个（应 2–3，失败 10）` });
    if (cnt('analysis') !== 1) sev({ chapter: ch, file: c.file, code: 'count', msg: `陌生作品分析 ${cnt('analysis')} 个（应恰 1，失败 10）` });
    if (tk < 2 || tk > 3) sev({ chapter: ch, file: c.file, code: 'count', msg: `拍摄任务 ${tk} 个（应 2–3，失败 10）` });
    if (vids < 1 || vids > 3) sev({ chapter: ch, file: c.file, code: 'count', msg: `视频 ${vids} 个（应 1–3，失败 10）` });
    if (st.words < 4000 || st.words > 6000) I.warn({ chapter: ch, file: c.file, code: 'words', msg: `正文约 ${st.words} 字（建议 4000–6000，警告 15）` });
    if (bridges < 2) I.warn({ chapter: ch, file: c.file, code: 'bridge', msg: `「概念」段书法入口块 ${bridges} 个（至少 2，警告 32）` });
    if (!hasCn) I.warn({ chapter: ch, file: c.file, code: 'bridge', msg: '整章没有 chinese_art 作品（警告 32）' });
  } else if (part === 3 || part === 4) {
    if (lecW.length < 8 || lecW.length > 15) I.warn({ chapter: ch, file: c.file, code: 'count', msg: `代表作品 ${lecW.length} 件（应 8–15，警告 11）` });
    // 代表作精讲字数：D-67 定为 100–300 字（第二部分仍 150–300），只警告
    for (const w of lecW) {
      const n = w.notes.find((x) => x.chapter === ch);
      const L = plainLen(n?.text);
      if (L < 100 || L > 300) I.warn({ chapter: ch, file: where('works', w.id, ch).chapter === ch ? where('works', w.id, ch).file : `data/_parts/${ch}/works.patch.json`, code: 'rep-len', msg: `代表作 ${w.id} 本章正文 ${L} 字（应 100–300，D-67）` });
    }
    if (cnt('identify') < 4) I.warn({ chapter: ch, file: c.file, code: 'count', msg: `辨认练习 ${cnt('identify')} 题（应 ≥ 4，警告 11）` });
  }
  report.push({ ch, title: st.fm?.title || c.chapter.title, status: st.fm?.status, secOk, fixed, lec: lecW.length, fieldsN, imgRate, cmp: cnt('compare'), edit: cnt('edit'), ana: cnt('analysis'), idf: cnt('identify'), tk, vids, words: st.words, bridges, part });
}
const pool = works.filter((w) => w.today_question && w.embed === 'image').length;
if (pool < 30) I.warn({ code: 'today-pool', msg: `今日一图候选池只有 ${pool} 件（警告 14）` });

// ---------- 29 / 30 产物扫描 ----------
const DIST = path.join(ROOT, 'dist');
let distInfo = '未扫描（dist/ 不存在，先 npm run build）';
if (fs.existsSync(path.join(DIST, 'index.html'))) {
  const htmls = walk(DIST).filter((f) => f.endsWith('.html'));
  const base = /data-base="([^"]*)"/.exec(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'))?.[1] || '/';
  const allowed = new Set(works.flatMap((w) => (w.image ? [w.image.thumb, w.image.display, w.image.large] : [])));
  const linkOnly = new Set(works.filter((w) => w.embed === 'link_only').map((w) => w.id));
  let bad30 = 0;
  for (const f of htmls) {
    const rel = path.relative(ROOT, f);
    const s = fs.readFileSync(f, 'utf8');
    if (!/<meta name="robots" content="noindex/.test(s)) I.error({ file: rel, code: 'dist-noindex', msg: '页面缺 noindex（失败 29）' });
    if (/<meta name="referrer"/i.test(s) || /referrerpolicy="no-referrer"/i.test(s)) I.error({ file: rel, code: 'dist-referrer', msg: '页面设置了 no-referrer（失败 29）' });
    for (const m of s.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)) {
      const u = m[1].replace(/&amp;/g, '&');
      if (/^https?:/.test(u) && !allowed.has(u)) I.error({ file: rel, code: 'dist-img', msg: `远程 <img> 不在 works 的 image.* 中：${u.slice(0, 100)}（失败 29）` });
    }
    for (const m of s.matchAll(/<script\b[^>]*\ssrc="(https?:)?\/\/[^"]+"/g)) I.error({ file: rel, code: 'dist-3p', msg: `第三方脚本：${m[0].slice(0, 100)}（失败 29）` });
    for (const m of s.matchAll(/<link\b[^>]*\shref="(https?:)?\/\/[^"]+"[^>]*>/g)) if (/stylesheet|preconnect|font|dns-prefetch/.test(m[0])) I.error({ file: rel, code: 'dist-3p', msg: `第三方资源：${m[0].slice(0, 100)}（失败 29）` });
    if (/googletagmanager|google-analytics|plausible|umami|cloudflareinsights|fonts\.googleapis/.test(s)) I.error({ file: rel, code: 'dist-3p', msg: '出现统计或第三方字体（失败 29）' });
    const wm = /dist\/works\/([^/]+)\/index\.html$/.exec(f.replace(/\\/g, '/'));
    if (wm && linkOnly.has(wm[1]) && /<main[\s\S]*<img\b/.test(s.split('<main')[1] ? '<main' + s.split('<main')[1].split('</main>')[0] : '')) {
      const main = s.split('<main')[1].split('</main>')[0];
      const own = works.find((w) => w.id === wm[1]);
      if (own?.image && main.includes(own.image.display)) I.error({ file: rel, code: 'dist-linkonly', msg: 'link_only 作品页出现了它的 <img>（失败 29）' });
    }
    if (base !== '/') {
      for (const m of s.matchAll(/\s(?:href|src|action)="(\/[^"]*)"/g)) {
        if (m[1].startsWith('//')) continue;
        if (!m[1].startsWith(base)) { bad30++; if (bad30 <= 20) I.error({ file: rel, code: 'dist-base', msg: `站内路径没带 base ${base}：${m[1]}（失败 30）` }); }
      }
    }
  }
  distInfo = `已扫描 dist/ 共 ${htmls.length} 个页面，base = ${base}${base === '/' ? '（第 30 条子路径校验在 base 为 / 时无意义，须对 npm run build:pages 的产物再跑一次）' : `，子路径问题 ${bad30} 处`}`;
}

// ---------- 输出 ----------
I.print({ lenient });
console.log(`待复测（Commons 档位待串行复测，不算通过也不阻塞）：记录 ${pendingRecs.length} 条 · URL ${new Set(pendingRecs.flatMap((r) => r.urls)).size} 个（清单 docs/commons-urls-to-verify.txt）`);
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const stamp = new Date().toISOString().slice(0, 16).replace('T', ' ');
const byCh = new Map();
for (const i of I.list) { if (!byCh.has(i.chapter)) byCh.set(i.chapter, []); byCh.get(i.chapter).push(i); }
const keys = [...byCh.keys()].sort((a, b) => (a === '全站' ? -1 : b === '全站' ? 1 : byChapter(a, b)));

let rep = `# 构建校验报告\n\n生成：${stamp}（\`npm run check${lenient ? ':lenient' : ''}\`，脚本 scripts/check.mjs 自动生成，勿手改）\n\n`;
rep += `- 合并结果：作品 ${works.length} · 练习 ${exercises.length} · 任务 ${tasks.length} · 视频 ${videos.length} · 术语 ${glossary.length}\n`;
rep += `- 今日一图候选池：${pool} 件\n- 产物扫描：${distInfo}\n- 合计：失败 ${I.errors.length} · 警告 ${I.warnings.length}${lenient && I.errors.length ? '（本次为 lenient 运行，失败未阻断）' : ''}\n- 待复测（单列，D-69）：${pendingRecs.length} 条记录的 Commons 档位未实测（URL ${new Set(pendingRecs.flatMap((r) => r.urls)).size} 个，见 docs/commons-urls-to-verify.txt 与 docs/URL-STATUS.md）；不算通过，也不阻塞构建\n\n`;
rep += `## 每章概况\n\n| 章 | 标题 | 状态 | 段落齐全 | 精讲/代表作 | 领域数 | 真图率 | 对比 | 改一处 | 分析 | 辨认 | 任务 | 视频 | 书法入口 | 字数 | 失败 | 警告 |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n`;
for (const c of CHAPTERS) {
  const r = report.find((x) => x.ch === c.id);
  const iss = byCh.get(c.id) || [];
  if (!r) { rep += `| ${c.id} | ${c.title} | 未落盘 | — | — | — | — | — | — | — | — | — | — | — | — | ${iss.filter((i) => i.level === 'error').length} | ${iss.filter((i) => i.level === 'warn').length} |\n`; continue; }
  rep += `| ${r.ch} | ${esc(r.title)} | ${r.status} | ${r.secOk ? '是' : '否'} | ${r.lec} | ${r.fieldsN} | ${r.lec ? Math.round(r.imgRate * 100) + '%' : '—'} | ${r.cmp} | ${r.edit} | ${r.ana} | ${r.idf} | ${r.tk} | ${r.vids} | ${r.part === 2 ? r.bridges : '—'} | ${r.words} | ${iss.filter((i) => i.level === 'error').length} | ${iss.filter((i) => i.level === 'warn').length} |\n`;
}
rep += `\n门槛（第二部分）：精讲 10–20、领域 ≥ 4、真图率 ≥ 70%、对比 6–10、改一处 2–3、分析 1、任务 2–3、视频 1–3、书法入口 ≥ 2、字数 4000–6000（口径 D-62：正文 + 本章精讲 notes，只数汉字）。\n\n`;
rep += `## 待复测（Commons 档位待串行复测）\n\n这些记录的图片来自 Wikimedia Commons，部分档位本轮没有当日 200 的实测结果（本轮不访问 Commons），按 schema 2.1 暂不写 \`verified\`。串行进程复测三档都 200 后补写日期；复测不通按规则撤下或换图。\n\n| 章 | 记录数 | 作品 id |\n| --- | --- | --- |\n`;
{
  const pc = new Map();
  for (const r of pendingRecs) { if (!pc.has(r.chapter)) pc.set(r.chapter, []); pc.get(r.chapter).push(r.id); }
  for (const k of [...pc.keys()].sort(byChapter)) rep += `| ${k} | ${pc.get(k).length} | ${pc.get(k).map((x) => '`' + x + '`').join('、')} |\n`;
  rep += `\n`;
}
rep += `## 失败与警告明细\n\n`;
for (const k of keys) {
  const list = byCh.get(k);
  rep += `### ${k}\n\n`;
  for (const i of list) rep += `- ${i.level === 'error' ? '**失败**' : '警告'} · ${i.file ? '`' + i.file + '` · ' : ''}${i.msg}\n`;
  rep += '\n';
}
fs.writeFileSync(path.join(ROOT, 'docs/BUILD-REPORT.md'), rep);

// BUILD-ISSUES：按章分组（文件、问题、建议修法），失败在前
let iss = `# 构建问题清单\n\n生成：${stamp}，由 \`scripts/check.mjs\` 根据合并（data:merge）与校验（check）结果自动生成；修完数据后重跑 \`npm run check\` 即刷新。阶段 3 搭站子代理不改 content/ 与 data/_parts/，这里只报告。\n\n`;
iss += `合计：失败 ${I.errors.length} · 警告 ${I.warnings.length}。每章先列失败，再列警告。\n\n`;
{
  const codeName = { 'ref-term': '正文引用的术语不存在', 'ref-work': '引用的作品不存在', 'work-note': '{{work}} 所在章没有该作品的 note', 'lec-ann': '精讲标注条数不在 2–5', 'lec-len': '精讲字数不在 150–300', schema: '缺字段 / 字段不合法', 'term-unused': '术语没被引用', 'ch-pending': '{{ch}} 指向未落盘的章', count: '章节数量门槛', leak: '题干可能泄题', words: '正文字数' };
  const byCode = new Map();
  for (const i of I.list) { const k = `${i.level}|${i.code || '其他'}`; byCode.set(k, (byCode.get(k) || 0) + 1); }
  const top = [...byCode.entries()].sort((a, b) => (a[0].startsWith('error') === b[0].startsWith('error') ? b[1] - a[1] : a[0].startsWith('error') ? -1 : 1)).slice(0, 12);
  iss += `按类型统计（前 12 类）：\n\n${top.map(([k, n]) => { const [lv, c] = k.split('|'); return `- ${lv === 'error' ? '失败' : '警告'} · ${codeName[c] || c}：${n}`; }).join('\n')}\n\n`;
  const missTerms = new Map();
  for (const i of I.list) { const m = /由 owner 章 (\d\.\d) 写进/.exec(i.fix || ''); if (i.code === 'ref-term' && m) missTerms.set(m[1], (missTerms.get(m[1]) || 0) + 1); }
  if (missTerms.size) iss += `系统性问题：_terms.json 把一批术语的 owner 定在下列章，但这些章的 glossary.json 里还没有词条，导致别章正文的 {{term}} 全部落空——${[...missTerms.entries()].sort((a, b) => byChapter(a[0], b[0])).map(([c, n]) => `${c}（${n} 处引用）`).join('、')}。建议由各 owner 章补写词条（或由总控调整 owner）。\n\n`;
}
for (const k of keys) {
  const list = byCh.get(k).sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1));
  iss += `## ${k}${CHAPTER_BY_ID[k] ? ' ' + CHAPTER_BY_ID[k].title : ''}\n\n| 级别 | 文件 | 问题 | 建议修法 |\n| --- | --- | --- | --- |\n`;
  for (const i of list) iss += `| ${i.level === 'error' ? '失败' : '警告'} | ${esc(i.file) || '—'} | ${esc(i.msg)} | ${esc(i.fix) || '—'} |\n`;
  iss += '\n';
}
fs.writeFileSync(path.join(ROOT, 'docs/BUILD-ISSUES.md'), iss);
console.log('\n已写出 docs/BUILD-REPORT.md、docs/BUILD-ISSUES.md');
if (I.errors.length && !lenient) process.exit(1);
