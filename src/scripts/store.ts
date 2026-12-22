// 个人数据（schema 第 7 节）：localStorage 单键 vt:data，带版本与迁移；所有读写包 try/catch。
// 写入一律“读—改—写”：每次写前重新读取，只改动本次涉及的条目，避免多标签页互相覆盖。

export const KEY = 'vt:data';
export const VERSION = 1;
export const MAX_TEXT = 2000;

export type Data = {
  app: 'visual-taste'; version: number; created_at: string; updated_at: string;
  meta: { last_export_at: string | null; records_since_export: number };
  favorites: Record<string, any>; answers: Record<string, any>; tasks: Record<string, any>;
  progress: Record<string, any>; last_position: any; prefs: { theme: string; annotations: boolean };
  [k: string]: any;
};

const now = () => new Date().toISOString();

export function empty(): Data {
  const t = now();
  return {
    app: 'visual-taste', version: VERSION, created_at: t, updated_at: t,
    meta: { last_export_at: null, records_since_export: 0 },
    favorites: {}, answers: {}, tasks: {}, progress: {}, last_position: null,
    prefs: { theme: 'system', annotations: true },
  };
}

// 迁移函数：migrate[v] 把 v 版升到 v+1。v1 为空，预留。
export const migrate: Record<number, (d: any) => any> = {};

export function normalize(d: any): Data {
  const e = empty();
  const out: Data = { ...e, ...d };
  out.meta = { ...e.meta, ...(d.meta || {}) };
  out.prefs = { ...e.prefs, ...(d.prefs || {}) };
  for (const k of ['favorites', 'answers', 'tasks', 'progress'] as const) out[k] = d[k] && typeof d[k] === 'object' ? d[k] : {};
  return out;
}

let memory: Data | null = null;
let ok = true;
let warned = false;
const listeners: ((ok: boolean) => void)[] = [];
export const onStorageFail = (fn: (ok: boolean) => void) => listeners.push(fn);
export const storageOk = () => ok;

function fail() {
  ok = false;
  if (!warned) { warned = true; listeners.forEach((f) => f(false)); }
}

export function read(): Data {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    fail();
    return (memory ||= empty());
  }
  if (!raw) return memory && !ok ? memory : (memory = empty());
  try {
    let d = JSON.parse(raw);
    if (!d || d.app !== 'visual-taste') throw new Error('bad');
    for (let v = d.version || 1; v < VERSION; v++) if (migrate[v]) d = migrate[v](d);
    d.version = Math.max(d.version || 1, VERSION);
    memory = normalize(d);
    return memory;
  } catch {
    // JSON 损坏：原字符串另存后重置，不静默丢数据
    try { localStorage.setItem(`${KEY}:corrupt-${Date.now()}`, raw); localStorage.removeItem(KEY); } catch { fail(); }
    memory = empty();
    return memory;
  }
}

function write(d: Data) {
  d.updated_at = now();
  memory = d;
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
    return true;
  } catch {
    fail();
    return false;
  }
}

/** 读—改—写。record=true 时 meta.records_since_export 加一（收藏、作答、任务的新增或修改）。 */
export function update(fn: (d: Data) => void, { record = false } = {}) {
  const d = read();
  fn(d);
  if (record) d.meta.records_since_export = (d.meta.records_since_export || 0) + 1;
  write(d);
  return d;
}

export function clip(s: string): { text: string; cut: boolean } {
  const t = String(s ?? '');
  return t.length > MAX_TEXT ? { text: t.slice(0, MAX_TEXT), cut: true } : { text: t, cut: false };
}

export function cleanTags(tags: string[]): string[] {
  const out: string[] = [];
  for (const t of tags) {
    const v = String(t).trim().slice(0, 20);
    if (v && !out.includes(v)) out.push(v);
  }
  return out;
}

export function countRecords(d: Data) {
  const fav = Object.values(d.favorites).filter((f: any) => !f.deleted).length;
  return { fav, ans: Object.keys(d.answers).length, tasks: Object.keys(d.tasks).length, total: fav + Object.keys(d.answers).length + Object.keys(d.tasks).length };
}

/** 备份提醒条件（schema 7.2 meta） */
export function nudgeCount(d: Data): number {
  const n = d.meta.records_since_export || 0;
  if (!d.meta.last_export_at) {
    const total = countRecords(d).total;
    return total >= 5 ? Math.max(n, total) : 0;
  }
  const days = (Date.now() - Date.parse(d.meta.last_export_at)) / 864e5;
  return days > 7 && n >= 5 ? n : 0;
}

export function exportPayload(): string {
  const d = read();
  return JSON.stringify({ ...d, exported_at: now() }, null, 2);
}

export function markExported() {
  update((d) => { d.meta.last_export_at = now(); d.meta.records_since_export = 0; });
}

export type ImportResult = { ok: true; fav: number; ans: number; tasks: number } | { ok: false; error: string };

export function importData(text: string, mode: 'merge' | 'replace'): ImportResult {
  let inc: any;
  try { inc = JSON.parse(text); } catch { return { ok: false, error: '无法解析：这不是有效的 JSON。现有数据没有改动。' }; }
  if (!inc || inc.app !== 'visual-taste') return { ok: false, error: '这不是本站导出的文件（app 字段不是 visual-taste）。现有数据没有改动。' };
  const v = Number(inc.version || 0);
  if (v > VERSION) return { ok: false, error: '这份备份来自更新版本的网站，请先更新网站再导入。' };
  for (let i = v || 1; i < VERSION; i++) if (migrate[i]) inc = migrate[i](inc);
  inc = normalize(inc);
  delete inc.exported_at;
  const cnt = { fav: Object.keys(inc.favorites).length, ans: Object.keys(inc.answers).length, tasks: Object.keys(inc.tasks).length };
  if (mode === 'replace') {
    try {
      const cur = localStorage.getItem(KEY);
      if (cur) localStorage.setItem(`${KEY}:backup-${Date.now()}`, cur);
    } catch { /* 写失败由下面的 write 报告 */ }
    const d = { ...inc, prefs: read().prefs };
    if (!write(d)) return { ok: false, error: '浏览器无法保存记录。' };
    return { ok: true, ...cnt };
  }
  const newer = (a: any, b: any) => (Date.parse(a?.updated_at || 0) || 0) >= (Date.parse(b?.updated_at || 0) || 0);
  update((d) => {
    for (const [id, f] of Object.entries<any>(inc.favorites)) {
      const mine = d.favorites[id];
      if (!mine) { d.favorites[id] = f; continue; }
      const win = newer(f, mine) ? f : mine;
      const lose = win === f ? mine : f;
      const tags = win.deleted ? win.tags || [] : cleanTags([...(win.tags || []), ...(lose.deleted ? [] : lose.tags || [])]);
      d.favorites[id] = { ...win, tags };
    }
    for (const k of ['answers', 'tasks'] as const) {
      for (const [id, x] of Object.entries<any>(inc[k])) {
        if (!d[k][id] || newer(x, d[k][id])) d[k][id] = x;
      }
    }
    for (const [id, p] of Object.entries<any>(inc.progress)) {
      const mine = d.progress[id];
      if (!mine || (Date.parse(p.visited_at || 0) || 0) > (Date.parse(mine.visited_at || 0) || 0)) d.progress[id] = p;
    }
    if (inc.last_position && (!d.last_position || (Date.parse(inc.last_position.at || 0) || 0) > (Date.parse(d.last_position.at || 0) || 0))) d.last_position = inc.last_position;
  });
  return { ok: true, ...cnt };
}

export function clearAll() {
  try { localStorage.removeItem(KEY); } catch { fail(); }
  memory = empty();
}

export function persist() {
  try { (navigator as any).storage?.persist?.().catch(() => {}); } catch { /* 无则跳过 */ }
}

// 启动时探测一次可写性
export function probe() {
  try {
    const k = `${KEY}:probe`;
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
  } catch {
    fail();
  }
}
