// 自建搜索索引（04 T-SEARCH，M13）：章节、作品（含作者）、术语。路径经 url()。
import { chapters, works, glossary, creatorLine } from '../lib/data';
import { url, chapterUrl } from '../lib/url';
export function GET() {
  const items: any[] = [];
  for (const c of chapters) if (c.available) items.push({ k: 'chapter', t: `${c.id} ${c.title}`, s: [c.title, c.title_en, c.summary, c.id].filter(Boolean), sub: c.summary || '', u: chapterUrl(c) });
  for (const w of works) {
    const cr = (w.creators || []).flatMap((x: any) => [x.zh, x.en]).filter(Boolean);
    items.push({ k: 'work', t: w.title.zh + (w.part_label ? ` · ${w.part_label}` : ''), s: [w.id, w.title.zh, w.title.en, w.title.original, ...cr, w.summary, w.part_label].filter(Boolean), sub: `${creatorLine(w)} · ${w.date?.display || ''}`, u: url(`works/${w.id}/`) });
  }
  for (const g of glossary) items.push({ k: 'term', t: g.zh, en: g.en, s: [g.zh, g.en, ...(g.aliases || []), g.short].filter(Boolean), sub: g.short, u: url(`glossary/#${g.id}`) });
  return new Response(JSON.stringify({ v: 1, items }), { headers: { 'Content-Type': 'application/json' } });
}
