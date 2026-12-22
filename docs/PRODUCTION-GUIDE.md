# 生产指南（写一章时照做的唯一定稿）

- 适用：阶段 1、2 写章节正文与数据的生产子代理，以及搭站子代理查对写法。
- 版本：v1.1（2026-11-25），与 `docs/phase0/03-schema.md` v1.1 同步。schema 结构此后不再改；本指南与 schema 冲突时以 schema 为准，并报告总控。
- 依据：架构评审 `docs/phase0/REVIEW-architecture.md` 的 M1–M18 与第四节"给生产子代理的补充规则"。

**写一章只读三样**：本指南 + `docs/phase0/03-schema.md` + 本章清单 `docs/phase0/chapters/<章号>.md`。另外开工时打开 `data/_parts/_registry.json`（作品 id）和 `data/_parts/_terms.json`（术语 id）查 id。

---

## 1. 写一章要交什么

| 产出 | 路径 | 说明 |
| --- | --- | --- |
| 正文 | `content/<部分目录>/<slug>.md` | 部分目录：`see` / `language` / `styles` / `fields` / `out`；slug 见 `02-toc.md` |
| 本章为 owner 的作品 | `data/_parts/<章号>/works.json` | 完整记录（第 4.2 节） |
| 别章为 owner、本章要写 note 的作品 | `data/_parts/<章号>/works.patch.json` | 只写本章那一条 note（第 4.3 节） |
| 练习 | `data/_parts/<章号>/exercises.json` | 第 8 节 |
| 拍摄任务 | `data/_parts/<章号>/tasks.json` | 第 9.1 节，只第二部分 |
| 视频 | `data/_parts/<章号>/videos.json` | 第 9.2 节 |
| 本章为 owner 的术语 | `data/_parts/<章号>/glossary.json` | 第 9.3 节 |
| 自绘 SVG | `assets/svg/<名>.svg` | 第 10.6 节 |
| 待核事项 | `data/_parts/<章号>/_todo.md` | 第 4.6 节；不进数据 |

- `<章号>` 原样带点：`data/_parts/2.3/`。
- 本章没有某类条目时，该文件写 `{ "version": 1, "items": [] }`。
- **不要碰** `data/*.json`（合并脚本的输出）、`_registry.json`、`_terms.json`（只由总控改）、别章的分片目录。

**流程**：

1. 读本章清单，列出要用的作品；逐件在 `_registry.json` 里查 id，看本章是 `owner` 还是在 `used_by` 里。清单里的旧 id 若在某条的 `replaces` 里，改用该条的 `id`。
2. 本章是 owner 的作品：按第 11 节的速率规则核许可、作者、年代、三档 URL，量 `aspect` / `display_w` / `large_w`，写完整记录。核不到就不入库，写 `_todo.md`。
3. 写正文（第 10 节），同时写练习、任务、视频、术语。
4. 按第 13 节自检。

---

## 2. 二十三条硬规则（架构评审第四节，原样照做）

**id 与分片**

1. 作品 id 只用 `data/_parts/_registry.json` 里的。本章是 owner 的写完整记录到 `works.json`；不是 owner 的只在 `works.patch.json` 写本章那条 note。
2. 不写 `appearances`、`videos.chapters`，由合并脚本派生。（`glossary.chapters` 同样不写。）
3. 需要换图或加作品：在本章 `works.json` 用新 id 建完整记录，并在本章 `_todo.md` 写一行说明，等总控更新登记表。
4. 术语只用 `_terms.json` 里的 id；本章是 owner 的术语写进本章 `glossary.json`。

**图片**

5. 三档 URL 严格按 schema 2.2.1 的表拼（本指南第 5 节），不自创宽度。`aspect`、`display_w`、`large_w` 用临时下载的图量出来，量完删除。
6. `alt` 只客观描述画面，不写作者名、作品名、风格名，不写评价。
7. 台北故宫的图先看有没有色卡和装裱，有就用 `pct:` 区域裁掉，三档同区域，标注坐标相对裁切后的图。
8. Met 的图只有约 600 px。要让人看细节的作品，先找 Commons 上的同图镜像。
9. 影片帧只取正片画面。三档都请求到 200 再入库。
10. 任何一项核不到（许可、作者、年代、URL 当天不通），该作品不入库，记入 `_todo.md`。数据和正文里不得出现"待核"二字。

**年代**

11. 有纪年用纪年；只有朝代时按 schema 1.8 的表填 `start` / `end`，`precision: "dynasty"`。建筑年代从权威页取并填 `date.source_url`。不凭记忆写年份。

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
22. 自绘 SVG 按 schema 8.5 的要求命名与制作；只画抽象几何，不描摹原作，不描摹商业字体。
23. 长视频（超过 20 分钟）必须定出起止时间，片段不超过 15 分钟；定不出来就放进延伸链接，不嵌入。

---

## 3. id 规范与登记表

### 3.1 作品 id：`<作者>-<短名>[-<画面>]-<年代段>`

全部小写字母、数字、连字符：`^[a-z0-9]+(-[a-z0-9]+)*$`。

| 段 | 怎么写 | 例 |
| --- | --- | --- |
| 作者 · 西方 | 姓，小写，去掉空格与连字符 | `vangogh`、`toulouselautrec`、`legray`、`muellerbrockmann` |
| 作者 · 中日韩 | 通行拼写的全名连写 | `guoxi`、`sushi`、`yanzhenqing`、`huangtingjian`、`wangxizhi`、`hokusai`、`hiroshige` |
| 作者 · 佚名 / 机构 | `anon`；宫廷或机构合作用机构短名 | `anon`、`qingcourt`、`worth` |
| 作者 · 建筑 | 建筑师，没有就 `anon`；不用摄影者名 | `anon-pantheon-oculus-125` |
| 作者 · 电影 | 导演姓 | `eisenstein-potemkin-steps-1925` |
| 短名 | 英文通行名 1–3 词；中国书画无通行英文时用拼音 | `early-spring`、`jizhi`、`hanshi`、`songfengge`、`zixu` |
| 画面（可选） | 同一作品的不同照片、局部、帧 | `oculus`、`exterior`、`steps` |
| 年代段 | `precision` 为 year / circa / range / decade → `date.start`；dynasty → 朝代代码；century → `c<世纪>`；公元前 → `bc<年>` | `nizan-rongxi-1372`、`anon-minghuang-shu-tang`、`anon-chartres-window-c13` |

朝代代码：`donghan` 东汉 · `jin` 晋 · `dongjin` 东晋 · `nanbeichao` 南北朝 · `sui` 隋 · `tang` 唐 · `wudai` 五代 · `beisong` 北宋 · `nansong` 南宋 · `song` 宋 · `yuan` 元 · `ming` 明 · `qing` 清。

**一条记录 = 一件作品的一张图**。同一件作品的不同照片、局部、帧各建一条，用 `group`（同 id 规则，不带年代段，如 `anon-pantheon`）串起来，`part_label` 写是哪一部分。同一张图别章想换裁切：先用 `view.crop` 或标注表达；真要另一张图（IIIF 另一区域），另建记录、填同一 `group`。

### 3.2 其他 id

| 类型 | 格式 | 例 |
| --- | --- | --- |
| 对比 | `cmp-<章号点换连字符>-NN` | `cmp-2-1-03` |
| 改一处 | `edit-…-NN` | `edit-2-3-01` |
| 陌生作品分析 | 第二部分 `ana-2-X`（不带序号）；第一部分 `ana-1-X-NN` | `ana-2-5`、`ana-1-2-01` |
| 辨认 | `id-…-NN` | `id-3-2-04` |
| 任务 | `task-2-X-NN` | `task-2-2-01` |
| 视频 | `vid-<短名>` | `vid-every-frame-a-painting-kurosawa` |
| 术语 | 英文 kebab-case，无通行英文用拼音 | `chiaroscuro`、`cun-fa`、`fei-bai` |
| 自绘 SVG | 概念与练习 `c<章号去点>-<名>`；link_only 示意图 `w-<作品 id>` | `c27-tracking-loose`、`w-kurosawa-seven-samurai-1954` |

### 3.3 登记表 `data/_parts/_registry.json`

由专门的子代理在全部章节清单到齐后产出，之后只由总控改。格式：

```json
{ "version": 1, "works": [
  { "id": "guoxi-early-spring-1072", "group": null, "owner": "2.2",
    "used_by": ["2.4", "2.6"], "title_zh": "早春图", "replaces": ["guo-xi-early-spring-960"] }
] }
```

- `owner`：使用它的章里章号最小的一章，负责写完整记录。
- `used_by`：其他使用它的章；它们只写 patch。
- `replaces`：清单里要废弃的旧 id，**不得再用**。
- 本章需要但登记表里没有的作品 → 第 4.5 节。

术语登记 `data/_parts/_terms.json`：`[{ "id": "chiaroscuro", "zh": "明暗对照法", "owner": "2.2" }]`。

---

## 4. 分片文件怎么写

### 4.1 外壳

每个分片都是：

```json
{ "version": 1, "items": [ ... ] }
```

分片里的记录与 schema 字段完全相同，**只省略派生字段**：`works.appearances`、`videos.chapters`、`glossary.chapters`。其余可空字段写 `null`，不要省略；空数组写 `[]`。

### 4.2 `works.json`：本章为 owner 的完整记录

```json
{ "version": 1, "items": [
  {
    "id": "vermeer-milkmaid-1658",
    "group": null,
    "part_label": null,
    "title": { "zh": "倒牛奶的女仆", "en": "The Milkmaid", "original": "Het melkmeisje" },
    "creators": [ { "zh": "维米尔", "en": "Johannes Vermeer", "role": null, "life": "1632–1675" } ],
    "date": { "display": "约 1658 年", "start": 1658, "end": 1658, "precision": "circa", "source_url": null },
    "field": "painting",
    "medium": "布面油画",
    "dimensions": "45.5 × 41 cm",
    "institution": { "zh": "荷兰国立博物馆", "en": "Rijksmuseum", "url": "https://www.rijksmuseum.nl/" },
    "location": null,
    "accession": "SK-A-2344",
    "embed": "image",
    "image": {
      "thumb":   "https://iiif.micr.io/<id>/full/500,/0/default.jpg",
      "display": "https://iiif.micr.io/<id>/full/1280,/0/default.jpg",
      "large":   "https://iiif.micr.io/<id>/full/2560,/0/default.jpg",
      "display_w": 1280, "large_w": 2560, "aspect": 0.893,
      "region": null, "seek": null,
      "iiif": "https://iiif.micr.io/<id>",
      "photo_credit": null
    },
    "alt": "一名女子站在窗边桌前，低头把陶罐里的牛奶倒进碗里，桌上有面包和篮子。",
    "source_url": "https://id.rijksmuseum.nl/<id>",
    "license": { "code": "PD", "version": null, "url": "https://creativecommons.org/publicdomain/mark/1.0/", "attribution": null, "note": "Rijksmuseum 图片许可 URL 为 PDM 1.0" },
    "derivable": true,
    "diagram_svg": null,
    "alternatives": [],
    "elements": ["light", "color"],
    "summary": "窗光从左边进来，一道细细的奶流成了全画最静的焦点。",
    "today_question": "画里最亮的一块在哪里？它旁边是什么颜色？",
    "notes": [
      { "chapter": "2.2", "text": "……150–300 字……", "annotations": [ ... ] }
    ],
    "verified": "2026-11-26",
    "verified_by": null
  }
] }
```

（上例 URL 中的 `<id>` 是占位，实际写机构给的标识符；示例只示范写法。）

要点：

- `notes` 里只写**本章**那一条（本章只用作图例或练习、不需要文字时写 `[]`）。别章的 note 由别章写进它们的 patch。
- `elements` 写 1–4 个最值得讲的要素；合并时会自动并入它以 `lecture` 出现的第二部分各章的要素。
- `today_question` 只给 `embed: "image"` 的作品写，≤ 40 字；`summary` ≤ 40 字。
- `verified` = 你当天把许可、三档 URL（全部 200）、作者、年代都核完的日期。没核完不写、不入库。

### 4.3 `works.patch.json`：别章为 owner 的作品

```json
{ "version": 1, "items": [
  { "id": "guoxi-early-spring-1072",
    "notes": [
      { "chapter": "2.6", "text": "……本章角度的精讲……",
        "annotations": [ { "id": "a1", "type": "region", "shape": "rect", "box": [0.12, 0.55, 0.25, 0.2], "label": "卷云皴的笔触在这里最密。" } ] }
    ] }
] }
```

- `notes` 恰好一条，`chapter` = 本章。**不写任何核心字段**（标题、图片、许可、年代……一律不写）。
- 本章只在练习或图例里用它、且不需要 note 时，什么也不用写。
- 发现 owner 记录有错（年代、许可、URL），不要自己改：写 `_todo.md`。

### 4.4 合并时会失败的情况（避免它们）

- 同一 id 写了两条完整记录（例如你在 `works.json` 里重写了别章 owner 的作品）；
- 不同 id 指向同一张图（身份键：Commons 文件名含 seek、Met 文件名、IIIF 标识符 + region、CMA 登录号、Smithsonian media id、Unsplash photo id）；
- patch 指向的 id 没有 owner 记录；
- id 不在登记表里，且本章没有提供完整记录；
- 同一作品同一章两条 note；
- 视频 `youtube_id` + `start` 与已有记录相同但 id 不同；
- 术语 `zh` 与已有术语相同但 id 不同。

### 4.5 加新作品、换图

1. 按 3.1 起新 id，在本章 `works.json` 写完整记录。
2. 在本章 `_todo.md` 写：`- [新增] <id>（<中文名>）：原因……`。
3. 合并脚本按图身份键查重；与已有记录同图会失败 → 改用已有 id。

### 4.6 `_todo.md`

纯 Markdown 列表，不进数据。写核不到的作品、新增作品与术语、表外朝代、需要总控决定的事：

```markdown
- [作品] nizan-rongxi-1372：台北故宫 IIIF 当天连接被重置，未写 verified，未入库。
- [新增] anon-pantheon-oculus-125（万神殿穹顶圆孔）：登记表缺，已在本章 works.json 建完整记录。
- [术语] fei-bai（飞白）：_terms.json 未登记。
- [备选] lecture 位置备选：zumthor-vals-wall-1996 若被 Commons 删除，用 kahn-salk-court-1965 顶替。
```

---

## 5. 图片三档 URL 拼法（按图源）

**全站只有这一种写法**（schema 2.2.1）。三档必须是同一文件、同一 `region`、同一 `seek`。`display_w`、`large_w`、`aspect` 填量出来的实际值。

| 图源 | thumb | display | large |
| --- | --- | --- | --- |
| Commons 图片 | `500px-` | `1280px-`（原图宽不足 1280 用 `960px-`；不足 960 用原图 URL） | `1920px-`（原图宽不足 1920 用原图 URL） |
| Commons 影片帧 | `500px-seek%3D<秒>-` | `960px-seek%3D<秒>-` | `1280px-seek%3D<秒>-`（片源宽不足 1280 时同 display） |
| Met | `web-large` | `web-large`（同 thumb） | `original` |
| Rijksmuseum / NGA / Getty（IIIF） | `…/<region 或 full>/500,/0/default.jpg` | `…/1280,/0/default.jpg` | `…/2560,/0/default.jpg` |
| 台北故宫（IIIF） | `…/500,/0/default.jpg` | `…/1280,/0/default.jpg` | `…/2400,/0/default.jpg` |
| Smithsonian | `&max=500` | `&max=1280` | `&max=2560` |
| CMA | `_web` | `_web`（同 thumb） | `_print` |
| Unsplash | `?w=500&q=75&auto=format` | `?w=1280&q=75&auto=format` | `?w=2400&q=75&auto=format` |
| AIC、LoC 直链 | 不用，只用 Commons 镜像；找不到就换作品 | | |

### 5.1 Commons

```
thumb   https://upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/500px-<File>
display https://upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/1280px-<File>
large   https://upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/1920px-<File>
原图    https://upload.wikimedia.org/wikipedia/commons/<a>/<ab>/<File>
```

- `<a>/<ab>` 从 API 返回的 `thumburl` 复制，不自己算。主机一律 `upload.wikimedia.org`（API 返回 `thumb.wikimedia.org` 时换掉），去掉 `?utm_…`。
- 文件是 TIFF、PDF 等时，缩略图文件名末尾会多一个 `.jpg`；以 API 返回的 `thumburl` 形态为准，只换宽度前缀。
- 只用标准宽度；800、640、1024、2560 等会返回 400。不用 `Special:FilePath`。
- `iiif: null`、`region: null`。`source_url` 填 `https://commons.wikimedia.org/wiki/File:<File>`。

### 5.2 Commons 影片帧

```
thumb   https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Nosferatu_%281922%29.webm/500px-seek%3D600-Nosferatu_%281922%29.webm.jpg
display …/960px-seek%3D600-Nosferatu_%281922%29.webm.jpg
large   …/1280px-seek%3D600-Nosferatu_%281922%29.webm.jpg
```

- `seek: 600`；三档同一秒数。首次生成很慢，三档都要请求到 200 再入库（按第 11 节的间隔）。
- 只取**正片画面**，不取片头片尾字卡、修复方标识。Commons 上有同一画面的独立静帧文件时优先用静帧（那就按 5.1 写，`seek: null`）。
- 记录：`title` 填片名；`part_label` 写哪一帧（`"影片 50:50 处一帧"`）；`creators` 至少一项 `role: "导演"`；`date` 为首映年；`institution: null`；`source_url` 填 Commons 影片文件页；`license.note` 写 PD 模板与片源版本（如"PD-US-expired；2014 年修复版"）。

### 5.3 Met

```
thumb   https://images.metmuseum.org/CRDImages/<dept>/web-large/<file>.jpg
display （同 thumb）
large   https://images.metmuseum.org/CRDImages/<dept>/original/<file>.jpg
```

- 用 API `objects/<id>` 的 `primaryImageSmall` / `primaryImage`；`isPublicDomain` 为 true 才用（CC0）。
- web-large 只有约 600 px：`display_w` 如实填（约 600）。**取景框 `size < 0.5`、`view.crop` 宽 `< 0.5`、或讲解依赖纸纹笔触的作品，不用 Met URL**，改找 Commons 上 Met Open Access 批量上传的同图（按 5.1 录入，许可按 Commons 文件页）；找不到就换作品。

### 5.4 IIIF：Rijksmuseum、NGA、Getty、台北故宫

```
Rijksmuseum  https://iiif.micr.io/<id>/<region 或 full>/500,/0/default.jpg      （1280, / 2560,）
NGA          https://api.nga.gov/iiif/<uuid>/<region 或 full>/500,/0/default.jpg   （1280, / 2560,）
Getty        https://media.getty.edu/iiif/image/<uuid>/<region 或 full>/500,/0/default.jpg（1280, / 2560,）
台北故宫     https://iiifod.npm.gov.tw/iiif/2/<目录>%2F<文件名>/<region 或 full>/500,/0/default.jpg（1280, / 2400,）
```

- 一律"宽度"写法 `W,`，不用 `,H`、`!W,H`、`full/max`。
- 请求宽度不得超过该区域的实际像素宽（从 `info.json` 的 `width` × 区域比例算）；不足时取实际宽，`display_w` / `large_w` 如实填。例：区域实际宽 1100 → thumb `500,`、display `1100,`、large `1100,`，`display_w: 1100`、`large_w: 1100`。
- `iiif` 填服务基址（`…/<id>` 或 `…/<目录>%2F<文件名>`，即 `info.json` 前一级）。
- NGA 只用 `openaccess=1` 的图。

**区域裁切（`region`）**：

```json
"image": {
  "thumb":   "https://iiifod.npm.gov.tw/iiif/2/K2A%2FK2A000826N000000000PAA/pct:3,4,94,88/500,/0/default.jpg",
  "display": "https://iiifod.npm.gov.tw/iiif/2/K2A%2FK2A000826N000000000PAA/pct:3,4,94,88/1280,/0/default.jpg",
  "large":   "https://iiifod.npm.gov.tw/iiif/2/K2A%2FK2A000826N000000000PAA/pct:3,4,94,88/2400,/0/default.jpg",
  "region": "pct:3,4,94,88",
  "iiif": "https://iiifod.npm.gov.tw/iiif/2/K2A%2FK2A000826N000000000PAA",
  "aspect": 0.43, "display_w": 1280, "large_w": 2400, "seek": null, "photo_credit": null
}
```

（数值为写法示范，不是实测。）

- 台北故宫的图先看有没有色卡和装裱，有就用 `pct:x,y,w,h` 裁掉；三档同一个 `region` 原文；`aspect` 填**裁切后**的宽高比；标注坐标相对裁切后的图。
- `aspect` 必须在 `[0.3, 6]`。极长立轴、手卷用区域截成一段，另建记录，填 `group` 与 `part_label`（`"局部：第 2 段"`）。
- 区域裁切 + CC BY 时署名行会自动加"（经裁切）"，你不用写。

### 5.5 Smithsonian、CMA、Unsplash

```
Smithsonian  https://ids.si.edu/ids/deliveryService?id=<media id>&max=500   （&max=1280 / &max=2560）
CMA          https://openaccess-cdn.clevelandart.org/<acc>/<acc>_web.jpg   （display 同 thumb；large _print.jpg）
Unsplash     https://images.unsplash.com/photo-<id>?w=500&q=75&auto=format  （w=1280 / w=2400）
```

- Smithsonian 的 `max` 是**长边**：竖图的实际宽小于请求值，`display_w` / `large_w` 填量出的宽。只用 `usage.access == "CC0"` 的。
- CMA 只用 `share_license_status == "CC0"` 的；不用 `images.full`（TIFF）。
- Unsplash 只用页面标 Free 的图（排除 Unsplash+），只作当代示例，不作名作替代。

### 5.6 量尺寸

把三档临时下载到**仓库外**（系统临时目录），读出宽高：`display_w`、`large_w` 取实际宽；`aspect` = 宽 / 高，3 位小数（用 display 档量）。量完立即删除。**仓库里不得存任何作品图片**。

---

## 6. 作品记录的其他要点

### 6.1 年代 `date`

```json
"date": { "display": "1072 年", "start": 1072, "end": 1072, "precision": "year", "source_url": null }
"date": { "display": "约 1658 年", "start": 1658, "end": 1658, "precision": "circa", "source_url": null }
"date": { "display": "1665–1667 年", "start": 1665, "end": 1667, "precision": "range", "source_url": null }
"date": { "display": "1930 年代", "start": 1930, "end": 1939, "precision": "decade", "source_url": null }
"date": { "display": "13 世纪", "start": 1200, "end": 1299, "precision": "century", "source_url": null }
"date": { "display": "唐", "start": 618, "end": 907, "precision": "dynasty", "source_url": null }
```

- 有纪年（款识、题记）或机构给出年份的，**必须用年份**，不得退回朝代。机构只标朝代但作品有公认纪年时，以款识为准，`date.source_url` 填依据页。例：倪瓒《容膝斋图》画上纪年 1372 年（已入明），按 1372 录入，不按"元"。
- 只有朝代时，`start` / `end` 只能取 schema 1.8 的表：东汉 25–220 · 晋 265–420 · 东晋 317–420 · 南北朝 420–589 · 隋 581–618 · 唐 618–907 · 五代 907–960 · 北宋 960–1127 · 南宋 1127–1279 · 宋 960–1279 · 元 1271–1368 · 明 1368–1644 · 清 1644–1911。表外朝代写 `_todo.md`。
- `circa`：来源给区间就用区间；只给"c. 1658"时 `start = end = 1658`。公元前用负数。
- 建筑：`date` 是**建造年代**，从官方网站、UNESCO 或所在机构页取，`date.source_url` **必填**；照片年份写进 `image.photo_credit`。
- 影片帧：首映年。
- 年代不是取自本记录 `source_url` 那一页时，`date.source_url` 填年代依据页。
- **不凭记忆写年份**。核不到就不入库。

### 6.2 署名与许可 `license`

| 图源 | `code` | `version` | `url` | `attribution` | `note` 示例 |
| --- | --- | --- | --- | --- | --- |
| Commons PD | `PD` | `null` | `https://creativecommons.org/publicdomain/mark/1.0/` | `null` | `"Commons 文件页标 PD-Art (PD-old-100)"` |
| Commons CC BY-SA | `CC-BY-SA` | `"4.0"` | `https://creativecommons.org/licenses/by-sa/4.0/` | 照抄文件页要求的署名 | `"Commons 文件页 LicenseShortName: CC BY-SA 4.0"` |
| Met | `CC0` | `null` | `https://creativecommons.org/publicdomain/zero/1.0/` | `null` | `"Met Open Access：isPublicDomain=true"` |
| Rijksmuseum | `PD` | `null` | `https://creativecommons.org/publicdomain/mark/1.0/` | `null` | `"Rijksmuseum 图片许可 URL 为 PDM 1.0"` |
| NGA / Getty / CMA / Smithsonian | `CC0` | `null` | `https://creativecommons.org/publicdomain/zero/1.0/` | `null` | `"NGA openaccess=1"` 等 |
| 台北故宫 | `CC-BY` | `"4.0"` | `https://creativecommons.org/licenses/by/4.0/` | `"宋范寬谿山行旅圖 軸 國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw"` | `"台北故宫 IIIF 中阶图，按 CC BY 4.0 署名"` |
| Unsplash | `free-embed` | `null` | `https://unsplash.com/license` | `null` | `"Unsplash License"` |
| 版权期内（只链接） | `copyrighted` | `null` | `null` | `null` | `"版权期内电影，不嵌入剧照"` |

- CC BY / BY-SA：`version`、`url`、`attribution` 三项都必填；台北故宫的 `attribution` 必须含 `CC BY 4.0 @ www.npm.gov.tw`。
- `derivable`：PD / CC0 / CC-BY / CC-BY-SA 为 `true`；Unsplash `true`；copyrighted `false`。
- `photo_credit`：建筑、服装实物等"照片作者不是作品作者"时必填，**公有领域照片也要填**：`"照片：Carol M. Highsmith，2011"`。
- `institution`：建筑、电影填 `null`；其他作品也查不到收藏机构时填 `null`（页面会显示"收藏机构未载，见来源页"）。
- Commons 文件带删除讨论模板的不用。**室内建筑照片**逐件看文件页有无删除讨论（多数国家的全景自由不覆盖室内）；用了就在 `license.note` 写"核验日 Commons 文件页未见删除模板"，并在 `_todo.md` 登记一件备选。
- `link_only` 作品的 `source_url` 用官方或收藏机构的藏品页，定到**单件**作品；维基百科只在无官方页时用（构建会警告）。

### 6.3 `alt`、`summary`、`today_question`

- `alt`：一句客观描述画面里有什么、在哪里。**不写作者名、作品名、风格名，不写评价**（练习揭晓前读屏会读出它）。
  - 好：`"三个人站在画面左侧的拱门下，右侧一位年轻人坐在桌边抬头，光从右上方斜射进来。"`
  - 不好：`"卡拉瓦乔《圣马太蒙召》中戏剧性的巴洛克光线。"`
- `summary` ≤ 40 字；`today_question` ≤ 40 字，是观察问题，只给嵌入真图的作品写。

---

## 7. 标注坐标规则

- 坐标一律 **0–1 相对比例**，原点在**左上角**，`x` 相对宽度、`y` 相对高度，最多 3 位小数。
- 相对**这条记录的这张图**；有 `region` 时相对**裁切后**的图。`link_only` 作品相对 `diagram_svg` 的 viewBox；没有 `diagram_svg` 的 link_only 作品 `annotations: []`。
- 确定方式：把 display 档临时下载到仓库外，在图上量像素再除以宽高（D-32）；量完删除。阶段 3 会在真实页面上复核。
- 每条：`id`（`a1`、`a2`…，note 内唯一）、`type`、`label`（一句话，≤ 40 字，指出画面上的位置）、对应几何字段，**不写颜色**。

| `type` | 几何字段 | 例 |
| --- | --- | --- |
| `gaze` 视线 | `points` ≥ 2 点，按视线顺序 | `{ "id": "a1", "type": "gaze", "points": [[0.45,0.30],[0.48,0.52],[0.70,0.40]], "label": "视线从脸走到信，再被墙面亮区带向右侧。" }` |
| `light` 光 | `points` 恰 2 点，从光源指向受光处；画外光源起点在边缘 0 或 1 | `{ "id": "a2", "type": "light", "points": [[0.0,0.05],[0.40,0.45]], "label": "光从左上窗户斜射进来。" }` |
| `structure` 结构线 | `points` ≥ 2 点 + `closed` | `{ "id": "a3", "type": "structure", "points": [[0.1,0.9],[0.5,0.2],[0.9,0.9]], "closed": true, "label": "三个人物构成稳定的三角形。" }` |
| `region` 圈注 | `shape` `"ellipse"`/`"rect"` + `box: [x,y,w,h]`，`x+w ≤ 1`、`y+h ≤ 1` | `{ "id": "a4", "type": "region", "shape": "ellipse", "box": [0.38,0.42,0.20,0.16], "label": "全画最亮处是信纸。" }` |
| `swatch` 色块 | `point: [x,y]` + `hex: "#RRGGBB"`（目测取色） | `{ "id": "a5", "type": "swatch", "point": [0.62,0.55], "hex": "#C9B48A", "label": "墙面是偏暖的浅灰。" }` |

- 第二部分精讲每件 2–5 条；其他可 `[]`。
- 同一作品同一章只有一条 note；要分步展示，在正文里多次 `{{work ID show=a1,a2}}`（第 10.3 节）。

---

## 8. 练习数据示例

公共字段：`id`、`type`、`chapter`、`order`（章内同类型序号，从 1 起）、`title`（≤ 20 字）、`question`（MD）、`explanation`（MD）、`elements`。

### 8.1 对比 · 两件作品

```json
{
  "id": "cmp-2-1-03", "type": "compare", "chapter": "2.1", "order": 3,
  "title": "哪张画更稳",
  "question": "只看画面的重心：哪一张让你觉得东西放得更稳？",
  "options": [
    { "key": "A", "work": "hokusai-great-wave-1831", "svg": null, "label": null, "view": null },
    { "key": "B", "work": "vangogh-wheat-cypresses-1889", "svg": null, "label": null, "view": null }
  ],
  "reason_required": true,
  "reason_placeholder": null,
  "preferred": "B",
  "explanation": "B 的地平线压在下三分之一处，右侧那棵深色柏树像一根桩把画面钉住；A 的浪头在左上角卷起，最重的深蓝块悬在空中……也有人选 A，因为左下角的船身形成了另一个落点。",
  "elements": ["composition"]
}
```

### 8.2 对比 · 同一作品改一处（`view`，只用 PD / CC0）

```json
"options": [
  { "key": "A", "work": "degas-dance-class-1874", "svg": null, "label": "原图", "view": null },
  { "key": "B", "work": "degas-dance-class-1874", "svg": null, "label": "裁掉左下", "view": { "crop": [0.3, 0.0, 0.7, 1.0], "filter": null } }
]
```

- `view.filter` 可写 `{ "brightness": 60 }`、`{ "contrast": 140 }`、`{ "saturation": 0 }`、`{ "temperature": 40 }`（值域同改一处）。
- 两个选项不得都是"同一作品且 `view` 为 `null`"。
- `crop` 宽 < 0.5 时会用 large 档，要满足"large_w × crop 宽 ≥ 600"，且不得用 Met URL。

### 8.3 对比 · 自绘 SVG 选项

```json
"options": [
  { "key": "A", "work": null, "svg": "assets/svg/c27-tracking-loose.svg", "label": null, "view": null },
  { "key": "B", "work": null, "svg": "assets/svg/c27-tracking-tight.svg", "label": null, "view": null }
]
```

- `work` 与 `svg` **恰一个非空**；`svg` 非空时 `view` 必须 `null`。SVG 选项没有署名、没有收藏。

### 8.4 改一处（只用 PD / CC0、`embed: "image"`）

```json
{
  "id": "edit-2-6-03", "type": "edit", "chapter": "2.6", "order": 3,
  "title": "拉高对比看肌理",
  "question": "把对比度往上推，石墙的哪一部分最先变得粗糙？",
  "work": "anon-stone-wall-1890",
  "params": [
    { "param": "contrast", "control": "slider", "label": "对比度", "min": 50, "max": 200, "step": 1,
      "values": null, "frame": null, "initial": 100, "target": 150, "tolerance": 15, "unit": "%" }
  ],
  "explanation": "推到 150% 左右，右下角石块的凿痕先跳出来……",
  "elements": ["texture"]
}
```

其他参数写法：

```json
{ "param": "brightness", "control": "slider", "label": "明度", "min": 20, "max": 160, "step": 1, "values": null, "frame": null, "initial": 100, "target": 45, "tolerance": 10, "unit": "%" }
{ "param": "saturation", "control": "toggle", "label": "饱和度", "min": null, "max": null, "step": null, "values": [100, 0], "frame": null, "initial": 100, "target": 0, "tolerance": 0, "unit": null }
{ "param": "temperature", "control": "slider", "label": "色温", "min": -100, "max": 100, "step": 1, "values": null, "frame": null, "initial": 0, "target": -40, "tolerance": 10, "unit": null }
{ "param": "crop", "control": "frame", "label": "取景框", "min": null, "max": null, "step": null, "values": null, "frame": { "aspect": 1.0, "size": 0.6 }, "initial": [0.5, 0.5], "target": [0.42, 0.48], "tolerance": 0.08, "unit": null }
```

- 值域：brightness / contrast / saturation 0–200（100 = 原图）；temperature −100…+100（0 = 原图）。
- `params` 1–2 个。
- 取景框：`frame.size` ∈ [0.15, 1]。**算一下**：`size ≥ 0.5` 用 `display_w`，`< 0.5` 用 `large_w`；所用宽 × `size` ≥ 600。例：display_w 1280 × 0.6 = 768 ✓；display_w 600（Met）× 0.6 = 360 ✗ → 换 Commons 镜像或放大 size。`size < 0.5` 不得用 Met URL。

### 8.5 陌生作品分析

```json
{
  "id": "ana-2-7", "type": "analysis", "chapter": "2.7", "order": 1,
  "title": "一张没讲过的海报",
  "question": "用三到五句话说说这张海报的字：哪几个字先被看到，字和图怎么分工。",
  "work": "<全站只在这里出现的作品 id>",
  "min_sentences": 3, "max_sentences": 5,
  "reference": "……150–300 字参考分析……",
  "checklist": [ { "id": "c1", "text": "我说出了最先被看到的字" }, { "id": "c2", "text": "我指出了字与图的边界" }, { "id": "c3", "text": "我说了字体粗细或大小的对比" } ],
  "explanation": "先找最大的字，再看它和图之间隔了多少空白……",
  "elements": ["typography"]
}
```

- 作品**全站不得有其他任何出现**（任何章的任何段落、练习、任务、图例）。选定后查登记表，确认它不在任何别章的 owner / `used_by` 里；它本身以本章为 owner 写完整记录。

### 8.6 辨认

```json
{
  "id": "id-4-1-02", "type": "identify", "chapter": "4.1", "order": 2,
  "title": "长焦还是广角",
  "question": "这张照片更可能是用什么焦段拍的？说出画面上的依据。",
  "work": "anon-street-1910",
  "options": [ { "key": "A", "label": "广角", "work": null, "svg": null }, { "key": "B", "label": "长焦", "work": null, "svg": null } ],
  "multi": false,
  "answer": ["B"],
  "reason_required": true,
  "explanation": "两条看得见的依据：远处楼房和近处行人几乎一样大，空间被压扁；背景的街灯一根挨一根，间距看起来很短。",
  "elements": []
}
```

- 选项可以是文字（`label`）、作品（`work`）、自绘图（`svg`），三者至少一个非空。
- `explanation` 至少举两个画面上看得见的特征；第三、四部分不足 40 字会警告。
- 题干与选项 `label` 不出现该题作品的作者名或作品名。

---

## 9. 任务、视频、术语

### 9.1 拍摄任务（第二部分每章 2–3 个）

```json
{
  "id": "task-2-2-01", "chapter": "2.2", "order": 1,
  "title": "窗边转一圈",
  "purpose": "看清光的方向怎样改变同一物体的明暗。",
  "requirements": { "what": "一个颜色单一、不反光的物体，放在窗边桌上。", "count": "6 张",
    "constraints": ["相机不动，每次把物体转 60°", "关掉室内灯，只用窗光", "不用闪光灯，不修图"],
    "minutes": 15, "setting": "indoor" },
  "examples": [
    { "kind": "work", "work": "vermeer-milkmaid-1658", "svg": null, "text": "看光从左窗进来的方式。" },
    { "kind": "svg", "work": null, "svg": "assets/svg/c22-six-light-positions.svg", "text": "六个方位的光。" },
    { "kind": "text", "work": null, "svg": null, "text": "侧光的一张通常最能看出体积。" }
  ],
  "checklist": [ { "id": "c1", "text": "六张光的方向都不同" }, { "id": "c2", "text": "至少一张逆光、一张侧光" }, { "id": "c3", "text": "我能指出最有立体感的一张" } ],
  "reflection": ["哪一张你最喜欢？光从哪边来？"],
  "elements": ["light"]
}
```

`checklist` 3–5 项；`reflection` 1–2 个；`constraints` 1–4 条；`setting` 为 `indoor` / `outdoor` / `any`。

### 9.2 视频

```json
{
  "id": "vid-salk-institute-architecture", 
  "title": { "zh": "萨尔克研究所的建筑", "original": "<原标题照抄>" },
  "channel": "<频道名照抄>", "channel_url": "https://www.youtube.com/@<handle>",
  "kind": "museum",
  "youtube_id": "<11 位>", "url": "https://www.youtube.com/watch?v=<11 位>",
  "start": 95, "end": 480, "duration": 1800,
  "language": "en", "zh_subtitles": "none",
  "bilibili": null, "bilibili_note": "暂无官方版本",
  "note": "从 1:35 看：镜头沿中庭水渠往海的方向推。",
  "verified": "2026-11-26"
}
```

- **不写 `chapters`**。`kind`：`video_essay` · `museum`（博物馆或机构官方讲解）· `trailer` · `lecture`。只收官方频道或作者本人上传。
- `start` 为整数秒。`duration > 1200`（超过 20 分钟）时必须有 `end`，且 `end − start ≤ 900`；定不出来就不建视频记录，只在正文"延伸"里给链接。
- B 站只收官方账号或作者本人上传；没有就 `bilibili: null` + `bilibili_note: "暂无官方版本"`。
- 同一视频别章已录入：本章只写 `{{video <已有 id>}}`，不再建记录（同 `youtube_id` + `start` 不同 id 会合并失败）。
- 录入时先做 oEmbed 检查，再在浏览器里确认能播放。

### 9.3 术语

```json
{ "id": "chiaroscuro", "zh": "明暗对照法", "en": "chiaroscuro", "aliases": ["明暗法"],
  "short": "用强烈的明暗过渡在平面上塑造立体感和戏剧性的画法。", "related": ["negative-space"] }
```

- 只写 `_terms.json` 里 owner 为本章的术语；**不写 `chapters`**。`short` ≤ 50 字，不用别的术语解释术语。
- 新术语写 `_todo.md`，等总控登记后再写。

---

## 10. 正文

### 10.1 frontmatter（字符串全部加英文双引号）

```yaml
---
id: "2.2"
part: 2
slug: "light"
template: "lang"
title: "光影"
title_en: "Light and Shadow"
summary: "光从哪来、软还是硬、明暗怎么分布，以及它们怎样塑造形体和情绪。"
order: 2
cover: "vermeer-milkmaid-1658"
look_first_question: "这四张图里，你的眼睛分别先落在哪里？"
status: "review"
updated: "2026-11-26"
---
```

- `template`：第一部分 `"see"`、第二部分 `"lang"`、第三四部分 `"style"`（另需 `checklist:` 4–8 条，每条加引号）、第五部分 `"out"`。`look_first_question` 仅 lang。
- `cover` 必须是 `embed: "image"` 的作品。`summary` ≤ 50 字。
- **不写 `words`**（字数由构建统计）。`status` 交稿写 `"review"`；`"draft"` 不进生产构建。

### 10.2 正文各段固定 H2 标题（文字、顺序一字不差）

| 模板 | `##` 标题按顺序 |
| --- | --- |
| `see` 第一部分 | `## 示范` · `## 图例` · `## 小练习` |
| `lang` 第二部分 | `## 先看再讲` · `## 概念` · `## 跨领域精讲` · `## 对比练习` · `## 改一处` · `## 陌生作品分析` · `## 拍摄任务` · `## 视频与延伸` |
| `style` 第三、四部分 | `## 在解决什么问题` · `## 看它时注意什么` · `## 代表作品` · `## 辨认练习` · `## 视频与延伸` |
| `out` 第五部分 | 自由 |

- 正文只用 `##` 与 `###`。段内分节用 `###`。
- 作品放在哪一段，决定它在作品页"出现在"里的身份（`先看再讲` → 先看再讲；`概念`/`图例` → 图例；`跨领域精讲` → 精讲；`代表作品` → 代表作），所以**精讲作品必须放在 `## 跨领域精讲` 段**，计数只按这一段算（第二部分每章 10–20 件、≥ 4 个领域、嵌入真图 ≥ 70%、每件 2–5 条标注、150–300 字）。
- 第三、四部分代表作 8–15 件放在 `## 代表作品` 段；辨认练习 ≥ 4 个。
- 第二部分正文 4000–6000 字。

### 10.3 短代码

**块级**（独占一行，前后各空一行）：

| 写法 | 用途 |
| --- | --- |
| `{{work ID}}` | 精讲卡。可选 `note=2.4`（借用别章 note）、`annotations=off`、`show=a1,a3`（只显示这些标注）、`text=off`（不显示精讲文字）。本章必须有该作品的 note，否则要写 `note=` |
| `{{fig ID caption="一句说明"}}` | 图例（无精讲、无标注，署名常显）；不写 caption 时用 `summary` |
| `{{gallery ID ID ID ID}}` | 2–4 张并排小图（先看再讲用） |
| `{{svg c22-side-light caption="一句说明"}}` | 自绘示意图：**只写名字**，不带 `assets/svg/` 和 `.svg` |
| `{{ex cmp-2-2-01}}` | 练习 |
| `{{task task-2-2-01}}` | 拍摄任务 |
| `{{video vid-…}}` | 视频 |

**行内**（可写在句子中间）：

| 写法 | 用途 |
| --- | --- |
| `{{term chiaroscuro}}` 或 `{{term chiaroscuro|明暗对照}}` | 术语 |
| `{{worklink vermeer-milkmaid-1658|倒牛奶的女仆}}` | 链接到作品页（显示文字必填） |
| `{{ch 1.3}}` 或 `{{ch 1.3|上一章}}` | 链接到章节 |

规则：

- 引号参数值（`caption="…"`）里**不得出现** `"`、`|`、`{`、`}`；需要引号用「」。
- 引用不存在的 id → 构建失败。
- 代码块里的短代码原样输出。
- **不用 Markdown 图片语法 `![]()`，不写 `<img>`**；图片只能经短代码进入。
- 站内链接用根相对写法 `/language/light/`（构建自动补子路径）。
- 每章第一次写人名、作品名、术语时手动写"中文（English）"。

**分步示范**（1.1 四步法）：同一作品同一章只有一条 note，用 `show=` 分步：

```markdown
### 第一步：先看整体

{{work vermeer-milkmaid-1658 show=a1 text=off}}

### 第二步：眼睛怎么走

{{work vermeer-milkmaid-1658 show=a2,a3 text=off}}
```

**一个 `lang` 章节骨架**：

```markdown
## 先看再讲

先别管术语。看下面四张图，问自己：光是从哪边来的？

{{gallery vermeer-milkmaid-1658 lange-migrant-mother-1936 anon-chartres-window-c13 dreyer-joan-1928}}

## 概念

### 光的方向

书法里墨色的浓淡就是一种明度（见 {{ch 1.3}}）。{{term chiaroscuro|明暗对照法}}（chiaroscuro）把这个道理推到极致。

> ✎ 墨分五色：同一管笔里，焦、浓、重、淡、清的层次就是一条明度阶梯。

{{fig caravaggio-calling-matthew-1599 caption="光从右上方斜射进来"}}

## 跨领域精讲

{{work vermeer-milkmaid-1658}}

## 对比练习

{{ex cmp-2-2-01}}

## 改一处

{{ex edit-2-2-01}}

## 陌生作品分析

{{ex ana-2-2}}

## 拍摄任务

{{task task-2-2-01}}

## 视频与延伸

{{video vid-…}}

- 延伸：[某博物馆的专题页](https://…)
```

### 10.4 书法入口

以 `✎` 开头的引用块，渲染为带左侧竖线和"从书法看"小标的块。第二部分每章 `## 概念` 段**至少 2 处**：先讲书法里的现象，再接到通用概念。

```markdown
> ✎ 写一个字时的重心：「戈」字一笔斜钩就能把整个字撑住。
```

### 10.5 正文中不得出现

- "待核""待补""待确认""TODO"（构建失败；待核事项只进 `_todo.md`）。
- Markdown 图片、`<img>`、内联 SVG 代码（自绘图只经 `{{svg}}` 或数据字段）。
- 对比、辨认练习的答案提示（作者名、作品名写在题干附近的正文里也会泄题）。

### 10.6 自绘 SVG

1. 放 `assets/svg/`；文件名 `^[a-z0-9]+(-[a-z0-9]+)*$`：概念与练习用图 `c<章号去点>-<名>`（`c27-tracking-loose`），link_only 示意图 `w-<作品 id>`。
2. 必须有 `viewBox` 和 `<title>`（一句客观描述，充当 alt）；不得含 `<script>`、`<image>`、外部引用、`<foreignObject>`。
3. 线条与文字用 `currentColor`；少量色块用固定色，深浅色下都要可辨。
4. 版式类 SVG `viewBox` 宽固定 360；样张字号 ≥ 13 个单位；多行文字用 `<tspan>` 逐行排。
5. 字体类别本身是考点时（宋、黑、楷、衬线、无衬线），文字转成路径，字形只取自思源宋体、思源黑体、霞鹜文楷、Source Serif、Source Sans；字体类别不是考点时（字距、行距、对齐、层级），用 `<text>` 继承页面字体。
6. 只画抽象几何，不描摹原作，不描摹商业字体。
7. 数据里写 `assets/svg/<名>.svg`；正文短代码里只写 `<名>`。

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200">
  <title>两行字距松散的横排文字，字与字之间空隙大于笔画宽度</title>
  <g fill="currentColor" font-size="16">
    <text x="20" y="60"><tspan>示 例 文 字 示 例 文 字</tspan></text>
    <text x="20" y="90"><tspan>示 例 文 字 示 例 文 字</tspan></text>
  </g>
</svg>
```

---

## 11. 访问来源站的规则（UA 与速率）

所有对来源站（Commons、各博物馆、IIIF 服务、YouTube oEmbed 等）的脚本请求都按此执行：

1. **User-Agent 统一**：`VisualTasteSite/0.1 (educational static site; link checker)`。**不含个人信息**（不写邮箱、姓名、仓库地址）。**不为绕过来源站拦截而伪装 User-Agent**（不冒充浏览器）。
2. **一律串行**：同一时刻只有一个请求在跑，不并发抓图，不开多个进程同时访问同一站。
3. **台北故宫（`npm.gov.tw`、`iiifod.npm.gov.tw`）与 Commons（`wikimedia.org`）**：相邻两次请求间隔 **≥ 3 秒**。Commons API（`commons.wikimedia.org/w/api.php`）每 **7 秒**不超过 1 次（通用 UA 未附联系方式，按"无法识别的客户端"限额，与链接检查脚本同一口径）；一次 API 最多查 50 个标题。
4. **遇断连（连接被重置、超时）或 429**：停 **60 秒**再试（`Retry-After` 更长时按它）。再失败就停止访问该站，把受影响的作品记入 `_todo.md`（不写 `verified`、不入库），改做别的作品。
5. 其他站：Met API 不超过 80 次/秒（实际仍串行）；AIC、LoC 不访问（只用 Commons 镜像）；Smithsonian 只用公开 `DEMO_KEY` 少量查询。
6. 不注册账号、不申请 key、不过验证码、不走带验证码的下载按钮（台北故宫用 IIIF）。
7. 403 校验页、429、断连都只说明"脚本被拒"，**不是**"链接可用"，也不是"链接已死"。录入期以三档实际请求到 200 + `Content-Type: image/*` 为准；拿不到就不入库。
8. 下载到本机的图只放仓库外的临时目录，量完尺寸、定完坐标立即删除。

---

## 12. 禁止事项

- 正文与数据中出现"待核""待补""待确认""TODO"。
- 用 Markdown 图片语法 `![]()` 或 `<img>` 放图。
- 凭记忆编写作者、年代、馆藏、尺寸、馆藏号、许可；核不到就不入库，写 `_todo.md`。
- 为绕过来源站拦截而伪装 User-Agent；并发请求；不按第 11 节间隔请求。
- 把图片（含临时下载的图、截图、视频帧）存进仓库。
- 使用登记表外的作品 id 而不建完整记录；使用 `replaces` 里的旧 id。
- 在 `works.json` 里重写别章 owner 的作品；在 patch 里写核心字段；改 `data/*.json`、`_registry.json`、`_terms.json` 或别章分片。
- 手写 `appearances`、`videos.chapters`、`glossary.chapters`。
- 自创图片宽度；用 `Special:FilePath`、`thumb.wikimedia.org`、`utm_` 参数、AIC / LoC 直链、`,H` 或 `!W,H` 的 IIIF 写法。
- 对 CC BY / CC BY-SA / Unsplash / 台北故宫的图做改一处或带 `view` 的对比。
- 影片帧用片头片尾字卡或修复方标识；用修复版重制的字卡。
- 在 `alt`、对比与辨认的题干和选项里写作者名、作品名、风格名。
- 陌生作品分析选用全站别处出现过的作品。
- 嵌入超过 15 分钟的视频片段；链搬运的 B 站视频。
- 描摹原作或商业字体画 SVG。
- 在 `title` 里写"（局部）"之类（用 `part_label`）。
- 只有朝代时写假年份或自定朝代起止年。

---

## 13. 交稿前自检

**数据**

- [ ] 每个作品 id 都在登记表里（或已按 4.5 建完整记录并写了 `_todo.md`）；没用 `replaces` 里的旧 id。
- [ ] owner 作品是完整记录，非 owner 作品只在 patch 写了本章一条 note；没写派生字段。
- [ ] 每条作品：`group`、`part_label`、`date.precision`、`date.source_url`、`image.display_w`、`large_w`、`region`、`seek`、`photo_credit` 都写了（可为 `null` 的写 `null`）。
- [ ] 三档 URL 符合第 5 节；三档都请求到 200；`aspect` ∈ [0.3, 6]；`display_w ≥ 500`。
- [ ] CC BY / BY-SA 三项署名字段齐；台北故宫 `attribution` 含 `CC BY 4.0 @ www.npm.gov.tw`。
- [ ] 标注坐标在 [0,1]；`region.box` 不出界；`label` ≤ 40 字；`hex` 为 `#RRGGBB`。
- [ ] 改一处与带 `view` 的对比只用 PD / CC0；取景框与 crop 过了"像素宽 × size ≥ 600"；`frame.size ≥ 0.15`。
- [ ] 对比选项 `work` / `svg` 恰一个；SVG 选项 `view` 为 `null`。
- [ ] 陌生作品全站唯一。
- [ ] 视频 `start` 整数；长视频有 `end` 且片段 ≤ 15 分钟。
- [ ] 全部 JSON 能解析；`grep` 不出"待核""待补""待确认""TODO"。

**正文**

- [ ] frontmatter 字符串都有双引号；无 `words`；`cover` 是嵌入真图的作品。
- [ ] `##` 标题与顺序符合 10.2。
- [ ] 块级短代码独占一行、前后空行；`caption` 里无 `"` `|` `{` `}`；无 `![]()`、`<img>`。
- [ ] 每个 `{{work}}` 在本章有 note（或写了 `note=`）；`show=` 的标注 id 存在。
- [ ] 第二部分：`## 概念` 段 ≥ 2 处 `> ✎`；精讲 10–20 件、≥ 4 领域、嵌入真图 ≥ 70%；对比 6–10、改一处 2–3、陌生作品分析 1、任务 2–3、视频 1–3；开放题 1–3 组；正文 4000–6000 字；本章至少一件 `chinese_art`。
- [ ] 第三、四部分：代表作 8–15、辨认 ≥ 4，每题解析 ≥ 40 字、举两个看得见的特征。
- [ ] 题干与选项不出现作者名、作品名。

---

## 14. 章节清单里已知要改的条目（架构评审点名）

写到这些章时按下列处理（登记表子代理会先统一 id；内容上的替换由写该章的生产子代理完成）：

| 章 | 条目 | 处理 | 依据 |
| --- | --- | --- | --- |
| 1.1 | 四步示范 | 同一作品四次 `{{work ID show=…}}` | M9 |
| 2.1–2.8 | 多组同作品不同 id、URL 档位不一 | 按登记表与第 5 节统一 | M1、M3 |
| 2.6 | `cmp-2-6-03`（看纸纹）、`cmp-2-6-08`（放大到原图宽 20%） | 压在 Met 600 px 图上：换 Commons 镜像或换作品 | M3、M12 |
| 2.6 | `edit-2-6-03` | 可按原计划改用 `contrast` | M6 |
| 2.6 | 瓦尔斯温泉浴场石墙（室内照片） | 保留；`license.note` 写核验日未见删除模板；`_todo.md` 登记备选（萨尔克研究所可顶替先看再讲的位置） | M18 |
| 2.6 | Salk Institute 官方视频 | `kind: "museum"` | M18 |
| 2.7 | 5 组版式对比 | 选项改用 `svg` | M5 |
| 2.7 | 陌生作品分析用布拉德利 Chap-Book | 换一件作品（同为 Cooper Hewitt CC0 的另一张 1890 年代美国海报）；Chap-Book 留给 2.1 与 4.3 | M17 |
| 2.7 | `wiene-caligari-title-1920`（2014 修复版片名字卡） | 换正片画面里带字的一帧，或 Commons 上 1920 年原版海报（确认 PD 模板后） | M18 |
| 2.7 | 穆夏《JOB》年代（Commons 1894 / 通行 1896）、图拉真铭文 113 年（推定） | 入库前定下并填 `date.source_url`；定不下不入库 | 评审第五节 |
| 2.7 | 米勒-布罗克曼 `source_url` 为维基百科、对象是"系列" | 换机构藏品页并定到单张，否则不入库 | 评审第五节 |
| 2.8 | `edit-2-8-02`（取景框 0.3，Met 600 px 图） | 换 Commons 镜像或换作品 | M3、M12 |
| 倪瓒《容膝斋图》所在章 | 按画上 1372 年纪年录入，不按"元" | M4 |
| 4.1 | `id-4-1-05`（彩色照片怎么得到） | 画面上看不到色边就换题 | 建议 3 |
| 各章 | 台北故宫 display 档当天未复测、B 站未人工核查 | 复测通过前不入库 / 不写 `bilibili` | M16 |
