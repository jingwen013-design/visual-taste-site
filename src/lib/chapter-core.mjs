// 章节正文的结构解析（schema 8.3 / 8.4）。合并脚本、校验脚本与站点构建共用。
// 只做结构：frontmatter、固定 H2 切段、块级短代码、书法入口块、行内短代码清单。HTML 渲染见 chapter.ts。
import { parse as parseYaml } from 'yaml';
import { SECTIONS, sectionKind } from './toc.mjs';

export const BLOCK_NAMES = ['work', 'fig', 'gallery', 'svg', 'ex', 'task', 'video'];
export const BLOCK_RE = /^\{\{(work|fig|gallery|svg|ex|task|video)\s[^{}]*\}\}$/;
export const INLINE_RE = /\{\{(term|worklink|ch)\s+([^{}|]+?)(?:\|([^{}]+))?\}\}/g;
const ARG_RE = /(\w+)="([^"]*)"|(\w+)=(\S+)|(\S+)/g;
const ANY_BLOCK_RE = /\{\{(work|fig|gallery|svg|ex|task|video)\b/;

export function parseArgs(str) {
  const pos = [];
  const kv = {};
  let m;
  ARG_RE.lastIndex = 0;
  while ((m = ARG_RE.exec(str))) {
    if (m[1] !== undefined) kv[m[1]] = m[2];
    else if (m[3] !== undefined) kv[m[3]] = m[4];
    else pos.push(m[5]);
  }
  return { pos, kv };
}

export function splitFrontmatter(raw) {
  const text = raw.replace(/\r\n?/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n?/.exec(text);
  if (!m) return { fm: null, fmRaw: null, body: text, bodyLine: 1 };
  let fm = null;
  let fmError = null;
  try { fm = parseYaml(m[1], { schema: 'core' }) || {}; } catch (e) { fmError = e.message; }
  const bodyLine = m[0].split('\n').length;
  return { fm, fmRaw: m[1], fmError, body: text.slice(m[0].length), bodyLine };
}

/**
 * 结构解析。返回 { fm, sections, errors, warnings, inlines, words }
 * sections: [{ title, anchor, kind, blocks: [{type:'md'|'bridge', source, line} | {type:'shortcode', name, args:{pos,kv}, raw, line}] }]
 */
export function parseStructure(raw, { file = '' } = {}) {
  const errors = [];
  const warnings = [];
  const { fm, fmRaw, fmError, body, bodyLine } = splitFrontmatter(raw);
  if (!fm) errors.push({ code: 'fm-missing', msg: fmError ? `frontmatter 解析失败：${fmError}` : '缺少 frontmatter', line: 1 });
  const template = fm?.template;
  const fixed = SECTIONS[template];
  const lines = body.split('\n');
  const sections = [];
  let cur = { title: null, anchor: 'intro', kind: 'figure', blocks: [] };
  let buf = [];
  let bufStart = 0;
  let inFence = false;
  let outIdx = 0;
  const inlines = [];
  let words = 0;

  const flush = () => {
    if (!buf.length) return;
    // 把书法入口块（以 > ✎ 开头的引用块）拆出来
    let md = [];
    let mdStart = bufStart;
    let i = 0;
    const pushMd = () => {
      const src = md.join('\n');
      if (src.trim()) cur.blocks.push({ type: 'md', source: src, line: mdStart });
      md = [];
    };
    while (i < buf.length) {
      const l = buf[i];
      if (/^>\s*✎/.test(l)) {
        pushMd();
        const start = bufStart + i;
        const q = [];
        while (i < buf.length && /^>/.test(buf[i])) { q.push(buf[i].replace(/^>\s?/, '')); i++; }
        q[0] = q[0].replace(/^✎\s*/, '');
        cur.blocks.push({ type: 'bridge', source: q.join('\n'), line: start });
        mdStart = bufStart + i;
        continue;
      }
      if (!md.length) mdStart = bufStart + i;
      md.push(l);
      i++;
    }
    pushMd();
    buf = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const ln = bodyLine + i;
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (!inFence && /^## /.test(line)) {
      flush();
      if (cur.title !== null || cur.blocks.length) sections.push(cur);
      const title = line.slice(3).trim();
      let anchor;
      if (fixed) {
        const f = fixed.find(([t]) => t === title);
        anchor = f ? f[1] : null;
        if (!f) errors.push({ code: 'h2-unknown', msg: `未知的 ## 标题「${title}」（${template} 模板只允许：${fixed.map((x) => x[0]).join(' · ')}）`, line: ln });
      } else {
        outIdx++;
        anchor = `s${outIdx}`;
      }
      cur = { title, anchor: anchor || `x${i}`, kind: sectionKind(template, title), blocks: [] };
      continue;
    }
    if (!inFence && /^#\s/.test(line)) errors.push({ code: 'h1', msg: '正文只用 ## 与 ###，不要用 #', line: ln });
    const t = line.trim();
    if (!inFence && BLOCK_RE.test(t)) {
      flush();
      const m = /^\{\{(\w+)\s([^{}]*)\}\}$/.exec(t);
      const prev = lines[i - 1];
      const next = lines[i + 1];
      if ((prev !== undefined && prev.trim() !== '') || (next !== undefined && next.trim() !== '')) {
        errors.push({ code: 'block-blank', msg: `块级短代码前后必须各空一行：${t}`, line: ln });
      }
      if (line !== t) warnings.push({ code: 'block-indent', msg: `块级短代码前后有空白：${t}`, line: ln });
      const args = parseArgs(m[2]);
      for (const v of Object.values(args.kv)) {
        if (/["|{}]/.test(v)) errors.push({ code: 'arg-chars', msg: `引号参数值不得含 " | { }：${t}`, line: ln });
      }
      cur.blocks.push({ type: 'shortcode', name: m[1], args, raw: t, line: ln });
      continue;
    }
    if (!inFence) {
      if (ANY_BLOCK_RE.test(line)) errors.push({ code: 'block-inline', msg: `块级短代码必须独占一行：${t.slice(0, 80)}`, line: ln });
      if (/!\[[^\]]*\]\(/.test(line) || /<img[\s>]/i.test(line)) errors.push({ code: 'md-image', msg: '正文禁用 Markdown 图片与 <img>（图片只能经短代码进入）', line: ln });
      if (/<svg[\s>]/i.test(line)) errors.push({ code: 'inline-svg', msg: '正文不得内联 SVG 代码，自绘图只经 {{svg}}', line: ln });
      let m;
      INLINE_RE.lastIndex = 0;
      while ((m = INLINE_RE.exec(line))) inlines.push({ name: m[1], id: m[2].trim(), text: m[3] ?? null, line: ln, section: cur.anchor });
      // 未匹配的花括号短代码（如写错名字）
      const stray = line.replace(INLINE_RE, '').match(/\{\{[^}]*\}\}/g);
      if (stray) for (const s of stray) errors.push({ code: 'shortcode-unknown', msg: `无法识别的短代码：${s}`, line: ln });
      // 字数：汉字 + 拉丁词
      const plain = line.replace(INLINE_RE, (_, n, id, txt) => txt || '').replace(/[#>*_`\-\[\]()]/g, ' ');
      words += (plain.match(/[㐀-鿿]/g) || []).length + (plain.match(/[A-Za-z0-9]+(?:['’][A-Za-z]+)?/g) || []).length;
    }
    if (!buf.length) bufStart = ln;
    buf.push(line);
  }
  flush();
  if (cur.title !== null || cur.blocks.length) sections.push(cur);

  // 段落齐全与顺序
  if (fixed) {
    const intro = sections.find((s) => s.title === null);
    if (intro && intro.blocks.some((b) => b.type === 'shortcode' || (b.source || '').trim())) {
      warnings.push({ code: 'intro-text', msg: '第一个 ## 之前有正文，将显示在章节头之后' });
    }
    const titles = sections.filter((s) => s.title !== null).map((s) => s.title);
    const want = fixed.map((x) => x[0]);
    const missing = want.filter((t) => !titles.includes(t));
    if (missing.length) errors.push({ code: 'h2-missing', msg: `缺少段落：${missing.join('、')}` });
    const order = titles.filter((t) => want.includes(t));
    const dup = order.filter((t, i) => order.indexOf(t) !== i);
    if (dup.length) errors.push({ code: 'h2-dup', msg: `段落重复：${[...new Set(dup)].join('、')}` });
    const expected = want.filter((t) => order.includes(t));
    if (!dup.length && order.join('|') !== expected.join('|')) errors.push({ code: 'h2-order', msg: `段落顺序不对：${order.join(' → ')}（应为 ${want.join(' → ')}）` });
  }
  return { fm, fmRaw, sections, errors, warnings, inlines, words, file };
}

// frontmatter 规则（schema 8.2）
export function checkFrontmatter(fm, fmRaw, { slug, dir, part }) {
  const errs = [];
  if (!fm) return errs;
  const str = ['id', 'slug', 'template', 'title', 'title_en', 'summary', 'cover', 'status', 'updated'];
  for (const k of str) {
    if (fm[k] === undefined || fm[k] === null || fm[k] === '') errs.push(`frontmatter 缺 ${k}`);
    else if (typeof fm[k] !== 'string') errs.push(`frontmatter ${k} 必须是加引号的字符串（现为 ${typeof fm[k]}）`);
  }
  if (fmRaw) {
    for (const line of fmRaw.split('\n')) {
      const m = /^(\w+):\s*(.+)$/.exec(line);
      if (m && str.includes(m[1]) && !/^".*"$/.test(m[2].trim())) errs.push(`frontmatter ${m[1]} 的值必须用英文双引号包裹`);
    }
  }
  if (!Number.isInteger(fm.part)) errs.push('frontmatter part 必须是整数');
  else if (fm.part !== part) errs.push(`frontmatter part=${fm.part}，但文件在 ${dir}/（应为 ${part}）`);
  if (!Number.isInteger(fm.order)) errs.push('frontmatter order 必须是整数');
  if (fm.slug && fm.slug !== slug) errs.push(`frontmatter slug「${fm.slug}」与文件名「${slug}」不一致`);
  if ('words' in fm) errs.push('frontmatter 不得有 words 字段（字数由构建统计）');
  if (typeof fm.updated === 'string' && !/^\d{4}-\d{2}-\d{2}$/.test(fm.updated)) errs.push('frontmatter updated 必须是 "YYYY-MM-DD"');
  if (fm.status && !['draft', 'review', 'done'].includes(fm.status)) errs.push(`frontmatter status 取值非法：${fm.status}`);
  const tpl = { 1: 'see', 2: 'lang', 3: 'style', 4: 'style', 5: 'out' }[part];
  if (fm.template && fm.template !== tpl) errs.push(`frontmatter template=${fm.template}，第 ${part} 部分应为 ${tpl}`);
  if (tpl === 'lang' && !fm.look_first_question) errs.push('lang 模板必须有 look_first_question');
  if (tpl === 'style') {
    if (!Array.isArray(fm.checklist) || fm.checklist.length < 4 || fm.checklist.length > 8) errs.push('style 模板必须有 4–8 条 checklist');
  }
  if (typeof fm.summary === 'string' && [...fm.summary].length > 50) errs.push(`summary 超过 50 字（${[...fm.summary].length}）`);
  return errs;
}
