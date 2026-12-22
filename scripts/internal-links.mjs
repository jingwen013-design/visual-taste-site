#!/usr/bin/env node
// 站内链接检查：扫描 dist/ 全部 HTML 的 href / src / srcset / action 与 manifest、search-index.json 中的站内路径，
// 确认每个目标在 dist/ 里存在（目录 → index.html）。只查站内，不发任何网络请求。
// 用法：node scripts/internal-links.mjs [distDir]   base 从 dist/index.html 的 data-base 读取。
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.argv[2] || 'dist');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(DIST);
const base = /data-base="([^"]*)"/.exec(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'))?.[1] || '/';

const exists = (p) => {
  let rel = decodeURIComponent(p.split('#')[0].split('?')[0]);
  if (!rel.startsWith(base)) return false;
  rel = rel.slice(base.length);
  const f = path.join(DIST, rel);
  if (rel === '' || rel.endsWith('/')) return fs.existsSync(path.join(f, 'index.html'));
  return fs.existsSync(f) && fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html'));
};

const dead = new Map();
let total = 0;
const check = (from, raw) => {
  if (!raw) return;
  let u = raw.replace(/&amp;/g, '&').trim();
  if (/^(https?:|mailto:|tel:|data:|javascript:|blob:|#|\/\/)/i.test(u) || u.includes('${')) return;
  if (!u.startsWith('/')) {
    const dir = path.posix.dirname(base + path.relative(DIST, from).split(path.sep).join('/'));
    const j = path.posix.join(dir, u);
    u = j + (u.endsWith('/') && !j.endsWith('/') ? '/' : '');
  }
  total++;
  if (!exists(u)) { if (!dead.has(u)) dead.set(u, new Set()); dead.get(u).add(path.relative(DIST, from)); }
};

for (const f of files) {
  if (f.endsWith('.html')) {
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/\s(?:href|src|action|poster|data-src|data-href)="([^"]*)"/g)) check(f, m[1]);
    for (const m of s.matchAll(/\ssrcset="([^"]*)"/g)) for (const part of m[1].split(',')) check(f, part.trim().split(/\s+/)[0]);
  } else if (f.endsWith('manifest.webmanifest') || f.endsWith('search-index.json')) {
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/"(\/[^"\s]*)"/g)) if (m[1].startsWith(base) && m[1].length > 1) check(f, m[1]);
  }
}

console.log(`base=${base} · 文件 ${files.length} · 站内引用 ${total} · 死链目标 ${dead.size}`);
for (const [u, from] of dead) console.log(`  DEAD ${u}  ← ${[...from].slice(0, 3).join(', ')}${from.size > 3 ? ` 等 ${from.size} 处` : ''}`);
process.exit(dead.size ? 1 : 0);
