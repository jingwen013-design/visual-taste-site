// parseChapter（schema 8.4，强制实现方式）：对原始文本按行处理，按固定 ## 切段；
// 块级短代码交给 Astro 组件；其余文本先替换行内短代码，再交给 Markdown 处理器（无 smartypants），并给根相对站内链接补 BASE_URL。
import { Marked } from 'marked';
import { parseStructure, INLINE_RE } from './chapter-core.mjs';
import { url, workUrl } from './url';
import { workById, termById, chapterById, usedTermIds, LENIENT } from './data';

export const esc = (s: unknown) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const md = new Marked({ gfm: true, breaks: false, async: false });
md.use({
  renderer: {
    link(this: any, { href, title, tokens }: any) {
      const text = this.parser.parseInline(tokens);
      const t = title ? ` title="${esc(title)}"` : '';
      if (/^https?:\/\//.test(href)) return `<a href="${esc(href)}"${t} target="_blank" rel="noopener">${text}<span class="ext" aria-hidden="true">↗</span></a>`;
      if (href.startsWith('/')) return `<a href="${esc(url(href))}"${t}>${text}</a>`;
      return `<a href="${esc(href)}"${t}>${text}</a>`;
    },
    table(this: any, token: any) {
      const heads = token.header.map((c: any) => this.parser.parseInline(c.tokens));
      const plainHeads = token.header.map((c: any) => c.text.replace(/[*_`]/g, ''));
      let h = '<div class="vt-table"><table><thead><tr>' + heads.map((x: string) => `<th>${x}</th>`).join('') + '</tr></thead><tbody>';
      for (const row of token.rows) {
        h += '<tr>' + row.map((c: any, i: number) => `<td data-label="${esc(plainHeads[i] || '')}">${this.parser.parseInline(c.tokens)}</td>`).join('') + '</tr>';
      }
      return h + '</tbody></table></div>';
    },
  },
});

export type Block =
  | { type: 'md'; html: string }
  | { type: 'bridge'; html: string }
  | { type: 'shortcode'; name: string; args: { pos: string[]; kv: Record<string, string> }; raw: string; line: number };

export type Section = { title: string | null; anchor: string; kind: string; blocks: Block[] };

function missing(label: string) {
  if (!LENIENT) throw new Error(`parseChapter：${label}`);
  return `<span class="vt-missing" title="开发期 lenient 构建：${esc(label)}">［${esc(label)}］</span>`;
}

/** 行内短代码 → HTML 字符串 */
export function renderInline(src: string, chapterId: string | null): string {
  // 跳过行内代码
  return src.split(/(`[^`]*`)/).map((part) => (part.startsWith('`') ? part : part.replace(INLINE_RE, (_m, name, idRaw, text) => {
    const id = String(idRaw).trim();
    if (name === 'term') {
      const g = termById.get(id);
      if (!g) return missing(`术语 ${id} 不存在`);
      usedTermIds.add(id);
      const label = text || g.zh;
      return `<button type="button" class="term" data-term="${esc(id)}" data-zh="${esc(g.zh)}" data-en="${esc(g.en || '')}" data-short="${esc(g.short)}" aria-expanded="false">${esc(label)}</button>`;
    }
    if (name === 'worklink') {
      const w = workById.get(id);
      if (!w) return missing(`作品 ${id} 不存在`);
      return `<a href="${esc(workUrl(id, chapterId || undefined))}">${esc(text || w.title.zh)}</a>`;
    }
    if (name === 'ch') {
      const c = chapterById.get(id);
      if (!c) return missing(`章节 ${id} 不存在`);
      const label = text || `${c.id} ${c.title}`;
      if (!c.available) return `<span class="ch-pending" title="这一章还在写">${esc(label)}</span>`;
      return `<a href="${esc(url(`${c.dir}/${c.slug}/`))}">${esc(label)}</a>`;
    }
    return _m;
  }))).join('');
}

/** MD 文本字段（精讲、解析、参考分析等，schema 1.4 标 MD 的字段） */
export function renderMd(src: string | null | undefined, chapterId: string | null, inline = false): string {
  if (!src) return '';
  const s = renderInline(src, chapterId);
  return inline ? (md.parseInline(s) as string) : (md.parse(s) as string);
}

export function parseChapter(raw: string, chapterId: string) {
  const st = parseStructure(raw);
  if (st.errors.length && !LENIENT) {
    throw new Error(`parseChapter ${chapterId}：\n` + st.errors.map((e: any) => `  ${e.line ?? ''} ${e.msg}`).join('\n'));
  }
  const sections: Section[] = st.sections.map((s: any) => ({
    title: s.title,
    anchor: s.anchor,
    kind: s.kind,
    blocks: s.blocks.map((b: any): Block => {
      if (b.type === 'md') return { type: 'md', html: renderMd(b.source, chapterId) };
      if (b.type === 'bridge') return { type: 'bridge', html: renderMd(b.source, chapterId) };
      return b;
    }),
  }));
  return { fm: st.fm, sections, words: st.words, errors: st.errors };
}
