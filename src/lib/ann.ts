// 标注层（04 C-Stage 2）：SVG viewBox 0 0 1 1 + preserveAspectRatio="none"，线宽 non-scaling-stroke；
// 箭头头部、起点圆点、编号圆圈、色块用 HTML 绝对定位，避免被拉伸。颜色按类型固定。
import { esc } from './chapter';

export const ANN_COLOR: Record<string, string> = {
  gaze: '#FFD400', light: '#FFFFFF', structure: '#00D1FF', region: '#FF3EA5', swatch: '#FFFFFF',
};

const f = (n: number) => Math.round(n * 1000) / 1000;
const pct = (n: number) => `${f(n * 100)}%`;

function angleDeg(a: number[], b: number[], aspect: number) {
  // 像素空间角度：dy_px / dx_px = (dy / aspect) / dx
  return (Math.atan2((b[1] - a[1]) / aspect, b[0] - a[0]) * 180) / Math.PI;
}

export function renderAnnotations(anns: any[], aspect: number) {
  let svg = '';
  let marks = '';
  anns.forEach((a, i) => {
    const n = annNum(a, i);
    const c = ANN_COLOR[a.type] || '#FFD400';
    const id = esc(a.id);
    let start: number[] = [0, 0];
    if (a.type === 'gaze' || a.type === 'light' || a.type === 'structure') {
      const pts: number[][] = a.points || [];
      if (pts.length < 2) return;
      start = pts[0];
      const ps = pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' ');
      const closed = a.type === 'structure' && a.closed;
      const tag = closed ? 'polygon' : 'polyline';
      const dash = a.type === 'light' ? ' stroke-dasharray="7 5"' : '';
      const w = a.type === 'light' ? 3 : a.type === 'gaze' ? 2.5 : 1.75;
      svg += `<g class="a" data-a="${id}"><${tag} points="${ps}" fill="none" stroke="rgba(0,0,0,.75)" stroke-width="${w + 2}" stroke-linejoin="round" stroke-linecap="round"${dash}/><${tag} points="${ps}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash}/></g>`;
      if (a.type === 'gaze' || a.type === 'light') {
        const end = pts[pts.length - 1];
        const prev = pts[pts.length - 2];
        marks += `<span class="mk arrow" data-a="${id}" style="left:${pct(end[0])};top:${pct(end[1])};--c:${c};transform:rotate(${f(angleDeg(prev, end, aspect))}deg)"></span>`;
      }
      if (a.type === 'gaze') marks += `<span class="mk dot" data-a="${id}" style="left:${pct(start[0])};top:${pct(start[1])};--c:${c}"></span>`;
    } else if (a.type === 'region') {
      const [x, y, w, h] = a.box || [0, 0, 0, 0];
      start = [x, y];
      const shape = a.shape === 'ellipse'
        ? (s: string, sw: number) => `<ellipse cx="${f(x + w / 2)}" cy="${f(y + h / 2)}" rx="${f(w / 2)}" ry="${f(h / 2)}" fill="none" stroke="${s}" stroke-width="${sw}"/>`
        : (s: string, sw: number) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="none" stroke="${s}" stroke-width="${sw}"/>`;
      svg += `<g class="a" data-a="${id}">${shape('rgba(0,0,0,.75)', 4)}${shape(c, 2)}</g>`;
      if (a.shape === 'ellipse') start = [x + w * 0.146, y + h * 0.146];
    } else if (a.type === 'swatch') {
      const [x, y] = a.point || [0, 0];
      start = [x, y];
      const hex = /^#[0-9A-Fa-f]{6}$/.test(a.hex) ? a.hex : '#888888';
      marks += `<span class="mk swatch" data-a="${id}" style="left:${pct(x)};top:${pct(y)};background:${hex}"><i></i></span>`;
      svg += `<g class="a" data-a="${id}"></g>`;
      // 编号放在色块左上
      marks += `<span class="mk badge" data-a="${id}" style="left:calc(${pct(x)} - 16px);top:calc(${pct(y)} - 16px)">${n}</span>`;
      return;
    }
    marks += `<span class="mk badge" data-a="${id}" style="left:${pct(start[0])};top:${pct(start[1])}">${n}</span>`;
  });
  return { svg, marks };
}

export function annNum(a: any, i: number) {
  const m = /^a(\d+)$/.exec(a?.id || '');
  return m ? Number(m[1]) : i + 1;
}

export function annSwatchColor(a: any) {
  return a.type === 'swatch' ? a.hex : ANN_COLOR[a.type];
}

export function filterAnns(note: any, show?: string | null) {
  const list: any[] = note?.annotations || [];
  if (!show) return list;
  const keep = show.split(',').map((s) => s.trim());
  return list.filter((a) => keep.includes(a.id));
}
