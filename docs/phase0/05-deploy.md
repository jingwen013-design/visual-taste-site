# 阶段 0 · 部署方案

**v1.1 定稿（2026-11-25），此后不再改结构。** v1.1 补入架构评审 M9、M13、M14、M15、M16 涉及部署与验收的定案。**推荐方案已按用户指定改为 GitHub Pages**，覆盖 `00-decisions.md` 第一节假设 3 中的"Cloudflare Pages + 私有仓库"（Cloudflare 降为备选，见第 4 节）。凡标"核实于 2026-11-25"的条款均在当天查过官方文档；平台条款会变，阶段 3 上线前再看一次。

---

## 1. 推荐方案：GitHub Pages + 公开仓库 + GitHub Actions

| 项 | 取值 |
| --- | --- |
| 仓库 | GitHub **公开**仓库（免费版 Pages 只支持公开仓库，见第 3 节），建议名 `visual-taste` |
| 站点地址 | 项目站点 `https://<user>.github.io/<repo>/`（带子路径） |
| 构建 | Astro 静态输出，`npm run build` = `npm run data:merge && astro build && pagefind --site dist`；`npm run check` 同样先跑 `npm run data:merge`（schema 第 11 节） |
| 输出目录 | `dist/`，**不提交**（`.gitignore` 写 `dist/`、`node_modules/`、`.astro/`、`.linkcheck-cache.json`） |
| Node | 24（LTS）；`.nvmrc` 与 `package.json` 的 `engines` 写同一值。搭骨架时以 Astro 当时 `engines` 要求为准 |
| 发布 | `.github/workflows/deploy.yml`，推送 `main` 自动构建并发布；Settings › Pages 的 Source 选 **GitHub Actions** |

### 1.1 子路径（base）：一处配置，处处兼容

项目站点挂在 `/<repo>/` 下，本地预览却在根路径。用**环境变量**切换，代码里不写死任何路径：

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
const base = process.env.SITE_BASE || '/';              // 本地默认根路径
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base,                                                  // CI 中为 '/<repo>/'
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
```

- **本地**：不设变量，`npm run build && npx serve dist` 在 `http://localhost:3000/` 根路径可用（阶段 3 验收项）。要在本地模拟线上子路径：`SITE_BASE=/visual-taste/ npm run build`，再用 `npx serve` 起一个上层目录并把 `dist` 放在 `visual-taste/` 下访问。
- **CI**：workflow 里由 GitHub 上下文自动生成，用户不用手填：
  `SITE_URL: https://${{ github.repository_owner }}.github.io`，`SITE_BASE: /${{ github.event.repository.name }}/`。
- **内部链接一律经过一个 `url()` 帮手**：`url('language/light/') → BASE_URL + 'language/light/'`。**`url()` 要对 `BASE_URL` 末尾有无斜杠、参数开头有无斜杠做归一**（保证恰好一个 `/`）。适用于：页面模板里的 `<a>`、短代码 `{{ch}}` `{{worklink}}` 的渲染（`parseChapter` 里同样调用它）、资源路径（`assets/svg`、favicon、`search-index.json`、`manifest.webmanifest`）、`404.astro` 里的回首页链接。正文 Markdown 中作者手写的站内链接用根相对写法（`/language/light/`），**由 `parseChapter` 在把 `md` 块转 HTML 时统一补 base**（schema 8.4；不用 remark 插件，Astro 自带 Markdown 渲染不用）。
- 加 `src/pages/404.astro`（GitHub Pages 会用 `dist/404.html`）。
- **localStorage 中的路径不带 base**（`last_position.path` 存 `/language/light/`，与 `03-schema.md` 一致），渲染"继续上次"时再拼 `BASE_URL`。这样换域名或改仓库名不影响已存数据。
- `npm run check` 增加一条：构建产物中所有 `href`/`src` 以 `/` 开头的站内链接必须以 `BASE_URL` 开头（防漏网的写死路径）。**这一项必须在带 `SITE_BASE` 的那次构建上跑**（base 为 `/` 时恒真，没有意义）；CI 用带 base 的构建跑全部校验（schema 第 9 节第 30 条）。
- **两种 base 是两次不同的构建，不是一份产物两处可用**：本地验收的是 `/` 构建，线上验收的是子路径构建，两边都要过第 6 节清单里的链接与搜索项。

### 1.2 Pagefind 在子路径下

- 构建后运行 `pagefind --site dist`，索引写入 `dist/pagefind/`。`pagefind` 作为 devDependency 锁版本，不用 `npx` 临时拉最新版。
- **分工（M13）**：Pagefind 只做章节正文全文检索；作品、作者、术语走构建时生成的 `search-index.json`（自建索引，子串匹配，见 04-templates T-SEARCH）。`<html lang="zh-CN">`；作品页与术语表页加 `data-pagefind-ignore`。Pagefind 初始化失败时（本地直接开文件、索引缺失）搜索页仍可用自建索引。
- 搜索页初始化时显式传两个值（核实于 2026-11-25，Pagefind 文档）：`bundlePath = BASE_URL + 'pagefind/'`；`baseUrl = BASE_URL`（"hosting a site on a subpath"时把 base 加到每个结果 URL 前）。Default UI 用 `new PagefindUI({ bundlePath, baseUrl, … })`；若改用新版 Component UI，则用 `<pagefind-config base-url="…">`。
- 验收：在线上子路径下搜"倪瓒""伦勃朗""Vermeer""飞白""留白""构图"六个词，每个都有结果且点开正确（不是 `<user>.github.io/works/...` 的 404）。

### 1.3 workflow 要点

以 Astro 官方 GitHub Pages 部署指南为模板（核实于 2026-11-25，当时示例使用 `actions/checkout@v7`、`withastro/action@v6`、`actions/deploy-pages@v5`；实际以搭骨架当天的文档为准）：

- 触发：`push` 到 `main` + `workflow_dispatch`（可手动重跑）。
- 权限：`contents: read`、`pages: write`、`id-token: write`。
- `build` job：checkout → `withastro/action`（`node-version: 24`；它执行 `package.json` 的 `build` 脚本，所以 `data:merge` 与 Pagefind 自动跟着跑）→ 在同一份带 base 的产物上跑 `npm run check`（失败则不部署）；job 级 `env` 设 `SITE_URL`、`SITE_BASE`。
- `deploy` job：`actions/deploy-pages`。
- 必须提交 lockfile（`package-lock.json`），action 据此识别包管理器。
- GitHub Pages 限制（核实于 2026-11-25）：站点 ≤ 1 GB；带宽软上限 100 GB/月；单次部署 10 分钟超时；"每小时 10 次构建"的软上限**不适用于**自定义 Actions 工作流。本站不存图片，体积远低于上限。

### 1.4 "公开但不宣传"

- 每页 `<head>` 写 `<meta name="robots" content="noindex, nofollow">`（Layout 统一加，`npm run check` 校验）。
- `public/robots.txt` 写 `User-agent: *` / `Disallow: /`，**但要知道它在项目站点上基本无效**：爬虫只读主机根的 `https://<user>.github.io/robots.txt`，读不到 `/<repo>/robots.txt`。真正起作用的是 meta noindex。若以后绑自定义域名，robots.txt 才生效；届时注意别让 `Disallow` 挡住爬虫读到 noindex（两者同时存在时，以 noindex 为主，robots.txt 可改为放行）。
- 不加 sitemap，不加任何统计脚本，不在任何地方公开链接。
- `manifest.webmanifest`（`display: standalone`，`start_url` 与 `scope` 用 `BASE_URL`）用于"添加到主屏幕"，避免 iOS Safari 7 天清除 localStorage（M14）；它不影响 noindex。
- `/about/check/` 图片体检页随生产站发布，不进导航，同样 `noindex`（M16）。
- **公开仓库 = 文字和作品数据在 GitHub 上可读**。仓库根放 `LICENSE`（写明"本站文字内容保留所有权利"），README 不放站点链接。

---

## 2. 需要用户本人操作的事项

凡登录、注册、授权的步骤都由用户本人完成；代理不碰密码、验证码和授权页面。

1. **GitHub 账号**：没有则在 github.com 右上角 Sign up 注册（本人完成邮箱验证）。
2. **建公开仓库**：登录后右上角 **＋ › New repository** → Repository name 填 `visual-taste` → 选 **Public** → 不勾 "Add a README" → **Create repository**。把用户名和仓库名告诉总控。
3. **让本机能推送**：在终端运行 `gh auth login`，选 GitHub.com → HTTPS → Login with a web browser，在浏览器里输入终端显示的一次性代码并点 **Authorize**。之后由代理执行 `git remote add` 与 `git push`。
4. **打开 Pages**：仓库页 **Settings › Pages › Build and deployment › Source** 选 **GitHub Actions**（不要选 "Deploy from a branch"）。
5. **确认 Actions 可运行**：**Settings › Actions › General** 中 "Actions permissions" 为允许（新仓库默认即是）。首次推送后到 **Actions** 标签看 "Deploy to GitHub Pages" 是否变绿；绿后 **Settings › Pages** 顶部会显示站点地址。
6. （仅当以后要限制访问时）注册 Cloudflare 账号并按第 3 节操作。

---

## 3. 公开性与限制访问

- **GitHub Pages 免费版无法限制访问**（核实于 2026-11-25）：免费账号只能从公开仓库发布 Pages；Pro/Team 可从私有仓库发布，但**站点本身仍然公开**；"私有发布"（只有对仓库有读权限的人能看）仅限 GitHub Enterprise Cloud 组织。
- 因此"默认公开不宣传"= 第 1.4 节的做法。若之后需要真正限制访问，建议**迁到 Cloudflare Pages + 私有仓库 + Cloudflare Access**（只把仓库改私有、站点仍在 GitHub Pages 是不够的：站点照样公开）：
  1. 仓库改为 Private（Settings › General › Danger Zone › Change visibility），关闭 GitHub Pages。
  2. Cloudflare 控制台 **Workers & Pages › Create › Pages › Connect to Git**，授权 Cloudflare 读取该仓库（OAuth 授权页由用户本人点）；构建设置见第 4 节。
  3. 控制台进入 **Zero Trust**，首次进入时选团队名与 **Free** 方案（注册时可能要求绑定付款方式，以页面提示为准）。
  4. **Settings › Authentication › Login methods**：确认 **One-time PIN** 已启用（访客输入邮箱，收 6 位验证码登录）。
  5. **Access › Applications › Add an application › Self-hosted**：域名填 `<project>.pages.dev`，再加一条 `*.<project>.pages.dev` 覆盖预览部署；策略 Action = Allow，Include → **Emails**，填允许访问的邮箱。会话时长可设 1 个月。不在名单里的邮箱收不到验证码。
  6. 免费额度（核实于 2026-11-25）：Zero Trust Free 方案 **最多 50 个用户**，仅社区支持；自定义登录页模板不含在 Free 中。控制台菜单名称常调整，以当时界面为准。

---

## 4. 备选平台

**Cloudflare Pages（原推荐，现为备选；需要限制访问时首选）**：可连接私有仓库。构建命令 `npm run build`，输出目录 `dist`，环境变量 `NODE_VERSION=24`；站点在 `<project>.pages.dev` 根路径，`SITE_BASE` 不设（即 `/`），`SITE_URL=https://<project>.pages.dev`——第 1.1 节的写法无需改代码。免费额度（核实于 2026-11-25）：每月 500 次构建、同时 1 个构建、单次 20 分钟超时、每站 20,000 个文件、单文件 ≤ 25 MiB。限制访问用第 3 节的 Access。

**Vercel**：Hobby 免费方案仅限个人非商业用途，可连私有仓库，站点在根路径。访问控制：Password Protection 需 Pro（另收费）；Hobby 的 Vercel Authentication 官方文档写明只保护预览部署、生产域名仍公开，但另有一篇官方更新日志称各方案都可免费保护生产部署——**两处说法冲突，若选 Vercel 需实测**。总体不比 Cloudflare 更合适，不推荐。

---

## 5. 中国大陆访问

当前假设（`00-decisions.md` 假设 1）：用户在境外或可稳定翻墙。若不成立，现状是：`*.github.io` 与 `*.pages.dev` 在大陆时通时断；主要图源 `upload.wikimedia.org` 基本不可用，`images.metmuseum.org` 可达但慢；YouTube 不可用。补救按代价从低到高：

1. **视频**：Bilibili 官方备选链接已在数据结构中（`videos.bilibili`），大陆用户只看这条。
2. **自定义域名**：买一个域名，CNAME 到 GitHub Pages 或 Cloudflare Pages，可绕开 `github.io`/`pages.dev` 整域被干扰的问题，但不保证稳定；服务器不在大陆，不需要 ICP 备案（若改用大陆 CDN/主机则必须备案）。用了自定义域名后 `SITE_BASE` 改为 `/`。
3. **图源调整**：作品数据的 `image` 已与来源解耦，可为同一作品换用大陆可达的开放图源（如台北故宫开放资料、大都会），选图时优先这些机构；Commons 图的回退界面会显示来源链接，不出现破图。
4. **图片代理（最后手段）**：用 Cloudflare Worker 做不落盘的转发。会把第三方流量算到自己账户上，且需逐一确认各图源条款是否允许，阶段 3 前不做。

---

## 6. 上线后验收清单（对应规格第 9 节阶段 3）

在真机（iPhone Safari、Android Chrome 各一台）和桌面浏览器上逐项打勾。**本地 `/` 构建与线上子路径构建是两次不同的构建**，链接与搜索两项两边都要过。

- [ ] 线上地址 `https://<user>.github.io/<repo>/` 首页、各部分目录、任一章、作品页、作品墙、术语表、搜索、品味库均能打开；直接刷新深层页面不 404；不存在的路径显示站内 404 页（`dist/404.html`），回首页链接带 base。
- [ ] **子路径**：页面内所有站内链接、SVG、图标、`search-index.json`、`manifest.webmanifest` 都带 `/<repo>/`；在带 `SITE_BASE` 的构建上 `npm run check` 的 base 校验通过；本地 `npx serve dist`（`/` 构建）根路径同样可用。
- [ ] **搜索**（M13）：线上子路径下搜"倪瓒""伦勃朗""Vermeer""飞白""留白""构图"六个词，每个都有结果且点开正确；本地 `/` 构建同样六个词通过；屏蔽 `pagefind/` 后搜索页仍能用自建索引查到作品、作者、术语。
- [ ] **手机交互全部可用**（375 px 宽）：标注开关与高亮、看大图 1× / 2× / 4× 与返回键关闭、对比练习（两张图与题干同屏；点图放大、圆钮选择；未写理由不能提交；全屏比较层 A | B 切换与左右滑动）、改一处滑块与取景框（小地图任意位置按下即跟手）、陌生作品分析自评、拍摄任务勾选与"标记完成"、视频点击后加载、术语点按、收藏写理由与标签、取消收藏后再导入旧备份不复活、深浅色切换；触控目标 ≥ 44 px。
- [ ] **色温**（M7）：iPhone Safari 上拖动色温滑块连续跟手，松手后与桌面 Chrome 同值截图目测一致。
- [ ] **极端比例**（M10）：立轴（`aspect < 0.6`）与手卷段（`aspect > 2.5`，从右往左）各看一件，标注对齐。
- [ ] **图片回退**（M10）：断网或屏蔽某一图源域名后刷新，所有作品位显示回退卡，无破图图标；**对比练习揭晓前的回退卡不泄露作品名与作者**，提交按钮旁提示"两张图都显示后再作答"。
- [ ] **图片可达**（M16，硬门槛）：在 iPhone 与桌面各跑一遍 `/about/check/`，三档 **100% 成功**、无宽高比或宽度不符项；把结果 JSON 存进阶段报告。
- [ ] **链接检查**（M16）：`npm run linkcheck` 报告按 `ok` / `dead` / `blocked` / `browser_ok` 四个数分列；`dead` 为 0；`blocked` 中的抽检按第 7 节完成；报告列出仍为 `blocked` 的条目清单，原文写"来源站拒绝自动访问，未能验证"。**不得写"全部可达"，除非 `blocked` 为 0**。
- [ ] **导出导入**：手机导出 JSON（下载与复制两种；主屏幕应用中为系统分享）→ 电脑导入，合并与覆盖两种模式结果符合 `03-schema.md` 7.3；隐私模式下页面出现"无法保存记录"提示且不报错；记录 ≥ 5 条且从未导出时首页出现备份提醒。
- [ ] **添加到主屏幕**（M14）：iPhone 上"添加到主屏幕"后以独立窗口打开，`start_url` 落在 `/<repo>/`；`/me/data/` 有 iOS 7 天清除的说明。
- [ ] **不公开宣传**：每页源码含 `noindex`；无任何统计、字体、追踪类第三方请求（开发者工具 Network 中只有作品图片，以及点击后才出现的 YouTube）；页面未设置全局 `no-referrer`。
- [ ] **部署流程**：推送一次小改动，Actions 自动构建（含 `data:merge` 与带 base 的 `npm run check`）发布成功；构建日志中 Pagefind 索引页数与章节页总数一致（作品页、术语表页已 `data-pagefind-ignore`）。

---

## 7. 链接检查与图片体检的验收口径（M16）

适用于阶段 1、3、4 的全部"URL 可达""无死链"验收，也适用于录入期的"实测"。

1. **"图片可达"的定义：在真实浏览器里作为 `<img>` 加载成功（`naturalWidth > 0`）**。判定工具是站内体检页 `/about/check/`（04-templates T-CHECK）：每个域名同时 1 个、全局同时 4 个、同域名间隔 300 毫秒；比对 `aspect`、`display_w`、`large_w`；结果可复制为 JSON。
2. **脚本 `npm run linkcheck` 只做它做得了的事**：
   - 每个域名并发 1；Commons 每 7 秒不超过 1 次（通用 UA、未附联系方式时）；遇 429 按 `Retry-After` 退避；连接被重置时该域名暂停 5 分钟。
   - 结果写入 `.linkcheck-cache.json`（`.gitignore`，不提交），7 天内成功过的不重查，可断点续跑。
   - 优先走接口批量确认：Commons `imageinfo`（一次 50 个文件，同时核许可字段）、Met `objects/<id>`、IIIF `info.json`、YouTube oEmbed。
   - User-Agent：`VisualTasteSite/0.1 (educational static site; link checker)`，不含个人信息；是否附项目仓库地址作联系方式由用户决定，未获同意前不附。**不伪装成浏览器 UA**。
3. **每条链接的结果只有四种，不许合并**：
   - `ok`：2xx（图片还须 `Content-Type: image/*`）；
   - `dead`：404、410、域名不存在、Commons 400；
   - `blocked`：403 校验页、429、连接重置、超时——**不算通过，也不算失败**；
   - `browser_ok`：脚本 `blocked`，但在真实浏览器里打开或加载成功。
4. **验收口径**：
   - 图片：体检页 100% 成功（三档都算）。这是硬门槛。
   - 来源页、许可页、机构页、视频页：`dead` 为 0；`blocked` 的条目中，**全部 `link_only` 作品的 `source_url`**（这是它们唯一的入口）和其余条目的 **10% 抽样**，须在真实浏览器里逐个打开，转为 `browser_ok`。
   - 报告逐项写四个数，并列出仍为 `blocked` 的条目清单，原文写"来源站拒绝自动访问，未能验证"。**不得写"全部可达"，除非 `blocked` 为 0**。
5. **录入期**沿用同一口径：分片里每件作品记 `verified` 日期；当天图源断连的，记入本章 `_todo.md`，不写 `verified`，不入库。
