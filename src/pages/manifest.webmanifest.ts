import { url } from '../lib/url';
export function GET() {
  const m = {
    name: '视觉审美训练站', short_name: '视觉审美', lang: 'zh-CN', display: 'standalone',
    start_url: url(''), scope: url(''), background_color: '#FAFAFA', theme_color: '#FAFAFA',
    icons: [
      { src: url('favicon.svg'), sizes: 'any', type: 'image/svg+xml' },
      { src: url('icon-192.png'), sizes: '192x192', type: 'image/png' },
      { src: url('icon-512.png'), sizes: '512x512', type: 'image/png' },
    ],
  };
  return new Response(JSON.stringify(m, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
}
