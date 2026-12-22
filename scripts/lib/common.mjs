// 合并脚本、校验脚本、链接检查共用的小工具。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHAPTERS, PARTS, byChapter } from '../../src/lib/toc.mjs';
import { parseStructure } from '../../src/lib/chapter-core.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const rel = (p) => path.relative(ROOT, p);
export const CACHE_DIR = path.join(ROOT, 'node_modules/.cache/vt');

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function isLenient(argv = process.argv) {
  return argv.includes('--lenient') || process.env.VT_LENIENT === '1';
}

/** 问题收集器。level: error | warn。chapter 用于按章分组（全局问题用 "全站"）。 */
export class Issues {
  constructor(source) { this.source = source; this.list = []; }
  add(level, { chapter = '全站', file = '', code = '', msg, fix = '' }) {
    this.list.push({ level, chapter: chapter || '全站', file, code, msg, fix, source: this.source });
  }
  error(o) { this.add('error', o); }
  warn(o) { this.add('warn', o); }
  get errors() { return this.list.filter((i) => i.level === 'error'); }
  get warnings() { return this.list.filter((i) => i.level === 'warn'); }
  print({ lenient = false, max = 400 } = {}) {
    const groups = new Map();
    for (const i of this.list) {
      if (!groups.has(i.chapter)) groups.set(i.chapter, []);
      groups.get(i.chapter).push(i);
    }
    const keys = [...groups.keys()].sort((a, b) => (a === '全站' ? -1 : b === '全站' ? 1 : byChapter(a, b)));
    let n = 0;
    for (const k of keys) {
      console.log(`\n[${k}]`);
      for (const i of groups.get(k)) {
        if (n++ > max) break;
        const tag = i.level === 'error' ? (lenient ? 'FAIL→warn' : 'FAIL') : 'warn';
        console.log(`  ${tag.padEnd(9)} ${i.file ? i.file + ' · ' : ''}${i.msg}`);
      }
    }
    console.log(`\n${this.source}：失败 ${this.errors.length} · 警告 ${this.warnings.length}${lenient && this.errors.length ? '（--lenient：失败已降为警告）' : ''}`);
  }
}

/** 图身份键（schema 11.3）：Commons 文件名（含 seek）、Met 文件名、IIIF 标识符 + region、CMA 登录号、Smithsonian media id、Unsplash photo id */
export function imageKey(url, image = {}) {
  if (!url) return null;
  let u;
  try { u = new URL(url); } catch { return `bad:${url}`; }
  const h = u.hostname;
  if (h === 'upload.wikimedia.org') {
    const parts = u.pathname.split('/');
    // /wikipedia/commons/thumb/a/ab/File.jpg/1280px-File.jpg  或 /wikipedia/commons/a/ab/File.jpg
    const ti = parts.indexOf('thumb');
    const file = ti >= 0 ? parts[ti + 3] : parts[parts.length - 1];
    let seek = image.seek ?? null;
    const sm = /seek(?:%3D|=)(\d+(?:\.\d+)?)-/.exec(parts[parts.length - 1]);
    if (sm) seek = Number(sm[1]);
    return `commons:${decodeURIComponent(file)}${seek != null ? `@${seek}` : ''}`;
  }
  if (h === 'images.metmuseum.org') return `met:${u.pathname.split('/').pop()}`;
  if (h === 'openaccess-cdn.clevelandart.org') return `cma:${u.pathname.split('/')[1]}`;
  if (h === 'ids.si.edu') return `si:${u.searchParams.get('id')}`;
  if (h === 'images.unsplash.com') return `unsplash:${u.pathname.split('/')[1]}`;
  const m = /^(.*)\/([^/]+)\/([^/]+)\/(!?\d+(?:\.\d+)?)\/(default|color|gray|bitonal)\.(jpg|png|webp)$/.exec(u.pathname);
  if (m) return `iiif:${h}${m[1]}|${decodeURIComponent(m[2])}`;
  return `url:${h}${u.pathname}`;
}

/** 列出正文文件：content/<dir>/<slug>.md。返回 { found: [{chapter, file, raw}], stray: [file] } */
export function listContent() {
  const found = [];
  const stray = [];
  const known = new Map(CHAPTERS.map((c) => [`${c.dir}/${c.slug}.md`, c]));
  const base = path.join(ROOT, 'content');
  if (!fs.existsSync(base)) return { found, stray };
  for (const d of fs.readdirSync(base)) {
    const dp = path.join(base, d);
    if (!fs.statSync(dp).isDirectory()) continue;
    for (const f of fs.readdirSync(dp)) {
      if (!f.endsWith('.md')) continue;
      const key = `${d}/${f}`;
      const ch = known.get(key);
      const file = path.join(dp, f);
      if (!ch) { stray.push(rel(file)); continue; }
      found.push({ chapter: ch, file: rel(file), raw: fs.readFileSync(file, 'utf8') });
    }
  }
  found.sort((a, b) => byChapter(a.chapter.id, b.chapter.id));
  return { found, stray };
}

/** 解析全部正文的结构（不渲染）。 */
export function loadChapters({ includeDraft = true } = {}) {
  const { found, stray } = listContent();
  const chapters = found.map((f) => ({ ...f, parsed: parseStructure(f.raw, { file: f.file }) }));
  return { chapters: includeDraft ? chapters : chapters.filter((c) => c.parsed.fm?.status !== 'draft'), all: chapters, stray };
}

export { CHAPTERS, PARTS, byChapter };
