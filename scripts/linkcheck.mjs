#!/usr/bin/env node
// npm run linkcheck —— 外链检查（05-deploy 第 7 节、schema 第 9 节末、PRODUCTION-GUIDE 第 11 节）。
// 结果只有四种，不许合并：ok · dead · blocked · browser_ok。blocked 不算通过，也不算失败。
// 规则：全程串行（每个域名并发 1）；Commons / Wikimedia 每 7 秒不超过 1 次；台北故宫间隔 ≥ 3 秒；其余同域名间隔 ≥ 1 秒；
// 429 按 Retry-After 退避后重试一次；连接被重置 / 超时则该域名暂停 5 分钟；统一 UA，不伪装浏览器，不附个人信息。
// 图片可达性的最终结论以站内体检页 /about/check/ 为准（真实浏览器 <img> 加载）。
//
// 用法：
//   npm run linkcheck                       全量（耗时长，按速率规则串行）
//   npm run linkcheck -- --sample 4         每类各取少量样本试跑（不写缓存以外的东西，报告写到 --out）
//   npm run linkcheck -- --only images.metmuseum.org --limit 10
//   npm run linkcheck -- --dry              只列出将要检查的链接
//   npm run linkcheck -- --browser-ok check.json   把体检页导出的 JSON（或 URL 数组）里加载成功的 blocked 记为 browser_ok
//   --skip a.org,b.tw   跳过这些域名（含子域名）：不发请求，7 天内缓存为 ok 的照用缓存，其余单列为 skipped（不算通过）
//   --min-gap <毫秒>     所有域名的最小请求间隔（不低于内置值），例如 --min-gap 2000
//   --out <文件>   报告路径（默认 docs/LINKCHECK-REPORT.md）   --no-wait  域名暂停时不等待，剩余条目记 blocked
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, CHAPTERS } from './lib/common.mjs';

const UA = 'VisualTasteSite/0.1 (educational static site; link checker)';
const argv = process.argv.slice(2);
const arg = (k, d = null) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const flag = (k) => argv.includes(k);
const CACHE = path.join(ROOT, '.linkcheck-cache.json');
const OUT = path.resolve(ROOT, arg('--out', 'docs/LINKCHECK-REPORT.md'));
const SAMPLE = Number(arg('--sample', 0));
const LIMIT = Number(arg('--limit', 0));
const ONLY = arg('--only');
const NO_WAIT = flag('--no-wait');
const DAY = 864e5;

// ---------- 收集链接 ----------
const items = (n) => { try { return readJson(path.join(ROOT, 'data', n)).items || []; } catch { return []; } };
const links = new Map(); // url -> { url, kind, refs: Set }
const add = (url, kind, ref) => {
  if (!url || !/^https?:\/\//.test(url)) return;
  if (!links.has(url)) links.set(url, { url, kind, refs: new Set() });
  links.get(url).refs.add(ref);
};
for (const w of items('works.json')) {
  if (w.id.startsWith('EXAMPLE-')) continue;
  if (w.image) for (const t of ['thumb', 'display', 'large']) add(w.image[t], 'image', `${w.id}.${t}`);
  add(w.source_url, w.embed === 'link_only' ? 'source_link_only' : 'source', `${w.id}.source_url`);
  add(w.date?.source_url, 'page', `${w.id}.date.source_url`);
  add(w.institution?.url, 'page', `${w.id}.institution.url`);
  add(w.license?.url, 'license', `${w.id}.license.url`);
}
for (const v of items('videos.json')) {
  if (v.id.startsWith('EXAMPLE-')) continue;
  add(v.url, 'video', `${v.id}.url`);
  add(v.bilibili?.url, 'page', `${v.id}.bilibili.url`);
  add(v.channel_url, 'page', `${v.id}.channel_url`);
}
for (const c of CHAPTERS.filter((c) => c.part === 5)) {
  const f = path.join(ROOT, 'content', c.dir, `${c.slug}.md`);
  if (!fs.existsSync(f)) continue;
  // URL 里允许一层成对括号（如 Commons 文件名 Nosferatu_(1922).webm），与 Markdown 渲染结果一致
  for (const m of fs.readFileSync(f, 'utf8').matchAll(/\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)) add(m[1], 'page', `${c.id} 正文`);
}
let queue = [...links.values()];
if (ONLY) queue = queue.filter((l) => new URL(l.url).hostname.includes(ONLY));
if (SAMPLE) {
  // 每种（图源域名 × 类型）各取 SAMPLE 条里的前几条，尽量少请求
  const seen = new Map();
  // 样本：每个域名 1 条，跳过正在对本机限流的 Wikimedia（全量检查时才按 7 秒间隔访问它）
  queue = queue.filter((l) => { const h = new URL(l.url).hostname; if (/wikimedia|wikipedia/.test(h)) return false; const n = seen.get(h) || 0; seen.set(h, n + 1); return n < 1; }).slice(0, SAMPLE);
}
if (LIMIT) queue = queue.slice(0, LIMIT);
const SKIP = (arg('--skip') || '').split(',').map((x) => x.trim()).filter(Boolean);
const isSkipped = (u) => { const h = new URL(u).hostname; return SKIP.some((x) => h === x || h.endsWith('.' + x)); };
const skippedLinks = queue.filter((l) => isSkipped(l.url));
queue = queue.filter((l) => !isSkipped(l.url));
if (flag('--dry')) { for (const l of queue) console.log(`${l.kind.padEnd(16)} ${l.url}`); console.log(`共 ${queue.length} 条`); process.exit(0); }

// ---------- 缓存 ----------
let cache = {};
try { cache = JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch { /* 新建 */ }
const saveCache = () => fs.writeFileSync(CACHE, JSON.stringify(cache, null, 1));

// ---------- 速率 ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lastAt = new Map();
const pausedUntil = new Map();
const MIN_GAP = Number(arg('--min-gap', 0)) || 0;
const gapFor = (host) => Math.max(MIN_GAP, /wikimedia\.org|wikipedia\.org/.test(host) ? 8500 : /npm\.gov\.tw/.test(host) ? 3000 : 1000);
const hostGroup = (host) => (/wikimedia\.org|wikipedia\.org/.test(host) ? 'wikimedia' : host);
async function throttle(host) {
  const g = hostGroup(host);
  const wait = (lastAt.get(g) || 0) + gapFor(host) - Date.now();
  if (wait > 0) await sleep(wait);
  lastAt.set(g, Date.now());
}

async function request(url, method, extra = {}) {
  const host = new URL(url).hostname;
  await throttle(host);
  return fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA, Accept: '*/*', ...(extra.headers || {}) }, signal: AbortSignal.timeout(20000) });
}

function classify(res, kind) {
  const s = res.status;
  const ct = res.headers.get('content-type') || '';
  if (s >= 200 && s < 300) {
    if (kind === 'image' && !/^image\//.test(ct)) return { result: 'blocked', status: s, note: `返回的不是图片（${ct || '无 Content-Type'}），可能是校验页` };
    return { result: 'ok', status: s };
  }
  if (s === 404 || s === 410) return { result: 'dead', status: s };
  if (s === 400 && /wikimedia\.org/.test(res.url)) return { result: 'dead', status: s, note: 'Commons 400' };
  if (s === 403 || s === 429) return { result: 'blocked', status: s };
  return { result: 'blocked', status: s, note: `HTTP ${s}` };
}

async function check(l) {
  const u = new URL(l.url);
  const host = u.hostname;
  // 走接口：YouTube oEmbed
  if (l.kind === 'video' && /youtube\.com|youtu\.be/.test(host)) {
    const api = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(l.url)}`;
    const r = await request(api, 'GET');
    if (r.status === 200) return { result: 'ok', status: 200, via: 'oembed' };
    if (r.status === 404 || r.status === 400) return { result: 'dead', status: r.status, via: 'oembed' };
    if (r.status === 401) return { result: 'dead', status: 401, via: 'oembed', note: '视频不允许嵌入' };
    return { ...classify(r, 'page'), via: 'oembed' };
  }
  // 走接口：Met 藏品页 → collectionapi objects/<id>
  const met = /^\/art\/collection\/search\/(\d+)/.exec(u.pathname);
  if (host === 'www.metmuseum.org' && met) {
    const r = await request(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${met[1]}`, 'GET');
    try { await r.body?.cancel(); } catch { /* ignore */ }
    if (r.status === 200) return { result: 'ok', status: 200, via: 'met-api' };
    if (r.status === 404) return { result: 'dead', status: 404, via: 'met-api' };
    return { ...classify(r, 'page'), via: 'met-api' };
  }
  // 普通请求：先 HEAD；HEAD 返回 404/405/501（部分站点不支持 HEAD，如 National Gallery 对 HEAD 回 404）
  // 或页面 403 时，回退 GET（只取首字节）再判定
  let r = await request(l.url, 'HEAD');
  if (r.status === 404 || r.status === 405 || r.status === 501 || (r.status === 403 && l.kind !== 'image')) {
    r = await request(l.url, 'GET', { headers: { Range: 'bytes=0-0' } });
    try { await r.body?.cancel(); } catch { /* ignore */ }
  }
  if (r.status === 429) {
    const ra = Number(r.headers.get('retry-after')) || 60;
    console.log(`  429，按 Retry-After 等 ${ra} 秒后重试一次…`);
    await sleep(Math.min(ra, 900) * 1000);
    r = await request(l.url, 'GET', { headers: { Range: 'bytes=0-0' } });
    try { await r.body?.cancel(); } catch { /* ignore */ }
  }
  return classify(r, l.kind === 'image' ? 'image' : 'page');
}

// ---------- 主循环 ----------
const results = [];
const deferred = [];
let i = 0;
// 实际被请求的主机：Met 藏品页走 collectionapi，不受 www.metmuseum.org 网页限流暂停的影响
const effHost = (url) => { const u = new URL(url); return u.hostname === 'www.metmuseum.org' && /^\/art\/collection\/search\/\d+/.test(u.pathname) ? 'collectionapi.metmuseum.org' : u.hostname; };
async function runOne(l) {
  const host = effHost(l.url);
  const c = cache[l.url];
  if (c && c.result === 'ok' && Date.now() - Date.parse(c.at) < 7 * DAY) { results.push({ ...l, ...c, cached: true }); return; }
  const pu = pausedUntil.get(hostGroup(host)) || 0;
  if (pu > Date.now()) { deferred.push(l); return; }
  process.stdout.write(`[${++i}/${queue.length}] ${l.url.slice(0, 96)} … `);
  let out;
  try {
    out = await check(l);
  } catch (e) {
    const code = e?.cause?.code || e?.name || String(e);
    if (/ENOTFOUND/.test(code)) out = { result: 'dead', status: null, note: '域名不存在' };
    else {
      out = { result: 'blocked', status: null, note: /Timeout|AbortError/.test(code) ? '超时' : `连接失败（${code}）` };
      if (/ECONNRESET|Timeout|AbortError|UND_ERR_SOCKET/.test(code)) { pausedUntil.set(hostGroup(host), Date.now() + 5 * 60e3); console.log(`\n  ${host} 连接被重置或超时：该域名暂停 5 分钟`); }
    }
  }
  console.log(`${out.result}${out.status ? ' ' + out.status : ''}${out.note ? '（' + out.note + '）' : ''}`);
  // 等满 Retry-After 重试一次仍 429：该域名组暂停 30 分钟（配合 --no-wait 时剩余条目记 blocked），不再反复撞限流
  if (out.status === 429) { pausedUntil.set(hostGroup(host), Date.now() + 30 * 60e3); console.log(`  ${host} 重试后仍 429：该域名组暂停 30 分钟`); }
  const rec = { result: out.result, status: out.status ?? null, note: out.note || null, via: out.via || null, at: new Date().toISOString() };
  cache[l.url] = rec;
  saveCache();
  results.push({ ...l, ...rec });
}
// 接口批量确认：Commons imageinfo（一次 50 个文件）、IIIF info.json（每个标识符一次）
const fresh = (u) => { const c = cache[u]; return c && c.result === 'ok' && Date.now() - Date.parse(c.at) < 7 * DAY; };
const commonsFile = (u) => { const p = new URL(u).pathname.split('/'); const t = p.indexOf('thumb'); return decodeURIComponent(t >= 0 ? p[t + 3] : p[p.length - 1]); };
const cimgs = queue.filter((l) => l.kind === 'image' && new URL(l.url).hostname === 'upload.wikimedia.org' && !fresh(l.url));
const byFile = new Map();
for (const l of cimgs) { const f = commonsFile(l.url); if (!byFile.has(f)) byFile.set(f, []); byFile.get(f).push(l); }
const files = isSkipped('https://commons.wikimedia.org/') ? [] : [...byFile.keys()];
for (let k = 0; k < files.length; k += 50) {
  const batch = files.slice(k, k + 50);
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=size|mime|extmetadata&titles=${encodeURIComponent(batch.map((f) => `File:${f}`).join('|'))}`;
  process.stdout.write(`Commons imageinfo ${batch.length} 个文件 … `);
  try {
    const r = await request(api, 'GET');
    if (r.status !== 200) { console.log(`HTTP ${r.status}，这些文件改为逐条检查`); continue; }
    const j = await r.json();
    const norm = new Map((j.query?.normalized || []).map((x) => [x.to, x.from]));
    for (const pg of Object.values(j.query?.pages || {})) {
      const title = norm.get(pg.title) || pg.title;
      const f = title.replace(/^File:/, '');
      const ls = byFile.get(f) || byFile.get(f.replace(/ /g, '_')) || [];
      const rec = pg.missing !== undefined ? { result: 'dead', status: 404, note: 'Commons 文件不存在', via: 'commons-api' } : { result: 'ok', status: 200, note: pg.imageinfo?.[0]?.extmetadata?.LicenseShortName?.value || null, via: 'commons-api' };
      for (const l of ls) { cache[l.url] = { ...rec, at: new Date().toISOString() }; }
    }
    saveCache();
    console.log('完成');
  } catch (e) { console.log(`失败（${e?.cause?.code || e}），改为逐条检查`); }
}
const iiif = queue.filter((l) => l.kind === 'image' && /\/default\.jpg$/.test(l.url) && !fresh(l.url));
const byBase = new Map();
for (const l of iiif) { const b = l.url.replace(/\/[^/]+\/[^/]+\/[^/]+\/default\.jpg$/, ''); if (!byBase.has(b)) byBase.set(b, []); byBase.get(b).push(l); }
for (const [b, ls] of byBase) {
  process.stdout.write(`IIIF info.json ${b.slice(0, 70)} … `);
  try {
    const r = await request(`${b}/info.json`, 'GET');
    const rec = r.status === 200 ? { result: 'ok', status: 200, via: 'iiif-info' } : { ...classify(r, 'page'), via: 'iiif-info' };
    try { await r.body?.cancel(); } catch { /* ignore */ }
    console.log(rec.result);
    if (rec.result !== 'ok') continue; // 不通时逐条请求图片本身，再分类
    for (const l of ls) cache[l.url] = { ...rec, at: new Date().toISOString() };
    saveCache();
  } catch (e) { console.log(`失败（${e?.cause?.code || e}）`); }
}
for (const l of queue) {
  const c = cache[l.url];
  if (c && c.via && c.result === 'dead') { results.push({ ...l, ...c }); continue; }
  await runOne(l);
}
while (deferred.length) {
  const l = deferred.shift();
  const pu = pausedUntil.get(hostGroup(effHost(l.url))) || 0;
  if (pu > Date.now()) {
    if (NO_WAIT) { results.push({ ...l, result: 'blocked', status: null, note: '域名暂停中，未检查' }); continue; }
    console.log(`等待 ${Math.ceil((pu - Date.now()) / 1000)} 秒（域名暂停）…`);
    await sleep(pu - Date.now());
  }
  await runOne(l);
}

// 跳过的域名：只用 7 天内的 ok 缓存，其余记 skipped
for (const l of skippedLinks) {
  const c = cache[l.url];
  if (c && c.result === 'ok' && Date.now() - Date.parse(c.at) < 7 * DAY) results.push({ ...l, ...c, cached: true });
  else results.push({ ...l, result: 'skipped', status: null, note: `按 --skip 跳过，未检查` });
}

// ---------- browser_ok ----------
const bfile = arg('--browser-ok');
if (bfile) {
  let okSet = new Set();
  try {
    const j = JSON.parse(fs.readFileSync(path.resolve(bfile), 'utf8'));
    okSet = new Set((Array.isArray(j) ? j : []).map((x) => (typeof x === 'string' ? x : x.ok ? x.url : null)).filter(Boolean));
  } catch (e) { console.error(`读不了 ${bfile}：${e.message}`); }
  for (const r of results) if (r.result === 'blocked' && okSet.has(r.url)) { r.result = 'browser_ok'; cache[r.url] = { ...cache[r.url], result: 'browser_ok', at: new Date().toISOString() }; }
  saveCache();
}

// ---------- 报告 ----------
const n = (k) => results.filter((r) => r.result === k).length;
const lines = [];
lines.push('# 链接检查报告', '', `生成：${new Date().toISOString().slice(0, 16).replace('T', ' ')} · 脚本 scripts/linkcheck.mjs · UA「${UA}」`, '');
lines.push(`范围：${SAMPLE ? `样本试跑（每类 1 条，共 ${queue.length} 条）` : ONLY ? `只查 ${ONLY}` : `全部 ${queue.length} 条`}${LIMIT ? `，限 ${LIMIT} 条` : ''}。图片可达的最终结论以站内体检页 /about/check/ 为准。`, '');
lines.push('| 结果 | 条数 |', '| --- | --- |', `| ok | ${n('ok')} |`, `| dead | ${n('dead')} |`, `| blocked | ${n('blocked')} |`, `| browser_ok | ${n('browser_ok')} |`, ...(n('skipped') ? [`| skipped（--skip ${SKIP.join(',')}，未检查，不算通过） | ${n('skipped')} |`] : []), '');
if (MIN_GAP) lines.push(`速率：所有域名最小间隔 ${MIN_GAP} 毫秒（Commons 8.5 秒、台北故宫 3 秒照旧）。`, '');
lines.push(n('blocked') === 0 && n('dead') === 0 && n('skipped') === 0 ? '本次检查范围内没有 dead 与 blocked。' : '不能写“全部可达”：仍有 dead 或 blocked 条目，见下。', '');
if (n('dead')) { lines.push('## dead', ''); for (const r of results.filter((x) => x.result === 'dead')) lines.push(`- ${r.url}（${r.status ?? ''}${r.note ? ' ' + r.note : ''}）· ${[...r.refs].join('、')}`); lines.push(''); }
if (n('blocked')) { lines.push('## blocked：来源站拒绝自动访问，未能验证', ''); for (const r of results.filter((x) => x.result === 'blocked')) lines.push(`- ${r.url}（${r.status ?? ''}${r.note ? ' ' + r.note : ''}）· ${[...r.refs].join('、')}`); lines.push(''); }
lines.push('## 明细', '', '| 结果 | 状态 | 类型 | URL | 引用 |', '| --- | --- | --- | --- | --- |');
for (const r of results) lines.push(`| ${r.result}${r.cached ? '（缓存）' : ''} | ${r.status ?? ''}${r.via ? ' ' + r.via : ''} | ${r.kind} | ${r.url.replace(/\|/g, '%7C')} | ${[...r.refs].join('、')} |`);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, lines.join('\n') + '\n');
console.log(`\nok ${n('ok')} · dead ${n('dead')} · blocked ${n('blocked')} · browser_ok ${n('browser_ok')}${n('skipped') ? ` · skipped ${n('skipped')}` : ''} → ${path.relative(ROOT, OUT)}`);
process.exit(n('dead') ? 1 : 0);
