# 视觉审美训练站

一个训练眼睛的练习站：大量地看、比较、说出理由、动手拍。纯静态网站（Astro + Pagefind），作品图片全部远程引用，个人记录只存在浏览器本地。

规格与定稿文档：`VISUAL_TASTE_SPEC.md`、`DECISIONS.md`、`docs/phase0/03-schema.md`、`docs/phase0/04-templates.md`、`docs/phase0/05-deploy.md`。

## 线上地址

<https://jingwen013-design.github.io/visual-taste-site/>（GitHub Pages，公开仓库 `jingwen013-design/visual-taste-site`；每页带 `noindex`，推送 `main` 自动发布）

## 本地打开

需要 Node 24 或更新（`.nvmrc` 写的是 24）。

```bash
npm ci              # 第一次或依赖变了时
npm run build       # 严格合并数据 → 构建 → 生成全文索引，产物在 dist/
npm run preview     # 等同 npx serve dist -l 3000
```

浏览器打开 <http://localhost:3000/>。也可以直接 `npx serve dist`。

开发期数据还没交齐、合并会失败时，用宽松模式先把站点搭起来（失败降为警告，缺的条目在页面上显示占位）：

```bash
npm run build:lenient
```

模拟线上子路径（GitHub Pages 项目站点挂在 `/<仓库名>/` 下）：

```bash
npm run build:pages                       # 默认 SITE_BASE=/visual-taste/；别的仓库名：SITE_BASE=/名字/ npm run build:pages
mkdir -p /tmp/vt-sub && ln -sfn "$PWD/dist" /tmp/vt-sub/visual-taste
npx serve /tmp/vt-sub                     # 打开 http://localhost:3000/visual-taste/
```

两种 base 是两次不同的构建：本地验收 `/` 构建，线上验收子路径构建。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run data:merge` | 把 `data/_parts/**/` 合并成 `data/works.json` 等五个文件（schema 第 11 节）。冲突或缺失引用一律失败；`-- --lenient` 降为警告 |
| `npm run build` | `data:merge`（严格）→ `astro build` → `pagefind --site dist` |
| `npm run build:lenient` | 同上，但合并与页面渲染遇到缺失只警告 |
| `npm run build:pages` | 带子路径的构建（`SITE_BASE`，默认 `/visual-taste/`） |
| `npm run check` | 构建期校验（schema 第 9 节全部失败项与警告项），写出 `docs/BUILD-REPORT.md` 与 `docs/BUILD-ISSUES.md`；有失败退出码 1。对已构建的 `dist/` 做产物扫描，子路径校验要在 `build:pages` 之后跑 |
| `npm run check:lenient` | 只出报告，不因失败退出 |
| `npm run linkcheck` | 外链检查，结果分 ok / dead / blocked / browser_ok，写 `docs/LINKCHECK-REPORT.md`；按来源站速率规则串行，全量很慢。试跑：`npm run linkcheck -- --sample 4` |
| `npm run preview` | 本地起静态服务看 `dist/` |

图片能否显示以站内体检页 `/about/check/` 为准（在真实浏览器里逐张加载三档图，结果可复制为 JSON；可交给 `npm run linkcheck -- --browser-ok 结果.json` 把 blocked 记为 browser_ok）。

## 部署到 GitHub Pages

已于 2026-12-23 部署，下面第 1、2 步已完成；改动后推送 `main` 即可更新线上。换仓库重新部署时照做：

1. 在 GitHub 新建**公开**仓库（建议名 `visual-taste`），把本仓库推上去（`main` 分支）。
2. 仓库 **Settings › Pages › Build and deployment › Source** 选 **GitHub Actions**。
3. 之后每次推送 `main`，`.github/workflows/deploy.yml` 自动：安装依赖 → `npm run build`（`SITE_BASE=/<仓库名>/`）→ 在同一份产物上 `npm run check` → 发布。校验失败不会发布。
4. 站点地址：`https://<用户名>.github.io/<仓库名>/`。每页带 `noindex`，不加统计，不宣传。

换成自定义域名或 Cloudflare Pages（根路径）时，不设 `SITE_BASE` 即可，代码不用改。登录、授权、开 Pages 等步骤由仓库所有者本人操作（见 `docs/phase0/05-deploy.md` 第 2 节）。

## 目录

```
content/        各章正文 Markdown（固定 H2 段落 + 短代码）
data/_parts/    生产期数据分片（真源）；data/*.json 是合并结果，不手改
assets/svg/     自绘示意图（构建时内联）
src/lib/        chapter-core.mjs（结构解析）、chapter.ts（parseChapter 渲染）、data.ts、toc.mjs、url.ts
src/components/ 页面组件（C-Stage、C-Compare、C-Edit……）
src/scripts/    客户端脚本：store.ts（localStorage）、app.ts、ex.ts、pages.ts
scripts/        merge-data.mjs、check.mjs、linkcheck.mjs
```

本站文字内容保留所有权利（见 `LICENSE`）；作品图片按各自许可远程引用。
