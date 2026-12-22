// @ts-check
import { defineConfig } from 'astro/config';

// base 由环境变量控制（05-deploy 1.1）：本地默认根路径，GitHub Pages 构建时为 /<repo>/
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  vite: { server: { fs: { allow: ['.'] } } },
});
