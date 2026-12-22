// 站内路径一律经 url()：对 BASE_URL 末尾斜杠与参数开头斜杠归一，保证恰好一个 /（05-deploy 1.1）。
export const BASE: string = (() => {
  const b = import.meta.env.BASE_URL || '/';
  return b.endsWith('/') ? b : b + '/';
})();

export function url(p = ''): string {
  if (/^(https?:)?\/\//.test(p) || p.startsWith('#') || p.startsWith('mailto:')) return p;
  const clean = p.replace(/^\/+/, '');
  return BASE + clean;
}

export const chapterUrl = (c: { dir: string; slug: string }) => url(`${c.dir}/${c.slug}/`);
export const workUrl = (id: string, from?: string) => url(`works/${id}/`) + (from ? `?from=${from}` : '');
