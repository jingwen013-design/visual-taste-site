# 阶段 3（网站）验收记录

验收日期：2026-12-15 至 2026-12-19（中途因额度中断，12-19 续跑体检页与 linkcheck 补测）。
验收人：阶段 3 验收子代理（未改 data/、content/；未对 Commons 发脚本请求；未 git commit / push）。
对象：本地 `/` 构建（`npm run build`，严格模式通过）+ 子路径 `/visual-taste-site/` 构建（`npm run build:pages`）。
工具：内置浏览器（只开 localhost），375×812 移动视口 + 1366 宽桌面抽查；截图在会话 scratchpad，不进仓库。

规格第 9 节阶段 3 门槛：**手机上全部交互可用；图片加载失败有回退；无死链；导出导入可用**。

> **补记（2026-12-23）**：全量体检（含 Commons）804/804 成功、尺寸不符 0；外链 dead 0、blocked 20；已部署上线。下文为 12-19 时的记录。

## 结论一览

| 门槛 | 结论 | 说明 |
| --- | --- | --- |
| 1 手机上全部交互可用 | **通过（模拟视口）** | 375×812 下逐项走通，见第 1 节；真机（iPhone Safari / Android Chrome）未验 |
| 2 图片加载失败有回退 | **通过** | 人为改坏 src 后出现回退卡；练习揭晓前不泄露作者与作品名，提交被禁用并提示 |
| 3 无死链 | **站内：通过（0 死链）；外链：未通过** | 站内两种 base 都 0 死链；外链 dead 1（在 content/，非本任务可改），blocked 18，Commons 等 299 条按要求跳过未验 |
| 4 导出导入可用 | **通过** | 导出、软删除后合并不复活、覆盖（先自动备份）均符合 schema 7.3 |
| 附：图片体检 `/about/check/` | **未完成全量** | 非 Commons 579 张：成功 579、失败 0、尺寸不符 6；Commons 231 张按要求跳过 |
| 附：部署 | **具备条件，未推送** | `gh` 已登录；子路径构建与 workflow 完整；推送由总控决定 |

阶段 3 整体：**有条件通过**——站点功能与回退达标；"无死链"与"图片 100% 可达"两项受数据侧（content/ 1 条 dead、Commons 待复测、6 条尺寸记录不符）和来源站反爬阻塞，需数据任务收尾后复跑。

## 1. 手机交互（375×812，Chrome 内核模拟移动设备）

| 项 | 结果 | 证据 |
| --- | --- | --- |
| 首页 | 通过 | 无横向溢出（scrollWidth = 375）；今日一图、从这里开始、记录 ≥ 5 条且未导出时出现备份提醒 |
| 导航抽屉、深浅色 | 通过 | 汉堡菜单六部分 + 作品墙/术语表/搜索/关于；主题切换 自动→浅色→深色（body 背景 rgb(22,22,22)） |
| 对比练习先答后揭晓（2.2 cmp-2-2-01） | 通过 | 只选不写理由时提交禁用并提示"还差一句理由"；提交后出现解析、署名展开，作答写入 `vt:data.answers` |
| 改一处滑块（2.2 edit-2-2-01 明度） | 通过 | 拖动滑块 100%→160%，图像 filter 同步为 brightness(1.6)；"按住看原图"存在 |
| 取景框（2.1 edit-2-1-01） | 通过 | 小地图任意位置按下跟手、拖动跟手；↑↓ 微调按钮生效（渲染走 rAF，读值需等一帧）；提交显示"取景框：和解析一致" |
| 标注切换与高亮 | 通过 | "标注：开/关"切换 SVG 显隐；点按标注条目高亮对应标注 |
| 看大图 | 通过 | 灯箱 1×/2×/4× 与标注开关；浏览器返回键关闭灯箱、解除滚动锁 |
| 辨认练习对错反馈 | 通过 | 3.1 id-3-1-01 选错：显示"没答对 · 正确答案：B 巴洛克"并标 ✗/✓；4.1 id-4-1-01 选对：显示"答对了"与"✓ 你选对了" |
| 作品页 | 通过 | caravaggio-denial-peter-1610：标注、元数据、精讲、出现章节、来源与许可齐全 |
| 收藏与理由、标签 | 通过 | 收藏面板写理由、逗号生成两个标签；品味库按标签筛选可见 |
| 笔记（陌生作品分析草稿、拍摄任务勾选与反思） | 通过（修 1 个缺陷后） | 见第 5 节缺陷 B1 |
| 搜索 | 通过 | 倪瓒 / 伦勃朗 / Vermeer / 飞白 / 留白 / 构图 六词都有结果（7 / 11 / 5 / 9 / 15 / 20 条链接）；子路径构建下同样六词有结果且链接全部带 `/visual-taste-site/` |
| 视频点击后加载（抽 3 个） | 通过 | 2.2 三段视频点击后插入 youtube-nocookie iframe，均出现播放器（Smarthistory 两段、StudioBinder 一段，后者带 start=115&end=532） |
| 404 | 通过 | 不存在路径返回站内 404 页 |
| 1366 宽抽查 | 通过 | 首页、2.1（对比双栏 + 右侧目录）、作品墙（307 件）、2.2 无横向溢出、布局正常 |

未覆盖：真机色温跟手、iOS 添加到主屏幕、系统分享导出、iOS 7 天清除提示的实际行为、隐私模式提示（上一轮搭站时已模拟验证过）。

## 2. 图片加载失败回退

- 方法：在页面里用 JS 把 2.2 第一件精讲与对比 2 选项 A 的 `img.src` 改为 localhost 上不存在的文件（只做检查，未改源码）。
- 结果：按设计先自动重试一次（3 秒），随后 `.stage.failed`，图与标注隐藏、回退卡显示"图片暂时无法加载 · 重试 · 到来源页看 ↗"；对比练习揭晓前回退卡不含作者与作品名，提交按钮禁用，旁边提示"两张图都显示后再作答"。无破图图标。

## 3. 链接

### 3.1 站内链接（新增 `scripts/internal-links.mjs`）

只扫 dist/ 内 HTML 的 href/src/srcset/action 与 manifest、search-index.json 中的站内路径，不发网络请求。

| 构建 | 文件 | 站内引用 | 死链 |
| --- | --- | --- | --- |
| `/`（npm run build） | 431 | 21803 | **0** |
| `/visual-taste-site/`（build:pages） | 431 | 21805 | **0** |

另：`npm run check` 在子路径构建上第 30 条 base 校验"子路径问题 0 处"，失败 0 · 警告 5（均为第二部分字数超 6000）。

### 3.2 外链（`scripts/linkcheck.mjs --skip wikimedia.org,npm.gov.tw --min-gap 2000 --no-wait`）

为满足"不对 Commons 发请求、其他主机 ≥ 2 秒"，给 linkcheck 加了 `--skip` 与 `--min-gap`（跳过的条目单列为 skipped，不算通过）。第一轮 12-15 跑完全部 854 条；12-19 用缓存补测非 ok 项。

| 结果 | 第一轮 | 补测后（最终） |
| --- | --- | --- |
| ok | 828 | **835** |
| dead | 1 | **1** |
| blocked | 25 | **18** |
| browser_ok | 0 | 0 |
| skipped（Commons / 台北故宫，未检查） | 299 | 299 |

- **dead**：`https://www.nationalgallery.org.uk/paintings/explore-the-collection`（404），位于 content/ 第 5.4 页正文——不在本任务可改范围，交内容任务改链接。
  - **更正（2026-12-23）**：此条是误报。该站对 HEAD 返回 404、对 GET 返回 200（阶段 4 核验两次 GET 均 200）；`scripts/linkcheck.mjs` 已改为 HEAD 返回 404/405/501 时回退 GET 再判定。链接本身可用，无需修改。
- **blocked（来源站拒绝自动访问，未能验证）**，18 条：metmuseum.org 首页与检索页（429）、moma.org 首页及 7 个作品页（403）、loc.gov 首页与 hdl.loc.gov 一条（403）、whc.unesco.org 两条（403）、new.artsmia.org（429）、design.upenn.edu 一条（403）、britannica.com 一条（403）、smk.dk（连接超时）。其中 MoMA 7 个作品页是 link_only 作品的唯一入口，按 05-deploy 第 7 节须在真实浏览器打开转为 browser_ok——本次浏览器限定只开 localhost，**未做**。
- 完整报告：`docs/LINKCHECK-REPORT.md`（最终一轮）。**不能写"全部可达"。**

## 4. 图片体检 `/about/check/`

给体检页加了 `?skip=` / `?only=` 域名筛选（跳过的张数单列、不显示"全部通过"）。运行 `/about/check/?skip=upload.wikimedia.org,npm.gov.tw`：

| 运行 | 检查 | 成功 | 失败 | 尺寸不符 | 跳过（未检查） |
| --- | --- | --- | --- | --- | --- |
| 12-15（375 视口，中断前进度 515/579） | 515 | 508 | 7 | 6 | 231 |
| 12-19（桌面视口，完整） | 579 | **579** | **0** | **6** | 231 |

12-15 的失败均为 openaccess-cdn.clevelandart.org 的 large 档（20 秒超时，例：beato-abu-simbel-1860、bechard-ramesseum-hypostyle-1870、canaletto-dolo-1735），12-19 重跑全部加载成功——Cleveland 原图档偏大偏慢，手机网络下可能超时，建议数据侧留意。

尺寸不符 6 条（数据记录与实际图不一致，属 data/，未改）：

| 作品 · 档 | 实际 | 记录 |
| --- | --- | --- |
| florinsky-olga-dmitrieff-1907 · large | 宽 4000 | large_w 3811 |
| watkins-sentinel-dome-1865 · large | 宽 3811 | large_w 4000 |
| hangan-night-shining-white-colophons-750 · display | 宽 599 | display_w 600 |
| caravaggio-crucifixion-andrew-1606 · large | 宽 2563 | large_w 3400 |
| gauguin-in-the-waves-1889 · large | 宽 2646 | large_w 3400 |
| panini-pantheon-interior-1747 · large | 宽高比 0.779 | aspect 0.77 |

（前两条疑似两件作品的 large_w 互换。）硬门槛"三档 100% 成功、无尺寸不符"：**未达成**（Commons 231 张未检、6 条尺寸不符）。

## 5. 本次修复

| 编号 | 问题 | 文件 | 验证 |
| --- | --- | --- | --- |
| B1 | 陌生作品分析草稿 2 秒、拍摄任务反思 1 秒防抖落盘；输入后 2 秒内切走页面或换输入框会丢内容 | `src/scripts/ex.ts`：失焦（blur）与 `pagehide` 时立即落盘 | 重建后输入分析草稿立即失焦，`vt:data.answers['ana-2-2'].text` 立刻写入 |
| T1 | 体检页无法按域名排除（Commons 复测期间不能跑全量） | `src/scripts/pages.ts`、`src/pages/about/check.astro`：`?skip=` / `?only=` | 见第 4 节 |
| T2 | linkcheck 无跳过域名、无全局最小间隔 | `scripts/linkcheck.mjs`：`--skip`、`--min-gap`，报告单列 skipped | 见第 3.2 节 |
| T3 | 无站内链接检查 | 新增 `scripts/internal-links.mjs` | 见第 3.1 节 |

未发现需要修复的交互缺陷之外的 bug。重建：`npm run build` 严格通过（Pagefind 31 页）。

## 6. 部署

- `gh auth status`：**已登录** github.com 账号 `jingwen013-design`（scopes 含 repo、workflow）。按指示**未推送**；仓库尚无提交。建议仓库名 **`visual-taste-site`**（公开）；`visual-taste-site` 与 `visual-taste` 两个名字目前都不存在。
- workflow `.github/workflows/deploy.yml`：push main + 手动触发；权限 contents read / pages write / id-token write；`SITE_URL`、`SITE_BASE` 由仓库名自动生成；withastro/action@v6（node 24）构建 → 同产物 `npm run check`（失败则不部署）→ deploy-pages@v5。完整。
- 子路径构建：`SITE_BASE=/visual-taste-site/ npm run build:pages` 产出正常，manifest `start_url`/`scope` = `/visual-taste-site/`，站内 0 死链，搜索六词通过。注意 `build:pages` 默认 base 是 `/visual-taste/`，若用别的仓库名本地模拟需显式传 `SITE_BASE`（CI 不受影响）。
- 之后已用根 base 重建 `dist/`，`npx serve dist` 根路径可打开。
- 推送前用户需在 GitHub 上 Settings › Pages › Source 选 GitHub Actions（05-deploy 第 2 节）。

## 7. 未解决 / 交接

1. ~~外链 dead 1 条（content/ 5.4，National Gallery 链接 404）——内容任务改。~~ 更正：HEAD 误报，链接可用（见 3.2 节）。
2. Commons（upload.wikimedia.org 231 张图、wikimedia.org 链接）与 npm.gov.tw 未验：等 Commons 串行复测结束后，跑 `/about/check/`（不带 skip）与 `npm run linkcheck`（不带 --skip）。
3. 6 条图片尺寸记录不符（data/）。
4. blocked 18 条需真实浏览器打开（尤其 MoMA 7 个 link_only 作品页），转 browser_ok。
5. 真机验收（iPhone Safari、Android Chrome）与线上子路径实测，待部署后做。
6. 验收中在本地浏览器 localStorage 留下的测试记录只存在于内置浏览器，不影响仓库。浏览作品墙时，浏览器按页面正常加载了少量 Commons 缩略图（非脚本批量请求）。
