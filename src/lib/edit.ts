// 改一处的统一实现（schema 3.3、04 C-Edit）：纯 CSS，不读像素、不用 SVG 滤镜。
// <img> 滤镜串固定为 brightness(b × 补偿) contrast(c) saturate(s)；色温由 mix-blend-mode: multiply 色层完成。

export type Values = { brightness?: number; contrast?: number; saturation?: number; temperature?: number };

export function tempK(v = 0) {
  return (Math.abs(v) / 100) * 0.3;
}

export function filterCss(v: Values): string {
  const b = (v.brightness ?? 100) / 100;
  const c = (v.contrast ?? 100) / 100;
  const s = (v.saturation ?? 100) / 100;
  const comp = 1 + 0.45 * tempK(v.temperature ?? 0);
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return `brightness(${r(b * comp)}) contrast(${r(c)}) saturate(${r(s)})`;
}

/** 色温色层：返回 { display, background, opacity, blend } */
export function tempLayer(v = 0, blendOk = true) {
  if (!v) return { display: 'none', background: 'transparent', opacity: '1', blend: 'multiply' };
  const k = tempK(v);
  if (!blendOk) {
    return { display: 'block', background: v > 0 ? '#ff9a3c' : '#3c8cff', opacity: String(Math.round(k * 0.5 * 1000) / 1000), blend: 'normal' };
  }
  const R = (n: number) => Math.round(n);
  const bg = v > 0 ? `rgb(255, ${R(255 * (1 - 0.35 * k))}, ${R(255 * (1 - k))})` : `rgb(${R(255 * (1 - k))}, ${R(255 * (1 - 0.35 * k))}, 255)`;
  return { display: 'block', background: bg, opacity: '1', blend: 'multiply' };
}

/** 取景框几何：返回图片在取景容器内的 width/left/top 百分比（相对容器宽、高）。 */
export function frameGeom(aspect: number, frame: { aspect: number; size: number }, center: [number, number]) {
  let size = frame.size;
  let fh = (size * aspect) / frame.aspect; // 取景框高占原图高的比例
  if (fh > 1) { fh = 1; size = frame.aspect / aspect; }
  const cx = clamp(center[0], size / 2, 1 - size / 2);
  const cy = clamp(center[1], fh / 2, 1 - fh / 2);
  return {
    size, fh, cx, cy,
    width: (1 / size) * 100,
    left: (-(cx - size / 2) / size) * 100,
    top: (-(cy - fh / 2) / fh) * 100,
  };
}

/** 静态裁切（compare.options[].view.crop = [x,y,w,h]） */
export function cropGeom(aspect: number, crop: number[]) {
  const [x, y, w, h] = crop;
  return { aspect: (w / h) * aspect, width: 100 / w, left: (-x / w) * 100, top: (-y / h) * 100 };
}

export function clamp(n: number, a: number, b: number) {
  return a > b ? (a + b) / 2 : Math.min(b, Math.max(a, n));
}
