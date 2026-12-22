// 构建期数据层：读合并后的 data/*.json 与 content/ 正文。只在构建（服务端）使用。
import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS, PARTS, byChapter, eraOf, FIELD_ZH } from './toc.mjs';
import { parseStructure } from './chapter-core.mjs';

const ROOT = process.cwd();
export const LENIENT = process.env.VT_LENIENT === '1';
const SHOW_DRAFTS = process.env.VT_DRAFTS === '1';

function load(name: string): any[] {
  try {
    const d = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', name), 'utf8'));
    return (d.items || []).filter((x: any) => !String(x.id).startsWith('EXAMPLE-'));
  } catch {
    return [];
  }
}

export const works: any[] = load('works.json');
export const exercises: any[] = load('exercises.json');
export const tasks: any[] = load('tasks.json');
export const videos: any[] = load('videos.json');
export const glossary: any[] = load('glossary.json');

export const workById = new Map(works.map((w) => [w.id, w]));
export const exById = new Map(exercises.map((e) => [e.id, e]));
export const taskById = new Map(tasks.map((t) => [t.id, t]));
export const videoById = new Map(videos.map((v) => [v.id, v]));
export const termById = new Map(glossary.map((g) => [g.id, g]));

export type Chapter = (typeof CHAPTERS)[number] & {
  available: boolean;
  file: string | null;
  raw: string | null;
  fm: any;
  title_en: string | null;
  summary: string | null;
};

export const chapters: Chapter[] = CHAPTERS.map((c) => {
  const file = path.join(ROOT, 'content', c.dir, `${c.slug}.md`);
  let raw: string | null = null;
  let fm: any = null;
  if (fs.existsSync(file)) {
    raw = fs.readFileSync(file, 'utf8');
    fm = parseStructure(raw).fm;
  }
  const available = !!raw && !!fm && (fm.status !== 'draft' || SHOW_DRAFTS);
  return {
    ...c,
    available,
    file: raw ? path.relative(ROOT, file) : null,
    raw,
    fm,
    title: (available && fm?.title) || c.title,
    title_en: (available && fm?.title_en) || null,
    summary: (available && fm?.summary) || null,
  };
});
export const chapterById = new Map(chapters.map((c) => [c.id, c]));
export const partChapters = (part: number) => chapters.filter((c) => c.part === part);
export { PARTS, CHAPTERS, byChapter };

export function prevNext(id: string) {
  const c = chapterById.get(id)!;
  const list = partChapters(c.part).filter((x) => x.available);
  const i = list.findIndex((x) => x.id === id);
  return { prev: i > 0 ? list[i - 1] : null, next: i >= 0 && i < list.length - 1 ? list[i + 1] : null };
}

// ---------- 作品的派生显示 ----------
export function creatorLine(w: any, lang: 'zh' | 'en' = 'zh') {
  return (w.creators || []).map((c: any) => (c.role ? `${c.role} ${c[lang] || c.zh}` : c[lang] || c.zh)).join('、');
}
export function titleZh(w: any) {
  return w.title?.zh || w.id;
}
export function eraKey(w: any) {
  return eraOf(w.date?.start ?? 0);
}
export const fieldZh = (f: string) => FIELD_ZH[f] || f;

export function noteFor(w: any, chapter: string | null) {
  if (!w || !chapter) return null;
  return (w.notes || []).find((n: any) => n.chapter === chapter) || null;
}

/** 今日一图候选池：today_question 非空且 embed: image，按 id 排序（04 T-HOME） */
export const todayPool = works
  .filter((w) => w.today_question && w.embed === 'image' && w.image?.display)
  .sort((a, b) => (a.id < b.id ? -1 : 1));

export function svgViewBoxAspect(svg: string): number {
  const m = /viewBox\s*=\s*"([\d.\-\s,]+)"/.exec(svg);
  if (!m) return 1.5;
  const [, , w, h] = m[1].split(/[\s,]+/).map(Number);
  return w && h ? w / h : 1.5;
}

// ---------- 自绘 SVG：构建期读文件内联，给 id 加前缀 ----------
let svgSeq = 0;
const svgCache = new Map<string, string>();
export function readSvg(name: string): { html: string; title: string; aspect: number } | null {
  const clean = name.replace(/^assets\/svg\//, '').replace(/\.svg$/, '');
  const file = path.join(ROOT, 'assets/svg', `${clean}.svg`);
  let src = svgCache.get(clean);
  if (src === undefined) {
    src = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    svgCache.set(clean, src);
  }
  if (!src) return null;
  const prefix = `s${++svgSeq}-`;
  let html = src.replace(/<\?xml[^>]*\?>/g, '').replace(/<!DOCTYPE[^>]*>/gi, '').replace(/<!--[\s\S]*?-->/g, '').trim();
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of ids) {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    html = html
      .replace(new RegExp(`\\sid="${esc}"`, 'g'), ` id="${prefix}${id}"`)
      .replace(new RegExp(`url\\(#${esc}\\)`, 'g'), `url(#${prefix}${id})`)
      .replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}${id}"`);
  }
  const title = /<title>([\s\S]*?)<\/title>/.exec(html)?.[1]?.trim() || '';
  html = html.replace(/<svg\b/, `<svg role="img" aria-label="${title.replace(/"/g, '&quot;')}" focusable="false"`);
  return { html, title, aspect: svgViewBoxAspect(html) };
}

export const usedTermIds = new Set<string>();
