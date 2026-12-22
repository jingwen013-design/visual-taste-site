// 全站章节目录（docs/phase0/02-toc.md）。章号、slug、部分目录是定稿；标题以正文 frontmatter 为准，这里是正文未落盘时的占位。
export const PARTS = [
  { part: 1, dir: 'see', name: '怎么看', en: 'How to Look', template: 'see',
    intro: '先建立一套方法：第一眼感受、描述、分析、判断。再给描述配一套够用的词，从你熟悉的书法出发，把“好”和“喜欢”分开。' },
  { part: 2, dir: 'language', name: '视觉语言', en: 'Visual Language', template: 'lang',
    intro: '全站的主干。构图、光影、色彩、形与空间、线条、质感、版式、时间，每个要素都用七个领域的作品来讲。每章先看、再讲、再比较、再动手。' },
  { part: 3, dir: 'styles', name: '风格与脉络', en: 'Styles and Lineages', template: 'style',
    intro: '每种风格都在解决一个视觉问题。这一部分不讲流水账，只问：它在回应什么，它怎样解决，看它时该注意什么。' },
  { part: 4, dir: 'fields', name: '领域专题', en: 'Fields', template: 'style',
    intro: '七个领域各有别处没有的看法：照片的焦段，绘画的尺幅，海报的任务，电影的调度，建筑的尺度，服装的廓形，书画的笔墨。' },
  { part: 5, dir: 'out', name: '去现场看', en: 'Out in the World', template: 'out',
    intro: '把眼睛带出屏幕：看展、看电影、逛城市，以及值得常去的博物馆、片单与书单。' },
];

export const CHAPTERS = [
  ['1.1', 'four-steps', '看的四步'],
  ['1.2', 'vocabulary', '描述画面的词汇'],
  ['1.3', 'from-calligraphy', '从书法出发'],
  ['1.4', 'good-vs-like', '好与喜欢'],
  ['2.1', 'composition', '构图与视线'],
  ['2.2', 'light', '光影'],
  ['2.3', 'color', '色彩'],
  ['2.4', 'form-space', '形与空间'],
  ['2.5', 'line-rhythm', '线条与节奏'],
  ['2.6', 'texture-material', '质感与材料'],
  ['2.7', 'type-layout', '字体与版式'],
  ['2.8', 'time-motion', '时间与运动'],
  ['3.1', 'western-painting', '西方绘画主线'],
  ['3.2', 'chinese-art-history', '中国书画'],
  ['3.3', 'photo-history', '摄影史'],
  ['3.4', 'modern-design', '现代设计'],
  ['3.5', 'film-history', '电影影像'],
  ['3.6', 'architecture-history', '建筑'],
  ['3.7', 'fashion-history', '服装'],
  ['4.1', 'photography', '摄影'],
  ['4.2', 'painting', '绘画'],
  ['4.3', 'graphic-design', '平面设计'],
  ['4.4', 'film', '电影'],
  ['4.5', 'architecture', '建筑'],
  ['4.6', 'fashion', '服装'],
  ['4.7', 'chinese-art', '中国书画'],
  ['5.1', 'exhibitions', '看展指南'],
  ['5.2', 'watching-films', '看电影时留意什么'],
  ['5.3', 'city-walks', '逛城市看建筑'],
  ['5.4', 'museums', '博物馆与线上馆藏'],
  ['5.5', 'lists', '片单与书单'],
].map(([id, slug, title]) => {
  const part = Number(id.split('.')[0]);
  const p = PARTS[part - 1];
  return { id, slug, title, part, dir: p.dir, template: p.template, order: Number(id.split('.')[1]) };
});

export const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));

export function chapterNum(id) {
  const [a, b] = String(id).split('.').map(Number);
  return a * 100 + b;
}
export const byChapter = (a, b) => chapterNum(a) - chapterNum(b);

// 固定 H2（schema 8.3）
export const SECTIONS = {
  see: [['示范', 'demo'], ['图例', 'figures'], ['小练习', 'practice']],
  lang: [['先看再讲', 'look-first'], ['概念', 'concepts'], ['跨领域精讲', 'lecture'], ['对比练习', 'compare'],
    ['改一处', 'edit'], ['陌生作品分析', 'analysis'], ['拍摄任务', 'tasks'], ['视频与延伸', 'more']],
  style: [['在解决什么问题', 'problem'], ['看它时注意什么', 'checklist'], ['代表作品', 'works'], ['辨认练习', 'identify'], ['视频与延伸', 'more']],
  out: null,
};

// 段落 → appearances.section（schema 2.5 / 11.3）
export function sectionKind(template, title) {
  if (template === 'out') return 'out';
  switch (title) {
    case '示范': return 'demo';
    case '概念': case '图例': return 'figure';
    case '先看再讲': return 'look_first';
    case '跨领域精讲': return 'lecture';
    case '代表作品': return 'representative';
    default: return 'figure';
  }
}

export const FIELDS = [
  ['photography', '摄影'], ['painting', '绘画'], ['graphic_design', '平面设计'], ['film', '电影'],
  ['architecture', '建筑'], ['fashion', '服装'], ['chinese_art', '中国书画'],
];
export const FIELD_ZH = Object.fromEntries(FIELDS);

export const ELEMENTS = [
  ['composition', '构图与视线', '2.1'], ['light', '光影', '2.2'], ['color', '色彩', '2.3'], ['form_space', '形与空间', '2.4'],
  ['line_rhythm', '线条与节奏', '2.5'], ['texture', '质感与材料', '2.6'], ['typography', '字体与版式', '2.7'], ['time_motion', '时间与运动', '2.8'],
];
export const ELEMENT_ZH = Object.fromEntries(ELEMENTS.map(([k, z]) => [k, z]));
export const ELEMENT_BY_CHAPTER = Object.fromEntries(ELEMENTS.map(([k, , c]) => [c, k]));

export const ERAS = [
  ['pre1400', '1400 年以前', -1e9, 1399], ['1400s-1500s', '15–16 世纪', 1400, 1599], ['1600s-1700s', '17–18 世纪', 1600, 1799],
  ['1800s', '19 世纪', 1800, 1899], ['1900-1945', '1900–1945', 1900, 1945], ['1946-1999', '1946–1999', 1946, 1999], ['2000-', '2000 年以后', 2000, 1e9],
];
export function eraOf(start) {
  for (const [k, , a, b] of ERAS) if (start >= a && start <= b) return k;
  return null;
}

export const SECTION_ZH = {
  demo: '示范', figure: '图例', look_first: '先看再讲', lecture: '精讲', compare: '对比练习', edit: '改一处',
  analysis: '陌生作品分析', task: '拍摄任务示例', representative: '代表作', identify: '辨认练习', out: '去现场看',
};
