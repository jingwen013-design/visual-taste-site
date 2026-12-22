export function licenseLabel(L: any): string {
  switch (L?.code) {
    case 'PD': return '公有领域';
    case 'CC0': return 'CC0';
    case 'CC-BY': return `CC BY${L.version ? ' ' + L.version : ''}`;
    case 'CC-BY-SA': return `CC BY-SA${L.version ? ' ' + L.version : ''}`;
    case 'free-embed': return L.note || '免费许可';
    case 'copyrighted': return '版权期内 · 仅链接';
    default: return '许可未载';
  }
}

const HOSTS: [RegExp, string][] = [
  [/commons\.wikimedia\.org/, 'Wikimedia Commons'],
  [/metmuseum\.org/, '大都会艺术博物馆'],
  [/rijksmuseum\.nl/, '荷兰国立博物馆'],
  [/clevelandart\.org/, '克利夫兰艺术博物馆'],
  [/nga\.gov/, '美国国家美术馆'],
  [/getty\.edu/, '盖蒂'],
  [/npm\.gov\.tw/, '台北故宫'],
  [/si\.edu/, '史密森尼学会'],
  [/unsplash\.com/, 'Unsplash'],
  [/wikipedia\.org/, '维基百科'],
];
export function sourceLabel(u: string): string {
  if (!u) return '来源';
  for (const [re, n] of HOSTS) if (re.test(u)) return `来源：${n}`;
  try { return `来源：${new URL(u).hostname.replace(/^www\./, '')}`; } catch { return '来源'; }
}
