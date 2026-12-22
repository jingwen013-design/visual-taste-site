# 阶段 0 · 架构评审报告

- 评审日期：2026-11-25
- 评审人：独立评审子代理（未参与任何制作）
- 评审范围：`VISUAL_TASTE_SPEC.md`、`DECISIONS.md`、`docs/phase0/` 的 01–05、`sample/chapter-sample.html`（只看结构与手法）、`chapters/` 下 2.1–2.8 全部与 4.1（4.2–4.5 在评审期间落盘，只做了 id 交叉比对）、`data/` 五个示例空壳。
- 评审方式：只读文档与数据。**没有在真机上跑过任何页面，也没有重新请求任何图源**；凡涉及 iOS Safari、Pagefind 中文查询、Wikimedia 对无 Referer 请求的处理，依据的是我对这些平台的既有了解，当天未复测。对这几处，下面的定案都选了"不依赖该行为"的路线，并各配一条阶段 3 真机验收。

---

## 一、结论：有条件通过

骨架是对的：数据与正文分离、标注用 0–1 相对坐标、改一处不读像素、练习先答后揭晓、许可白名单收得比规格更严，这些都不用动。章节清单的质量也够好（见第五节）。

但现在直接放 30 个子代理并行生产，会在三处返工：**同一作品多个 id**（2.1–2.8 之间已经出现至少 9 组）、**图片三档各章不一致**（display 有 800 / 960 / 1280 / 1600 四种写法）、**分片合并没有规则**。另有几处组件设计在手机上有实质风险（对比练习无法同屏比较、色温滤镜在 iOS 上的不确定性、iOS 会清掉 7 天未访问站点的 localStorage）。

**条件**：下列 M1–M18 写进 `03-schema.md` / `04-templates.md` / `05-deploy.md` / `01-sources.md` / `DECISIONS.md`，并完成 M1 的登记表之后，才能开始全量生产。全部是加字段、加规则、改实现方式，不推翻现有结构。

---

## 二、必须修改项

### M1 作品记录的单位、id 命名与去重（要点 1h）

**问题**。schema 没说"一条记录"指一件作品还是一张图，也没定中文人名怎么拼、只有朝代时年份段写什么。结果各章各写各的：

| 同一件东西 | 出现的 id |
| --- | --- |
| 郭熙《早春图》 | `guoxi-early-spring-1072`（2.2、2.4）/ `guo-xi-early-spring-960`（2.6） |
| 黄庭坚《松风阁诗》 | `huangtingjian-songfengge-1102`（2.1）/ `huang-tingjian-songfengge-960`（2.5） |
| 苏轼《寒食帖》 | `su-shi-hanshitie-960`（2.5）/ `su-shi-cold-food-1082`（2.7） |
| 王羲之《快雪时晴帖》 | `wangxizhi-kuaixue-shiqing`（2.3）/ `wang-xizhi-kuaixue-album`（2.7） |
| 颜真卿《祭姪文稿》 | `yanzhenqing-nephew-draft-758`（2.3、2.4）/ `yan-zhenqing-nephew-eulogy-758`（2.7） |
| 怀素《自叙帖》 | `huaisu-zixutie-618`（2.5）/ `huaisu-autobiography-777`（2.8） |
| 清院本《清明上河图》 | `qing-court-qingming-1736`（2.4）/ `qing-court-qingming-scroll-1736`（2.8） |
| 布拉德利 Chap-Book | `bradley-chapbook-blue-lady-1894`（2.1）/ `bradley-chap-book-blue-lady-1894`（2.7、4.3） |
| 勒格雷《大浪》 | `legray-great-wave-sete-1857`（2.2）/ `le-gray-great-wave-1857`（4.1） |
| 万神殿 | `anon-pantheon-125`、`anon-pantheon-light-125`、`lowagie-pantheon-light-2014`、`lemay-pantheon-exterior-2019`（其中两个很可能是同一张照片） |

**定案**（写入 03-schema 1.2 与第 2 节开头）：

1. **一条 works 记录 = 一件作品的一张图**（同一文件、同一裁切）。标注坐标相对这张图，所以图不同就必须是不同记录。同一件作品的不同照片、不同局部、同一部影片的不同帧，各建一条记录，用新增字段 `group` 串起来。
2. 新增可选字段：
   - `group`: `string|null`。同一件作品的多条记录填同一个值，格式同 id 规则，如 `yanzhenqing-jizhi`、`eisenstein-potemkin`、`anon-pantheon`。作品页据此显示"同一作品的其他画面"。只有一条记录时填 `null`。
   - `part_label`: `string|null`。这张图是局部、某一开、某一段、某一帧时必填，如 `"局部：虹桥段"`、`"第 3 开"`、`"影片 50:50 处一帧"`。署名行与作品页标题后显示。`title` 里不再写"（局部）"之类。
3. **id 命名**，统一为 `<作者>-<短名>[-<画面>]-<年代段>`：
   - 西方作者用姓，小写，去掉空格与连字符：`vangogh`、`toulouselautrec`、`legray`、`muellerbrockmann`。
   - 中国、日本、韩国人名用通行拼写的全名连写，不加连字符：`guoxi`、`sushi`、`yanzhenqing`、`huangtingjian`、`wangxizhi`、`hokusai`、`hiroshige`。
   - 佚名一律 `anon`；宫廷或机构合作用机构短名（`qingcourt`、`worth`）。
   - 建筑用建筑师（没有就 `anon`）+ 建筑短名，不用摄影者名；不同照片靠 `<画面>` 段区分（`anon-pantheon-oculus-125`、`anon-pantheon-exterior-125`）。
   - 电影用导演姓 + 片名短名 + 场景（`eisenstein-potemkin-steps-1925`）。
   - 短名用英文通行名的 1–3 个词；中国书画无通行英文短名时用拼音（`jizhi`、`hanshi`、`songfengge`、`zixu`）。
   - 年代段：`date.precision` 为 `year` / `circa` / `range` / `decade` 时用 `date.start`；为 `dynasty` 或 `century` 时**不写假年份**，改写朝代拼音或世纪：`tang`、`song`、`yuan`、`ming`、`qing`、`jin`、`c13`。例：`nizan-rongxi-1372`（有纪年）、`anon-minghuang-shu-tang`（只有朝代）。
4. **登记表先行**：全量生产前，由一个子代理读完全部章节清单，产出 `data/_parts/_registry.json`，这是 id 的唯一真源：
   ```json
   { "version": 1, "works": [
     { "id": "guoxi-early-spring-1072", "group": null, "owner": "2.2",
       "used_by": ["2.4", "2.6"], "title_zh": "早春图", "replaces": ["guo-xi-early-spring-960"] }
   ] }
   ```
   `owner` 取使用它的章里章号最小的一章。`replaces` 列出清单里要废弃的旧 id。生产子代理只能用登记表里的 id；要换图或加作品，在本章分片里用新 id 建完整记录，由合并脚本查重（见 M2）。
5. 同一张图不同章想用不同裁切：先用 `compare.options[].view.crop` 或标注表达；确实需要另一张图（如 IIIF 另一区域），另建记录，填同一 `group`。

**影响**：`03-schema.md` 1.2、2.1；`04-templates.md` T-WORK、C-Credit；全部 `chapters/*.md`（按登记表替换 id）；新增 `data/_parts/_registry.json`。

---

### M2 生产期分片的布局与合并规则（要点 1i）

**问题**。D-31 只说"先写分片再合并"，没说同一作品多章各写一份怎么办。`appearances`、`videos.chapters` 又是手填的冗余信息，30 个代理并行时必然不一致。

**定案**（写入 03-schema 新增第 11 节，D-31 补一句"规则见 03-schema 第 11 节"）：

```
data/_parts/_registry.json          作品 id 登记（M1）
data/_parts/_terms.json             术语 id 登记：[{ id, zh, owner }]
data/_parts/<章号>/works.json       { version, items }：本章为 owner 的作品，完整记录，含本章 note
data/_parts/<章号>/works.patch.json { version, items: [{ id, notes: [本章这一条] }] }：别章为 owner 的作品
data/_parts/<章号>/exercises.json   本章练习
data/_parts/<章号>/tasks.json       本章任务
data/_parts/<章号>/videos.json      本章视频
data/_parts/<章号>/glossary.json    本章为 owner 的术语
```

合并脚本 `npm run data:merge`（`npm run build` 与 `npm run check` 先跑它）生成 `data/*.json` 五个文件，按 id 排序输出，结果提交进仓库。**分片是真源，`data/*.json` 不手改**，直到阶段 4 结束。

| 字段 | 合并规则 |
| --- | --- |
| 作品核心字段（title、creators、date、image、license、alt、summary、today_question 等） | 只取 owner 章 `works.json` 的记录。非 owner 章不写这些字段 |
| `notes` | 各章各写一条（owner 写在完整记录里，其余写在 patch 里），按 `chapter` 拼接、按章号排序。同一作品同一章出现两条 → 失败 |
| `appearances` | **改为合并时派生，作者不写**（分片里省略此字段）。规则：正文短代码所在的 `##` 段决定 section（`先看再讲`→`look_first`，`概念`/`图例`→`figure`，`示范`→`demo`，`跨领域精讲`→`lecture`，`代表作品`→`representative`，第五部分→`out`）；练习引用按类型记 `compare` / `edit` / `analysis` / `identify`；任务示例记 `task` |
| `elements` | owner 写 1–4 个；合并时并入"该作品以 `lecture` 出现的第二部分各章对应的要素"。合并后上限放宽为 8 |
| `videos.chapters` | 派生自 `{{video}}` 的使用，作者不写 |
| 视频去重 | 键为 `youtube_id` + `start`。相同键、不同 id → 失败 |
| 术语 | 每个术语只由 `_terms.json` 指定的 owner 章写；`chapters[0]` = owner，其余由 `{{term}}` 使用情况派生。同一 `zh` 对应两个 id → 失败 |

**冲突一律失败，不自动择一**：
- 同一 id 出现两条完整记录；
- 不同 id 指向同一张图。图的身份键由脚本从 `image.display` 算出：Commons 文件名（含 `seek` 秒数）、Met 文件名、IIIF 标识符 + `region`、CMA 登录号、Smithsonian media id、Unsplash photo id；
- patch 指向的 id 没有 owner 记录；
- id 不在登记表里，且该章没有提供完整记录。

合并时删掉全部 `EXAMPLE-` 条目。

**影响**：`03-schema.md`（2.1 的 `appearances` / `elements` 说明、2.5、第 5 节 `chapters`、第 9 节第 12 条删除、新增第 11 节）；`DECISIONS.md` D-31；新增 `scripts/merge-data.mjs`。

---

### M3 `image` 对象：三档定死、宽度入库、区域裁切、影片帧（要点 1c、1d、1e）

**问题**。
- 各章 display 档写法不一（Commons 960 / 1280，IIIF 800 / 1600），同一作品换一章 URL 就不同。
- `display` 为 `null` 时"用 `large`"：Met 的 `large` 是数 MB 的原图，手机上不可接受。
- Met 只有约 600 px 的 `web-large` 和原图两档。2.6 的 `cmp-2-6-03`（看纸纹）、`cmp-2-6-08`（放大到原图宽 20%）、2.8 的 `edit-2-8-02`（取景框 0.3）都压在 600 px 的图上，放大后只剩 120–180 个源像素，练习失效。
- IIIF 区域裁切和影片帧没有地方记录。

**定案**（改 03-schema 2.2）：

1. `display` 改为**必填非空**，删去"为 null 时用 large"。
2. 新增字段：

   | 字段 | 类型 | 必填 | 说明 |
   | --- | --- | --- | --- |
   | `display_w` | integer | 是 | `display` 档的实际像素宽 |
   | `large_w` | integer | 是 | `large` 档的实际像素宽 |
   | `region` | string\|null | 是 | IIIF 区域参数原文，如 `"pct:0,0,100,88"`；整图为 `null`。三档必须用同一个值。`aspect` 填**裁切后**的宽高比 |
   | `seek` | integer\|null | 是 | 影片帧所在秒数；非影片帧为 `null` |
   | `photo_credit` | string\|null | 是 | 建筑、服装实物等"照片作者不是作品作者"时填，如 `"照片：Carol M. Highsmith，2011"`；署名行显示。公有领域照片也要填 |

3. **各图源三档定死**，全站只有这一种写法：

   | 图源 | thumb | display | large |
   | --- | --- | --- | --- |
   | Commons 图片 | `500px-` | `1280px-`（原图不足 1280 用 `960px-`；不足 960 用原图 URL） | `1920px-`（原图不足 1920 用原图 URL） |
   | Commons 影片帧 | `500px-seek%3D<秒>-` | `960px-seek%3D<秒>-` | `1280px-seek%3D<秒>-`（片源不足 1280 时同 display） |
   | Met | `web-large` | `web-large`（与 thumb 同一 URL） | `original` |
   | Rijksmuseum / NGA / Getty（IIIF） | `/<region 或 full>/500,/0/default.jpg` | `…/1280,/…` | `…/2560,/…` |
   | 台北故宫（IIIF） | `…/500,/…` | `…/1280,/…` | `…/2400,/…` |
   | Smithsonian | `&max=500` | `&max=1280` | `&max=2560` |
   | CMA | `_web` | `_web` | `_print` |
   | Unsplash | `?w=500&q=75&auto=format` | `?w=1280&…` | `?w=2400&…` |
   | AIC、LoC 直链 | 不用，只用 Commons 镜像 | | |

   IIIF 一律用"宽度"写法（`W,`），不用 `,H` 或 `!W,H`。请求宽度不得超过该区域的实际像素宽，不足时取实际宽，`display_w` / `large_w` 如实填。
4. **台北故宫带色卡的分段图**：用 `pct:` 区域裁掉色卡与装裱，三档同区域，`region` 记录原文；`iiif` 仍填服务基址。极宽的手卷同样用区域截成一段，另建记录并填 `group`、`part_label`。
5. **Met 作品要放大看时**：凡用于 `frame.size < 0.5` 的取景框、`view.crop` 宽度 `< 0.5`、或讲解依赖细节（纸纹、笔触）的作品，先找同一图的 Commons 镜像（Met Open Access 批量上传的文件）并按 Commons 档位录入，许可按 Commons 文件页；找不到就换作品。校验见 M12。
6. **影片帧**：`source_url` 填 Commons 影片文件页；`title` 填片名，`part_label` 写哪一帧；`creators` 至少一项 `role: "导演"`；`date` 为影片首映年；`institution: null`；`license.note` 写明 Commons 的 PD 模板与片源版本（如"2014 年修复版"）。Commons 上有同一画面的独立静帧文件时优先用静帧。seek 帧三档都要在录入时请求到 200（首次生成很慢，2.2 已有超时放弃的记录）。

**影响**：`03-schema.md` 2.2；`01-sources.md` 第 7 节第 3 条；`data/works.json` 示例；全部 `chapters/*.md` 的 URL 档位（随 M1 登记表一并规范）；2.6 的 `cmp-2-6-03`、`cmp-2-6-08`，2.8 的 `edit-2-8-02`（换 Commons 镜像或换作品）。

---

### M4 年代：精度字段、朝代取值表、"待核"不得入库（要点 1g）

**问题**。`date.start` / `date.end` 必填整数，但清单里大量"宋""元""建筑年代待核"。各章已经自行把朝代起始年塞进 id 和年代。倪瓒《容膝斋图》按"元 1271–1368"录入会错（画上纪年是 1372 年，已入明）。

**定案**：

1. `date` 新增必填 `precision`：`"year"` | `"circa"` | `"range"` | `"decade"` | `"century"` | `"dynasty"`；新增 `source_url`: `string|null`，年代不是取自 `source_url` 那一页时，填年代依据的页面。
2. 只有朝代时：`display` 写朝代名，`precision: "dynasty"`，`start` / `end` 用下表，全站统一：

   | 朝代 | start | end | | 朝代 | start | end |
   | --- | --- | --- | --- | --- | --- | --- |
   | 东汉 | 25 | 220 | | 北宋 | 960 | 1127 |
   | 晋（西晋、东晋合称） | 265 | 420 | | 南宋 | 1127 | 1279 |
   | 东晋 | 317 | 420 | | 宋（不分南北） | 960 | 1279 |
   | 南北朝 | 420 | 589 | | 元 | 1271 | 1368 |
   | 隋 | 581 | 618 | | 明 | 1368 | 1644 |
   | 唐 | 618 | 907 | | 清 | 1644 | 1911 |
   | 五代 | 907 | 960 | | | | |

3. 作品本身有纪年（款识、题记）或机构给出年份的，必须用年份，不得退回朝代。机构只标朝代但作品有公认纪年时，以款识为准并在 `date.source_url` 给依据。
4. 建筑：`date` 是建造年代，从权威页（官方网站、UNESCO、所在机构）取，`date.source_url` 必填；照片年份写进 `image.photo_credit`。
5. **`data/` 与 `content/` 中出现"待核""待补""待确认""TODO"字样 → 构建失败。** 核不到的作品不入库（规格 D-20）。待核事项只写在分片目录的 `_todo.md`，不进数据。
6. 作品墙年代分段仍按 `date.start` 派生，不改。

**影响**：`03-schema.md` 2.1、1.7、第 9 节；`data/works.json` 示例；各章清单里的"待核"项在生产时清零。

---

### M5 对比与辨认练习的选项可以是自绘 SVG（要点 1a）

**问题**。2.7 有 5 组对比的两个选项是自绘版式，`options[].work` 必须是作品 id，落不进数据。

**定案**：加字段，不把 SVG 伪装成作品。

- `compare.options[]` 与 `identify.options[]` 新增 `svg`: `string|null`，值为 `"assets/svg/<名>.svg"`。
- `compare.options[].work` 类型改为 `string|null`。**`work` 与 `svg` 恰有一个非空**；`svg` 非空时 `view` 必须为 `null`。
- `identify.options[]`：`label`、`work`、`svg` 至少一个非空。
- SVG 选项没有署名行，没有收藏按钮；揭晓前后显示相同。
- 路径写法统一：**数据文件里一律写 `assets/svg/<名>.svg`**（`diagram_svg`、`tasks.examples[].svg`、`options[].svg`）；**正文短代码里一律写不带路径和扩展名的 `<名>`**。
- 自绘 SVG 的硬性要求（写入 03-schema 新增 8.5）：
  1. 文件名 `^[a-z0-9]+(-[a-z0-9]+)*$`，带章前缀防撞名：概念与练习用图 `c<章号去点>-<名>`（`c27-tracking-loose`），link_only 示意图 `w-<作品 id>`。
  2. 必须有 `viewBox`、`<title>`（一句客观描述，充当 alt）；不得含 `<script>`、`<image>`、外部引用、`<foreignObject>`。
  3. 线条与文字用 `currentColor`；需要的少量色块用固定色，深浅色下都要可辨。内联时由构建给 `id` 加前缀防冲突。
  4. 版式类 SVG 的 `viewBox` 宽固定 360；正文样张字号不小于 13 个单位（手机全宽显示时约等于 13 px）。SVG 不会自动换行，多行文字用 `<tspan>` 逐行排。
  5. 字体类别本身是考点时（宋、黑、楷、衬线、无衬线），文字**转成路径**，字形只能取自开放字体许可的字体（思源宋体、思源黑体、霞鹜文楷、Source Serif、Source Sans），在 `/about/` 列出。字体类别不是考点时（字距、行距、对齐、层级），用 `<text>` 并继承页面字体。

**影响**：`03-schema.md` 3.2、3.5、新增 8.5、第 10 节变更记录；`04-templates.md` C-Compare、C-Identify；`chapters/2.7.md` 第 9 节第 4 条销项。

---

### M6 改一处新增"对比度"参数（要点 1b）

**定案**：`params[].param` 枚举新增 `"contrast"`；值域 0–200，100 为原图；实现 `filter: contrast(v/100)`；控件 `slider` 或 `toggle`。`compare.options[].view.filter` 同步允许 `contrast`。串联顺序改为 brightness → contrast → saturation → temperature。`answers.values` 的键相应可为 `contrast`。在第 10 节变更记录登记。2.6 的 `edit-2-6-03` 可按原计划改用对比度。

**影响**：`03-schema.md` 3.2、3.3、7.2、第 10 节；`04-templates.md` C-Edit；`chapters/2.6.md` 第 5 节。

---

### M7 色温不用 SVG 滤镜，改为正片叠底色层（iOS Safari）

**问题**。现方案是 `filter: url(#vt-temp)` 加 `feColorMatrix`，"不支持时"回退到 soft-light 色层。风险有三：WebKit 对 CSS 引用的 SVG 滤镜走软件渲染，大图上拖滑块会卡；滤镜参数改了以后 WebKit 常不重绘，要靠重设样式触发；"是否支持"无法可靠探测（`CSS.supports` 返回真不代表渲染正确），回退分支实际上触发不了。我没有真机可测，所以不赌这条路。

**定案**：全平台只用一种实现，纯 CSS，无 SVG 滤镜。

- 结构：`.vt-edit-stage { position: relative; isolation: isolate; }` 内放 `<img>`，其上一层 `.vt-temp { position: absolute; inset: 0; mix-blend-mode: multiply; pointer-events: none; }`。正片叠底等于按通道乘系数，效果与原 `feColorMatrix` 同类。
- 取值 `v ∈ [−100, 100]`，`k = |v| / 100 × 0.30`：
  - 暖（v > 0）：色层 `rgb(255, 255×(1−0.35k), 255×(1−k))`
  - 冷（v < 0）：色层 `rgb(255×(1−k), 255×(1−0.35k), 255)`
  - v = 0：色层 `display: none`
  - 亮度补偿：`<img>` 的 `brightness()` 再乘 `(1 + 0.45k)`
- `<img>` 上的滤镜串：`brightness(b × 补偿) contrast(c) saturate(s)`。
- 回退：`CSS.supports('mix-blend-mode', 'multiply')` 为假时，色层改普通半透明（暖 `#ff9a3c` / 冷 `#3c8cff`，`opacity: k × 0.5`）。
- `view.filter.temperature` 的静态对比用同一实现。
- 删除 schema 3.3 里的 `url(#vt-temp)` 描述、样张里的内联 `<filter>`。`00-decisions.md` 第三节的"sepia + hue-rotate 组合"一并删去。

**阶段 3 验收**：iPhone Safari 上拖动色温滑块连续跟手，松手后与桌面 Chrome 同值截图目测一致。

**影响**：`03-schema.md` 3.3；`04-templates.md` C-Edit；`sample/chapter-sample.html`；`00-decisions.md` 第三节。

---

### M8 不加 `canvasOk`；清掉 01-sources 与 D-13 的矛盾（要点 1f）

**定案**：
- **不加 `canvasOk` 字段。** D-13 已定不读像素，CORS 与否对本站没有任何行为差别；加了只会让 30 个代理多测一项用不上的东西。
- `01-sources.md` 第 7 节第 4 条：删去"没有 CORS 的标记 `canvasOk:false`"，改为"记录状态码与 `Content-Type`"。
- `01-sources.md` 第 7 节第 7 条现写"改一处只用于 PD、CC0、CC BY、CC BY-SA 和 Unsplash License"，与 D-13、schema 3.3 冲突。改为"**改一处与带 `view` 的对比只用 PD、CC0**"。
- `01-sources.md` 第 1 节总表"改一处"一列保留作背景，表前加一句"本站实际规则以 D-13 为准"。
- `01-sources.md` 2.9 写的 `"license": "Unsplash License"` 改为 schema 的写法：`code: "free-embed"`，`note: "Unsplash License"`。

**影响**：`01-sources.md`。

---

### M9 短代码与 frontmatter：解析方式定死，补三处语法（要点 2）

**问题**。
- 现方案让 remark 先解析 Markdown 再找 `{{…}}`。Astro 默认开 smartypants，会把 `caption="…"` 的直引号改成弯引号；说明文字里的 `*`、`_` 会把文本节点拆开。两者都会让正则失配。
- `.md` 里不能直接渲染 Astro 组件，"替换成 MDX 组件节点"对纯 Markdown 走不通。
- 1.1 要"同一作品分四步、每步显示不同标注"，但同一作品每章只有一条 note，没有办法只显示其中几条。
- 模板要求"书法引出的段落带左侧竖线"，Markdown 里没有标记方式。

**定案**（改 03-schema 8.4，实现提示改为强制）：

1. **分段渲染**。不用 Astro 自带的 Markdown 渲染。`src/lib/chapter.ts` 导出 `parseChapter(raw)`，对**原始文本**按行处理：
   - 按固定 `##` 标题切段，得到 `sections[{ anchor, title, blocks }]`；
   - 段内独占一行、匹配 `^\{\{(work|fig|gallery|svg|ex|task|video)\s[^{}]*\}\}$` 的行切为 `{ type: "shortcode", name, args }`；
   - 其余连续文本为 `{ type: "md", source }`，先把行内短代码（`term`、`worklink`、`ch`）替换成 HTML 字符串，再交给 Markdown 处理器（关闭 smartypants）转 HTML。
   - 页面模板遍历 `blocks`：`md` 块用 `set:html`，`shortcode` 块渲染真正的 Astro 组件。
   - 代码块（```` ``` ````）内不处理短代码。
2. `{{work}}` 新增两个可选参数：`show=a1,a3`（只显示列出的标注 id，默认全部）、`text=off`（不显示精讲文字，默认 on）。1.1 的四步示范即用同一作品四次、各带不同 `show`。
3. **书法入口标记**：以 `✎` 开头的引用块。
   ```markdown
   > ✎ 写一个字时的重心：「戈」字一笔斜钩就能把整个字撑住。
   ```
   渲染为 `<aside class="vt-bridge">`（左侧竖线 + "从书法看"小标）。第二部分每章"概念"段少于 2 个 → 警告。
4. 参数值限制：`caption="…"` 内不得出现 `"`、`|`、`{`、`}`；需要引号用「」。
5. `{{work ID}}` 所在章没有该作品的 note 且未写 `note=` → 失败。`{{ch}}` 指向 `status: draft` 的章 → 渲染为纯文字并警告；验收时不得有 draft。
6. frontmatter：所有字符串值一律加英文双引号（防 `: ` 截断）；`id` 必须加引号；`updated` 按字符串校验；`words` 字段删除，字数由构建统计。
7. 正文禁用 Markdown 图片语法 `![]()` 和 `<img>`，出现即失败（图片只能经短代码进入，保证每张图有记录）。

**影响**：`03-schema.md` 8.2、8.4、第 9 节；`04-templates.md` T-SEE、T-LANG；`05-deploy.md` 1.1（"remark 插件补 base"改为 `parseChapter` 内补 base）。

---

### M10 C-Stage：加载策略、对齐、极端比例、回退（要点 3）

**问题与定案**，逐条：

1. **去掉 `referrerpolicy="no-referrer"`。** 01-sources 的实测都带着 Referer；不带 Referer 的热链没测过，Wikimedia 近两年又在收紧对来路不明请求的限流。图片用浏览器默认策略（只发来源站的 origin）。页面也不得设置全局 `no-referrer`（否则 YouTube 嵌入报错 153，见 01-sources 6.1）。
2. **不用 `srcset`。** 三档按使用场景固定：

   | 场景 | 档位 |
   | --- | --- |
   | 作品墙、C-Gallery、章节卡封面、品味库列表、任务示例、取景框小地图 | `thumb` |
   | C-Stage（精讲、图例、练习、作品页、今日一图） | `display` |
   | 看大图放大后；`frame.size < 0.5` 的取景框；`view.crop` 宽 `< 0.5` | `large` |

   `<img>` 写 `width` / `height` 属性（由 `display_w` 和 `aspect` 算出），`loading="lazy"`、`decoding="async"`。每页首屏第一张图不加 lazy。
3. **标注对齐**。舞台容器 `aspect-ratio: <aspect>`，`<img>` 用 `width:100%; height:100%; object-fit: contain`，标注 SVG 与 `<img>` 同盒。图片 `load` 后比较 `naturalWidth / naturalHeight` 与 `aspect`，相差超过 1% 时把容器的 `aspect-ratio` 改成实际值（坐标相对图片，改完仍然对齐）。构建期另有校验（M15）。
4. **极端比例**。
   - 竖长图（`aspect < 0.6`，立轴）：舞台高度上限 `80svh`，图在中性灰舞台内居中。
   - 横长图（`aspect > 2.5`，手卷段）：舞台改"横向滑动"模式：高度 `min(60svh, 420px)`，横向滚动，标注层随图滚动；`field` 为 `chinese_art` 时初始滚到最右端，并提示"从右往左看"。
   - 录入规则：`aspect` 超出 `[0.3, 6]` 的图必须用 IIIF 区域截段。
5. **看大图不自写双指缩放。** 全屏层内是一个 `overflow: auto` 的容器，图初始宽 100%，提供"1× / 2× / 4×"按钮改变图宽，用原生滚动平移；标注层同盒随之放大。点 2× 时才把 `src` 从 `display` 换成 `large`，按钮旁写"高清图较大"。页面 viewport 不禁用缩放。返回键关闭保留。
6. **加载失败回退**。
   - 组件初始化时先查 `img.complete && img.naturalWidth === 0`（错误可能早于脚本绑定）。
   - 15 秒超时从图片进入视口算起（IntersectionObserver），不是从页面加载算起。
   - 首次失败自动重试一次（3 秒后）；再失败显示回退卡。
   - **练习揭晓前的回退卡不显示作品名与作者**，只显示"图片暂时无法加载 · 重试 · 到来源页看"。对比练习任一张失败时，提交按钮旁提示"两张图都显示后再作答"。
   - 无脚本时靠 `alt` 文字兜底；`alt` 不写作者名与作品名（M17 规则 6）。
7. **署名**。C-Figure 的署名行常显，不折叠（规格 5.1"每张图下方显示"）。C-Gallery 与揭晓前的练习用折叠的"ⓘ 来源与许可"，**任何时候都能点开**（CC BY / BY-SA 的署名不能以作答为前提），折叠标题注明"展开会看到作者和作品名"。`image.region` 非空且许可为 CC BY / BY-SA 时，署名行自动加"（经裁切）"。`institution` 为 `null` 且不是建筑或电影时显示"收藏机构未载，见来源页"。

**阶段 3 验收**：真机上断开一个图源域名后，对比练习不泄露作者；立轴与手卷段各看一件。

**影响**：`04-templates.md` C-Stage、C-Figure、C-Gallery、C-Credit、T-WALL；`sample/chapter-sample.html`。

---

### M11 C-Compare：手机上两张图必须同屏

**问题**。现设计手机上 A、B 上下排、各占满宽。两张竖图叠起来超过两屏高，使用者只能来回滚，看一张忘一张。对比是全站的核心练习（规格第 2 节第 2 条），这是最大的可用性风险。

**定案**：
- 手机布局：两张图 `aspect` 都 ≤ 1 时**左右两列**；否则上下排，每张 `max-height: 38svh`、`object-fit: contain`。两种情况下 A、B 与题干都在一屏内。
- 点任一张进入全屏比较层：单张全屏显示，底部"A | B"切换钮（原位切换，适合同一作品改一处前后的对比），支持左右滑动切换；带 M10 的 1× / 2× / 4×。
- 左右两列时每张约 165 px 宽，用 `display` 档（不用 thumb），保证全屏层不用重新加载。
- 选项 key 的圆钮在图下方，触控区 ≥ 44 px；点图是"放大"，不是"选择"（原设计"点图或点圆选择"与放大冲突，取消点图选择）。

**影响**：`04-templates.md` C-Compare；`sample/chapter-sample.html`。

---

### M12 C-Edit 取景框：交互方式与源图分辨率校验

**问题**。
- 现设计在小缩略图上拖一个矩形。`frame.size: 0.2` 时矩形只有约 25 px 宽，手指按不准。
- 取景框把图放大 `1 / size` 倍，源图不够大就是一片马赛克（见 M3）。

**定案**：
- 小地图高度不小于 160 px；**在小地图任意位置按下或拖动，取景框中心就跟到手指处**，不要求按中矩形；小地图 `touch-action: none`，主画面不拦截滚动。方向微调按钮保留。
- 取景框与 `view.crop` 的取图：`size`（或 crop 宽）≥ 0.5 用 `display`，< 0.5 用 `large`。
- 校验（失败）：所用档位的像素宽 × `size`（或 crop 宽）≥ 600。
- `frame.size` 下限 0.15。

**影响**：`04-templates.md` C-Edit；`03-schema.md` 3.3、第 9 节。

---

### M13 搜索：作品、作者、术语用自建索引，Pagefind 只管正文全文

**问题**。Pagefind 对中文靠构建期分词，浏览器端不对查询分词。短的专名（"倪瓒""飞白"）如果索引时被切成单字，整词查询就可能查不到。作者和术语恰恰是最常搜的。这一点我没有当天实测，所以不把核心搜索压在它上面。

**定案**：
- 构建时生成 `search-index.json`：章节（章号、标题中英、summary）、作品（id、`title` 三种、`creators` 中英、`summary`、`part_label`）、术语（`zh`、`en`、`aliases`、`short`）。搜索页对它做不分大小写的**子串匹配**，结果排在上面，按"章节 / 作品 / 术语"分组。
- Pagefind 继续做章节正文全文检索，结果排在下面，标"正文中提到"。`<html lang="zh-CN">`；作品页与术语表页加 `data-pagefind-ignore`，避免与自建索引重复。
- Pagefind 初始化失败时（本地直接开文件、索引缺失），搜索页仍可用自建索引。

**阶段 3 验收**：线上子路径下搜"倪瓒""伦勃朗""Vermeer""飞白""留白""构图"六个词，每个都有结果且点开正确。

**影响**：`04-templates.md` T-SEARCH；`05-deploy.md` 1.2、第 6 节。

---

### M14 localStorage：防 iOS 自动清除，补删除标记

**问题**。
- iOS Safari 对站点脚本可写的存储有 7 天上限：连续 7 天（按 Safari 使用日计）没有打开过的站点，localStorage 会被清空。品味库是要攒几个月的东西，这等于定期丢数据。添加到主屏幕的网页应用不受此限。
- 合并导入按 `updated_at` 新者胜，但"取消收藏"是直接删条目，另一台设备的旧数据一合并就复活。

**定案**（改 03-schema 第 7 节，`version` 仍为 1，都是加可选字段）：
1. 顶层新增 `"meta": { "last_export_at": "ISO|null", "records_since_export": 0 }`。每次新增或修改收藏、作答、任务时计数加一；导出成功后清零并写时间。
2. 距上次导出超过 7 天且 `records_since_export ≥ 5`（或从未导出且记录 ≥ 5 条）时，首页与 `/me/` 顶部显示一条可关闭的提示："你有 N 条新记录还没备份 · 去导出"。
3. `/me/data/` 增加说明："iPhone 上一周不打开本站，Safari 可能清掉记录。把本站'添加到主屏幕'可以避免。"提供 `manifest.webmanifest`（`display: standalone`，`start_url` 与 `scope` 用 `BASE_URL`）。站点加载时调用一次 `navigator.storage.persist()`（有则调，结果不提示）。主屏幕应用与 Safari 的存储互相独立，说明里写明"换过去之前先导出再导入"。
4. 取消收藏改为软删除：`favorites[id]` 保留，写 `"deleted": true` 并更新 `updated_at`；页面按未收藏处理；合并时照常比较 `updated_at`。重新收藏时去掉该标记。
5. 所有用户输入（理由、标签、分析、反思，含导入来的）一律用文本节点渲染，不拼进 HTML。
6. 导出在不支持文件下载的环境（主屏幕应用）改用系统分享；复制到剪贴板保留。

**影响**：`03-schema.md` 7.2、7.3；`04-templates.md` T-HOME、T-ME、C-Fav、C-DataIO；`05-deploy.md` 第 6 节。

---

### M15 构建期校验补充（要点 4）

现有 16 条保留（第 12 条因 `appearances` 改派生而删除）。**新增，均为失败**：

1. `data:merge` 的全部冲突规则（M2）。
2. `data/`、`content/` 中出现"待核""待补""待确认""TODO"（M4）。
3. 图片 URL 形态：全部 HTTPS；Commons 必须是 `upload.wikimedia.org`、宽度在标准集合内、不含 `Special:FilePath` 与 `utm_`；三档属于同一文件、同一 `region`、同一 `seek`（按 M2 的身份键比较）；各图源档位符合 M3 的表。
4. `aspect` 在 `[0.3, 6]`；`display_w ≥ 500`；取景框与裁切的分辨率规则（M12）。
5. 标注几何：`region.box` 的 `x+w ≤ 1`、`y+h ≤ 1`；`swatch.hex` 合法；`label` ≤ 40 字。
6. `compare`：`work` / `svg` 互斥；两个选项不得同为"同一作品且 `view` 都为 `null`"。
7. **陌生作品分析的作品全站只出现这一次**（现规则只查本章，见 M17）。
8. CC BY / BY-SA：`license.version`、`license.url`、`license.attribution` 都非空；台北故宫的 `attribution` 含 `CC BY 4.0 @ www.npm.gov.tw`。
9. `cover` 指向的作品 `embed: "image"`。
10. 自绘 SVG 符合 M5 的要求（有 `viewBox` 与 `<title>`，无脚本、无外链）；数据与短代码引用的 SVG 文件都存在。
11. 视频：`start` 为整数；`duration > 1200` 秒的必须有 `end`，且 `end − start ≤ 900`，否则只能放进"延伸链接"，不得嵌入。
12. **产物扫描**（对 `dist/`）：所有 `<img>` 的远程 `src` 必须出现在 works 的 `image.*` 中；不得有第三方脚本、字体、统计请求；每页有 `noindex`；`link_only` 作品的页面里没有它的 `<img>`。
13. 子路径校验必须在带 `SITE_BASE` 的那次构建上跑（base 为 `/` 时该项恒真，没有意义）。CI 用带 base 的构建跑全部校验。

**新增，警告**：

14. 对比与辨认练习的 `question` 里出现该题作品的作者名或作品名。
15. 第二部分每章书法入口块少于 2 个；整章没有任何 `chinese_art` 作品。
16. `link_only` 作品的 `source_url` 是维基百科。
17. 术语在全站一次都没被 `{{term}}` 引用。
18. 第三、四部分辨认练习的 `explanation` 不足 40 字。

**关于"两种 base 兼得"**：现方案（环境变量切换，本地默认 `/`，CI 用 `/<repo>/`）成立，不改。补两句写进 05-deploy：其一，这是**两次不同的构建**，不是一份产物两处可用，本地验收的是 `/` 构建，线上验收的是子路径构建，两边都要过第 6 节清单里的链接与搜索项；其二，`url()` 帮手要对 `BASE_URL` 末尾有无斜杠做归一。另加 `src/pages/404.astro`（GitHub Pages 会用 `dist/404.html`）。

**影响**：`03-schema.md` 第 9 节；`05-deploy.md` 1.1、第 6 节。

---

### M16 链接检查：在限流环境下怎样诚实地判定"可达"（要点 4）

**问题**。Commons 对脚本 429，台北故宫断连，AIC、LoC、Smithsonian 网页、Met 藏品页对脚本返回 403 或校验页。脚本的 HEAD 结果既不能证明可达，也不能证明不可达。按现方案跑，要么全红，要么有人把 403 当通过。

**定案**：

1. **"图片可达"的定义改为：在真实浏览器里作为 `<img>` 加载成功（`naturalWidth > 0`）。** 这才是使用者遇到的情形，也顺带带上了真实的 Referer。
2. **站内体检页** `/about/check/`（生产站保留，不进导航，`noindex`）：读取全部作品的三档 URL，按"每个域名同时 1 个、全局同时 4 个、同域名间隔 300 毫秒"逐张加载，显示进度；记录每张成功与否、实际宽高；与 `aspect`、`display_w`、`large_w` 比对（宽高比差 > 1% 或宽度不符即标出）；结果可复制为 JSON。使用者也能在自己手机的网络下跑一遍。
3. **脚本 `npm run linkcheck` 只做它做得了的事**：
   - 每个域名并发 1；Commons 每秒不超过 1 次；遇 429 按 `Retry-After` 退避；连接被重置时该域名暂停 5 分钟。
   - 结果写入 `.linkcheck-cache.json`（不提交），7 天内成功过的不重查，可断点续跑。
   - 优先走接口批量确认：Commons `imageinfo`（一次 50 个文件，同时核许可字段）、Met `objects/<id>`、IIIF `info.json`、YouTube oEmbed。
   - User-Agent 写工具名与版本；是否附项目仓库地址作联系方式由用户决定，未获同意前用不含个人信息的通用 UA，并把 Commons 的间隔放宽到每 7 秒 1 次。
4. **每条链接的结果只有四种，不许合并**：
   - `ok`：2xx（图片还须 `Content-Type: image/*`）；
   - `dead`：404、410、域名不存在、Commons 400；
   - `blocked`：403 校验页、429、连接重置、超时——**不算通过，也不算失败**；
   - `browser_ok`：脚本 `blocked`，但在真实浏览器里打开或加载成功。
5. **验收口径**（写入规格阶段 1、3、4 的验收说明与 05-deploy 第 6 节）：
   - 图片：体检页 100% 成功（三档都算）。这是硬门槛。
   - 来源页、许可页、机构页、视频页：`dead` 为 0；`blocked` 的条目中，全部 `link_only` 作品的 `source_url`（这是它们唯一的入口）和其余条目的 10% 抽样，须在真实浏览器里逐个打开，转为 `browser_ok`。
   - 报告逐项写四个数，并列出仍为 `blocked` 的条目清单，原文写"来源站拒绝自动访问，未能验证"。**不得写"全部可达"**，除非 `blocked` 为 0。
6. 录入期的"实测"沿用同一口径：分片里每件作品记 `verified` 日期；当天图源断连的，记入本章 `_todo.md`，不写 `verified`，不入库。

**影响**：`03-schema.md` 第 9 节末"链接检查"；`04-templates.md` 路由表与组件清单（加 `/about/check/`）；`05-deploy.md` 第 6 节；`DECISIONS.md` 新增一条。

---

### M17 "陌生作品"必须真的陌生；给生产的硬规则

**问题**。2.7 的陌生作品分析用布拉德利《Chap-Book 蓝衣女子》，但它在 2.1 已经是留白的图例和 `cmp-2-1-06` 的选项，4.3 也用。规格 4.1 第 6 条要的是"一件没讲过的作品"；现校验只查本章，拦不住。

**定案**：
- 规则改为：`analysis` 类型（第二部分的 `ana-2-X`）所用作品，**全站不得有其他任何出现**（M15 第 7 条）。
- `chapters/2.7.md` 第 6 节换一件作品（同为 Cooper Hewitt CC0 的另一张 1890 年代美国海报即可）；Chap-Book 留给 2.1 与 4.3。
- 其余给生产子代理的规则见第四节。

**影响**：`03-schema.md` 2.5、3.4、第 9 节；`chapters/2.7.md`。

---

### M18 `videos.kind` 的含义与两处许可风险的处理

**定案**：
1. `kind: "museum"` 的含义改为"博物馆或机构官方讲解"（2.6 的 Salk Institute 官方视频归此）。枚举值不变。
2. **修复版影片的字卡不用。** 2.7 的 `wiene-caligari-title-1920` 取自 2014 年修复版的片名字卡；修复版重制的字卡可能是新作品，PD 结论不稳。换成影片正片画面里带字的一帧，或 Commons 上该片 1920 年原版海报（确认 PD 模板后）。规则推广：影片帧只取正片画面，不取片头片尾字卡与修复方标识。
3. **室内建筑照片逐件看 Commons 文件页有无删除讨论。** 2.6 的瓦尔斯温泉浴场石墙是室内照片，瑞士的全景自由不覆盖室内，该文件在 Commons 上有被删的可能。保留，但登记一件备选（同章已有萨尔克研究所可顶替先看再讲的位置），并在 `license.note` 写明核验日未见删除模板。

**影响**：`03-schema.md` 第 5 节；`chapters/2.7.md`、`chapters/2.6.md`；`01-sources.md` 2.12。

---

## 三、建议项（可选，共 8 条）

1. **进度按练习算，不按访问算。** 首页学习路径的进度条现为"已访问章节数"。改为第二部分显示"已作答练习 / 全部练习 · 已完成任务 / 全部任务"更符合"练习为重心"。数据都在 localStorage 里，不动 schema。
2. **概念段设字数上限。** 每章正文 4000–6000 字，加上 15 件 × 150–300 字的精讲，使用者要读近万字才到对比练习。建议"概念"段不超过 1800 字，其余篇幅留给练习的解析。段的顺序是规格定的，不动。
3. **辨认练习优先考看得见的东西。** `id-4-1-05`（"这张 1911 年的彩色照片是怎么得到的"）在画面上看不到色边时就是纯知识题。清单里已自注了这一点；看不到色边就换题。
4. **id 锁文件。** 首次上线后生成 `data/_id-lock.json`，之后构建发现已发布的 id 消失即失败，防止使用者的收藏与作答失联。
5. **改一处再加一个"眯眼"参数**（`blur`，`filter: blur()`），对 2.2 的明度结构和 2.1 的"通篇"很有用。本轮不加，留到第二部分写完后按 schema 变更记录的流程追加。
6. **同一章台北故宫图不超过 8 张**，且不要连续排在一起。该站对并发敏感，两个章节清单都记录了连接被重置。
7. **看过的图例可折叠。** 第二部分每章约 40–50 张图。懒加载已能控制流量；可再给"跨领域精讲"的每张卡加"收起"，方便第二次来只做练习的人。
8. **`/about/` 写清四件事**：图片来自哪些机构及各自许可；自绘示意图所用开放字体；本站不收集任何数据；记录只存在本机及备份方法。

---

## 四、给生产子代理的补充规则

写章节与数据的子代理在开工前读这一节。

**id 与分片**
1. 作品 id 只用 `data/_parts/_registry.json` 里的。本章是 owner 的写完整记录到 `works.json`；不是 owner 的只在 `works.patch.json` 写本章那条 note。
2. 不写 `appearances`、`videos.chapters`，由合并脚本派生。
3. 需要换图或加作品：在本章 `works.json` 用新 id 建完整记录，并在本章 `_todo.md` 写一行说明，等总控更新登记表。
4. 术语只用 `_terms.json` 里的 id；本章是 owner 的术语写进本章 `glossary.json`。

**图片**
5. 三档 URL 严格按 M3 的表拼，不自创宽度。`aspect`、`display_w`、`large_w` 用临时下载的图量出来，量完删除。
6. `alt` 只客观描述画面，不写作者名、作品名、风格名，不写评价。
7. 台北故宫的图先看有没有色卡和装裱，有就用 `pct:` 区域裁掉，三档同区域，标注坐标相对裁切后的图。
8. Met 的图只有约 600 px。要让人看细节的作品，先找 Commons 上的同图镜像。
9. 影片帧只取正片画面。三档都请求到 200 再入库。
10. 任何一项核不到（许可、作者、年代、URL 当天不通），该作品不入库，记入 `_todo.md`。数据和正文里不得出现"待核"二字。

**年代**
11. 有纪年用纪年；只有朝代时按 M4 的表填 `start` / `end`，`precision: "dynasty"`。建筑年代从权威页取并填 `date.source_url`。不凭记忆写年份。

**练习**
12. 对比练习的题干问"看到什么""眼睛怎么走""哪里更重"，不问"是谁画的""属于什么流派"。题干与选项 `label` 里不出现作者名、作品名。
13. 解析必须指到画面上的具体位置（哪个角、哪条线、哪块颜色），让使用者能回头在图上找到。
14. `preferred` 为某一项时，解析要说清另一项为什么也有人选；真的两可就填 `null`。每章至少 1 组、至多 3 组开放题。
15. 同一作品改一处的对比（带 `view`）与改一处交互只用 PD、CC0 的图；台北故宫的图（CC BY）不做。
16. 陌生作品分析的作品，全站别处不得出现。选定后在登记表里查一遍 `used_by`。
17. 辨认练习的依据至少举两个画面上看得见的特征。
18. 改一处的取景框：算一下"所用档位像素宽 × `frame.size`"是否 ≥ 600，不够就换图源或放大 `size`。

**正文**
19. 每章"概念"段至少 2 处书法入口，写成以 `✎` 开头的引用块；先讲书法里的现象，再接到通用概念。
20. 块级短代码独占一行，前后各空一行。`caption` 里不用 `"`、`|`、`{`、`}`。不用 Markdown 图片语法。
21. frontmatter 的字符串值全部加英文双引号。
22. 自绘 SVG 按 M5 的要求命名与制作；只画抽象几何，不描摹原作，不描摹商业字体。
23. 长视频（超过 20 分钟）必须定出起止时间，片段不超过 15 分钟；定不出来就放进延伸链接，不嵌入。

---

## 五、章节清单抽查（2.6、2.7 全文，2.1 的练习部分，4.1 的辨认部分）

**对比练习是否在考眼睛**：是。题干几乎都落在看得见的东西上："哪一件的墨更湿润""只看褶子的形状，哪件面料更厚重""哪面墙是一层层砌的，哪面是一次浇的""把手机拿远到一臂外，哪张先知道是什么展"。解析也都回到画面证据（墨的边缘、高光与折痕、接缝与层理）。"同一作品改一处"的几组（德加裁掉空地板、北斋裁掉富士、罗特列克裁掉顶部字块）正是规格第 2 节要的第二类对比，设计得好。需要留意的只有两处：依赖细节的几组压在 600 px 的 Met 图上（M3、M12）；4.1 的 `id-4-1-05` 偏知识（建议 3）。

**书法入口是否落实**：落实了，而且不是贴标签。2.1 从形制、重心、行气、布白、章法进入构图；2.6 从飞白枯笔、纸与绢吃墨、斜着看碑进入质感；2.7 从界格、乌丝栏、引首—正文—题跋进入网格与层级。先看再讲也把使用者最熟的《祭姪文稿》《九成宫》放在第一屏。缺的只是 Markdown 里的标记方式（M9 第 3 条）。

**事实与许可风险**：
- 倪瓒《容膝斋图》按"元 1271–1368"录入会与画上 1372 年的纪年冲突（M4 第 3 条）。
- 穆夏《JOB》Commons 标 1894，通行著录是 1896；图拉真铭文的 113 年是推定。清单已自注，入库前必须定下来。
- 《卡里加利》片名字卡取自修复版（M18 第 2 条）。
- 瓦尔斯温泉浴场室内照片（M18 第 3 条）。
- 米勒-布罗克曼的 `source_url` 暂用维基百科，且对象是"系列"而非单件；入库前换成机构藏品页并定到单张，否则不入库。
- 台北故宫的图大量使用区域裁切，属于对 CC BY 作品的改动，署名处要注明（M10 第 7 条）。
- 两章都如实记录了"台北故宫 display 档当天未复测""B 站未人工核查"，没有把没测的写成测过，这一点做得对；这些条目按 M16 第 6 条处理，复测通过前不入库。

---

## 六、与规格的偏离

| 偏离 | 判断 |
| --- | --- |
| 今日一图由"随机"改为按日期固定（D-15） | 可接受，更像练习 |
| 改一处只用 PD、CC0，比规格 5.2 更严（D-13） | 可接受 |
| B 站备选多数为"暂无官方版本"（D-21），规格 5.3 要"每条同时提供" | 可接受，已有决策记录；不链搬运是对的 |
| 练习揭晓前隐藏署名（D-29），图例署名折叠 | 需按 M10 第 7 条修正：图例常显；练习中折叠但随时可展开 |
| 陌生作品在别章出现过 | 违背规格 4.1 第 6 条，按 M17 修正 |
| 对比练习手机上不能同屏 | 不违背条文，但损害规格第 2 节第 2 条的核心练习，按 M11 修正 |
| 首页进度按访问计、每章阅读量近万字 | 与第 1 节"重心是练习"有张力，见建议 1、2 |

没有发现违背规格硬性要求且无法修正的设计。
