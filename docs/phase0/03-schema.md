# 阶段 0 · 数据结构（schema）

**v1.1 定稿（2026-11-25），此后不再改结构。**

v1.1 = v1 + 架构评审（`docs/phase0/REVIEW-architecture.md`）必须修改项 M1–M18 的全部定案。此后只允许按第 10 节"变更记录"的流程**新增可选字段或枚举值**，不允许改名、删字段、改类型、改枚举含义。生产子代理写章节时读本文件 + `docs/PRODUCTION-GUIDE.md` + 本章清单 `docs/phase0/chapters/<章号>.md`。

本文件覆盖：

1. 通用约定（含 id 命名、朝代起止年表）
2. `data/works.json` 作品
3. `data/exercises.json` 练习（对比 / 改一处 / 陌生作品分析 / 辨认）
4. `data/tasks.json` 拍摄任务
5. `data/videos.json` 视频
6. `data/glossary.json` 术语
7. localStorage 个人数据（含导出导入）
8. 内容 Markdown：frontmatter、短代码、自绘 SVG
9. 构建期校验清单（搭站子代理必须实现）
10. 变更记录
11. 生产期分片的布局与合并规则（`data/_parts/`）

各数据文件的空壳示例已放在 `data/` 下，id 一律以 `EXAMPLE-` 开头。`data/*.json` 是合并脚本的**输出**（见第 11 节），示例空壳展示的是合并后的形态（含派生字段）。

---

## 1. 通用约定

### 1.1 文件外壳

五个数据文件及全部分片文件结构一致：

```json
{ "version": 1, "items": [ ... ] }
```

- `version`：整数，数据文件格式版本，当前为 `1`（v1.1 只加字段，文件格式版本不变）。
- `items`：条目数组。数组顺序无意义（排序由 `order` 等字段决定）；合并脚本按 `id` 排序输出。

### 1.2 ID 规则

- 正式条目：`^[a-z0-9]+(-[a-z0-9]+)*$`（小写字母、数字、连字符）。同一文件中唯一；不同文件之间也不重复（靠前缀保证）。
- **示例条目**：以 `EXAMPLE-` 开头。合并脚本**删除全部 `EXAMPLE-` 条目**；构建若仍读到则过滤并警告；链接检查脚本跳过它们。
- ID 一旦发布不再改（localStorage 里的收藏和作答靠 ID 关联）。
- **作品 id 的唯一真源是 `data/_parts/_registry.json`**（格式见 11.2）。生产子代理只能用登记表里的 id；新加作品按 11.4 处理。

| 文件 | ID 格式 | 例 |
| --- | --- | --- |
| works | `<作者>-<短名>[-<画面>]-<年代段>`，规则见 1.2.1 | `vermeer-milkmaid-1658`、`guoxi-early-spring-1072`、`anon-pantheon-oculus-125`、`eisenstein-potemkin-steps-1925`、`anon-minghuang-shu-tang` |
| exercises | `cmp-` / `edit-` / `ana-` / `id-` + 章号（点换连字符）+ `-` + 两位序号；第二部分陌生作品分析每章一个，不带序号 | `cmp-2-1-03`、`edit-2-3-01`、`ana-2-5`、`id-3-2-04` |
| tasks | `task-` + 章号 + 序号 | `task-2-2-01` |
| videos | `vid-` + 短名 | `vid-every-frame-a-painting-kurosawa` |
| glossary | 不加前缀；英文术语的 kebab-case，无通行英文时用拼音 | `chiaroscuro`、`negative-space`、`cun-fa` |
| 作品 `group` | 同作品 id 的字符规则，不带年代段 | `yanzhenqing-jizhi`、`eisenstein-potemkin`、`anon-pantheon` |
| 自绘 SVG 文件名 | 见 8.5 | `c27-tracking-loose`、`w-kurosawa-seven-samurai-1954` |

#### 1.2.1 作品 id 命名（依据架构评审 M1）

统一为 `<作者>-<短名>[-<画面>]-<年代段>`：

| 段 | 规则 | 例 |
| --- | --- | --- |
| 作者：西方 | 用**姓**，小写，去掉空格与连字符 | `vangogh`、`toulouselautrec`、`legray`、`muellerbrockmann` |
| 作者：中、日、韩 | 通行拼写的**全名连写**，不加连字符 | `guoxi`、`sushi`、`yanzhenqing`、`huangtingjian`、`wangxizhi`、`hokusai`、`hiroshige` |
| 作者：佚名 / 机构 | 佚名一律 `anon`；宫廷或机构合作用机构短名 | `anon`、`qingcourt`、`worth` |
| 作者：建筑 | 建筑师（没有就 `anon`）；**不用摄影者名** | `lecorbusier-savoye-1928`、`anon-pantheon-exterior-125` |
| 作者：电影 | 导演姓 | `eisenstein`、`dreyer` |
| 短名 | 英文通行名的 1–3 个词；中国书画无通行英文短名时用拼音 | `early-spring`、`milkmaid`、`jizhi`、`hanshi`、`songfengge`、`zixu` |
| 画面（可选） | 同一作品的不同照片、局部、帧，靠这一段区分 | `oculus`、`exterior`、`steps`、`hongqiao` |
| 年代段 | `date.precision` 为 `year` / `circa` / `range` / `decade` 时用 `date.start`；为 `dynasty` 时写朝代代码（1.8）；为 `century` 时写 `c<世纪>`。**不写假年份** | `nizan-rongxi-1372`（有纪年）、`anon-minghuang-shu-tang`（只有朝代）、`anon-chartres-window-c13` |

补充（评审未覆盖处的统一写法）：公元前年份的年代段写 `bc<绝对值>`（如 `anon-discobolus-bc450`）；`century` 指公元前世纪时写 `bc<世纪>c`（如 `bc5c`）。

> 作品 id 中的年代段只为区分，不代表精确年代；年代以 `date` 字段为准。

### 1.3 章节 ID

字符串，与 `02-toc.md` 的章号一致：`"1.1"`–`"1.4"`、`"2.1"`–`"2.8"`、`"3.1"`–`"3.7"`、`"4.1"`–`"4.7"`、`"5.1"`–`"5.5"`。第六部分不是内容章节，不出现在 `chapters` 字段中。

### 1.4 其他约定

- 字段名一律 `snake_case`。
- 日期一律 `"YYYY-MM-DD"` 字符串（本地日期，不带时区）；时间戳（仅 localStorage）用 ISO 8601 `"2026-11-25T08:30:00.000Z"`。
- 可空字段写 `null`，**不要省略**（便于校验和后续批量补字段）。数组类字段没有内容写 `[]`。**唯一例外**：派生字段（`works.appearances`、`videos.chapters`、`glossary.chapters`）在分片中省略，由合并脚本生成（第 11 节）。
- 所有面向读者的文本为中文；`en` 字段为英文；`original` 为原文（法、德、日等，非中英时填写，否则 `null`）。
- 文本字段中允许 Markdown 的字段在表中标注 **MD**（仅限加粗、斜体、链接、行内短代码 `{{term}}` / `{{ch}}` / `{{worklink}}`，不允许标题和图片）。
- 坐标一律 **0–1 相对比例**，原点在左上角，`x` 相对宽度、`y` 相对高度，最多 3 位小数。
- 所有 URL 为 HTTPS。
- **`data/` 与 `content/` 中不得出现"待核""待补""待确认""TODO"字样，出现即构建失败**（M4）。扫描范围：`data/` 下全部 `.json`（含 `data/_parts/` 分片）与 `content/` 全部文件；`data/_parts/<章号>/_todo.md` 不在扫描范围内。核不到的作品不入库（D-20），待核事项只写在分片目录的 `_todo.md`（11.5），不进数据。

### 1.5 领域枚举 `field`

| 值 | 中文 |
| --- | --- |
| `photography` | 摄影 |
| `painting` | 绘画（西方及中国以外的绘画、版画、素描） |
| `graphic_design` | 平面设计（海报、书籍、字体、标志、信息图） |
| `film` | 电影 |
| `architecture` | 建筑 |
| `fashion` | 服装 |
| `chinese_art` | 中国书画（书法、中国画、碑帖、拓片） |

"每章至少四个领域"按此字段计数。一件作品只有一个 `field`（取最主要的身份；如日本浮世绘归 `painting`，书籍刻本归 `graphic_design`，碑帖归 `chinese_art`）。

### 1.6 视觉要素枚举 `elements`

与第二部分 8 章一一对应，用于作品墙筛选，也用于合并时的要素派生（11.3）：

| 值 | 中文 | 对应章 |
| --- | --- | --- |
| `composition` | 构图与视线 | 2.1 |
| `light` | 光影 | 2.2 |
| `color` | 色彩 | 2.3 |
| `form_space` | 形与空间 | 2.4 |
| `line_rhythm` | 线条与节奏 | 2.5 |
| `texture` | 质感与材料 | 2.6 |
| `typography` | 字体与版式 | 2.7 |
| `time_motion` | 时间与运动 | 2.8 |

### 1.7 年代分段（作品墙筛选，**由 `date.start` 派生，不存储**）

| 键 | 范围 | 显示 |
| --- | --- | --- |
| `pre1400` | start < 1400（含公元前，负数） | 1400 年以前 |
| `1400s-1500s` | 1400–1599 | 15–16 世纪 |
| `1600s-1700s` | 1600–1799 | 17–18 世纪 |
| `1800s` | 1800–1899 | 19 世纪 |
| `1900-1945` | 1900–1945 | 1900–1945 |
| `1946-1999` | 1946–1999 | 1946–1999 |
| `2000-` | ≥ 2000 | 2000 年以后 |

### 1.8 朝代起止年表（`date.precision: "dynasty"` 时全站统一，M4）

| 朝代 | `date.display` | start | end | id 年代段代码 |
| --- | --- | --- | --- | --- |
| 东汉 | 东汉 | 25 | 220 | `donghan` |
| 晋（西晋、东晋合称） | 晋 | 265 | 420 | `jin` |
| 东晋 | 东晋 | 317 | 420 | `dongjin` |
| 南北朝 | 南北朝 | 420 | 589 | `nanbeichao` |
| 隋 | 隋 | 581 | 618 | `sui` |
| 唐 | 唐 | 618 | 907 | `tang` |
| 五代 | 五代 | 907 | 960 | `wudai` |
| 北宋 | 北宋 | 960 | 1127 | `beisong` |
| 南宋 | 南宋 | 1127 | 1279 | `nansong` |
| 宋（不分南北） | 宋 | 960 | 1279 | `song` |
| 元 | 元 | 1271 | 1368 | `yuan` |
| 明 | 明 | 1368 | 1644 | `ming` |
| 清 | 清 | 1644 | 1911 | `qing` |

- 表外朝代（战国、西汉、北魏、辽、金等）不得自定起止年：写入本章 `_todo.md`，由总控在第 10 节登记后追加到本表。
- `century` 精度：第 n 世纪 `start = (n−1)×100`，`end = (n−1)×100 + 99`（如 13 世纪 1200–1299，与 1.7 的分段一致）。

---

## 2. `data/works.json` · 作品

**规则：没有数据记录的作品图片不允许出现在页面上。** 所有出现在页面上的作品（不论哪一段、是否精讲）都必须有一条记录。

### 2.0 记录单位（M1）

- **一条 works 记录 = 一件作品的一张图**（同一文件、同一裁切）。标注坐标相对这张图，所以图不同就必须是不同记录。
- 同一件作品的不同照片、不同局部、同一部影片的不同帧，各建一条记录，用 `group` 串起来；作品页据此显示"同一作品的其他画面"。
- 同一张图不同章想用不同裁切：先用 `compare.options[].view.crop` 或标注表达；确实需要另一张图（如 IIIF 另一区域），另建记录，填同一 `group`。
- 同一张图（按 11.3 的图身份键）只能有一条记录；不同 id 指向同一张图 → 合并失败。

### 2.1 字段表

| 字段 | 类型 | 必填 | 说明 / 取值 |
| --- | --- | --- | --- |
| `id` | string | 是 | 见 1.2、1.2.1；必须在登记表中（或按 11.4 新建） |
| `group` | string\|null | 是 | 同一件作品的多条记录填同一个值（格式同 id 规则，不带年代段），如 `yanzhenqing-jizhi`。只有一条记录时填 `null` |
| `part_label` | string\|null | 是 | 这张图是局部、某一开、某一段、某一帧时**必填**，如 `"局部：虹桥段"`、`"第 3 开"`、`"影片 50:50 处一帧"`；整件作品填 `null`。署名行与作品页标题后显示。**`title` 里不再写"（局部）"之类** |
| `title` | object | 是 | `{ zh: string, en: string, original: string\|null }`。`zh` 用通行中译名，`en` 用收藏机构或通行英文名。中国书画 `zh` 即原名，`en` 用机构英文名。影片帧填片名 |
| `creators` | array | 是 | 至少 1 项。每项 `{ zh: string, en: string, role: string\|null, life: string\|null }`。`role` 用于多作者（"导演""摄影指导""设计""工作室"），单一作者填 `null`；影片帧至少一项 `role: "导演"`。`life` 生卒，如 `"1632–1675"`、`"约 1045–1105"`。佚名：`{ zh: "佚名", en: "Unknown", role: null, life: null }` |
| `date` | object | 是 | 见 2.1.1 |
| `field` | enum | 是 | 见 1.5 |
| `medium` | string\|null | 是 | 媒材，如"布面油画""绢本设色""明胶银盐照片""钢筋混凝土" |
| `dimensions` | string\|null | 是 | 如 `"45.5 × 41 cm"`；建筑、电影填 `null` |
| `institution` | object\|null | 是 | `{ zh: string, en: string, url: string\|null }` 收藏机构；建筑、电影等无收藏机构填 `null`。不是建筑或电影而填 `null` 时，署名行显示"收藏机构未载，见来源页" |
| `location` | string\|null | 是 | 建筑所在地（"法国 普瓦西"）；其他填 `null` |
| `accession` | string\|null | 是 | 馆藏编号，有则填 |
| `embed` | enum | 是 | `"image"` = 嵌入真图；`"link_only"` = 不嵌入图片，仅跳转链接 + 可选自绘 SVG |
| `image` | object\|null | 条件 | `embed: "image"` 时必填，`link_only` 时**必须为 `null`**。见 2.2 |
| `alt` | string\|null | 条件 | `embed: "image"` 时必填：一句**客观**描述画面内容（给读屏和加载失败时用）。**不写作者名、作品名、风格名，不写评价**（练习揭晓前 alt 也会被读出）。`link_only` 填 `null` |
| `source_url` | string | 是 | 来源页 URL：Commons 文件页（`https://commons.wikimedia.org/wiki/File:...`）或博物馆藏品页；影片帧填 Commons 影片文件页。**`link_only` 作品此字段即"权威跳转链接"**，必须是官方或权威页面（官方网站、收藏机构藏品页、电影官方 / 发行方页面、设计师或基金会官网）；维基百科条目仅在无官方页时可用，且构建警告 |
| `license` | object | 是 | 见 2.3 |
| `derivable` | boolean | 是 | 许可是否允许演绎。`PD`/`CC0`/`CC-BY`/`CC-BY-SA` 为 `true`；`free-embed` 按该图库条款填写；`copyrighted` 必须为 `false`。**`edit` 练习与带 `view` 的对比额外要求 `license.code` ∈ {`PD`,`CC0`}**，见 3.3 |
| `diagram_svg` | string\|null | 是 | 自绘示意图路径，写 `"assets/svg/<名>.svg"`（8.5）；link_only 示意图文件名为 `w-<作品 id>`。只画抽象几何结构，不描摹原作。`link_only` 作品**强烈建议**有；`image` 作品可选 |
| `alternatives` | string[] | 是 | 开放许可的替代例子（其他作品 id），主要给 `link_only` 用；没有写 `[]` |
| `elements` | enum[] | 是 | owner 章写 1–4 个（1.6），写这件作品**最值得拿来讲**的要素。合并时并入"该作品以 `lecture` 出现的第二部分各章对应的要素"，合并后上限 8 |
| `summary` | string | 是 | 一句话（≤ 40 字），用于作品墙卡片、搜索结果、作品页顶部 |
| `today_question` | string\|null | 是 | 有值则进入"今日一图"候选池：一个观察问题（≤ 40 字）。只给 `embed: "image"` 的作品写 |
| `appearances` | array | 派生 | **合并时派生，作者不写，分片中省略此字段**。合并后形如 `[{ chapter, section }]`，规则见 2.5 与 11.3 |
| `notes` | array | 是 | 精讲与标注，按章节分开：`[{ chapter, text, annotations }]`，见 2.4。owner 章的 note 写在完整记录里，其他章的 note 写在 `works.patch.json`（11.1）；合并后按章号排序。只出现在图例、练习中的作品可以为 `[]` |
| `verified` | string | 是 | 最近一次核验（许可、URL 三档都请求成功、归属、年代）的日期 `YYYY-MM-DD`。当天图源断连、没能核完的不写 `verified`、不入库，记入 `_todo.md`（M16） |
| `verified_by` | string\|null | 是 | 阶段 4 独立核验时填 `"phase4"`，其余 `null` |

#### 2.1.1 `date` 对象（M4）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `display` | string | 是 | 页面显示文字："1072 年""约 1658 年""1665–1667 年""1930 年代""13 世纪""北宋" |
| `start` | integer | 是 | 年份，公元前用负数 |
| `end` | integer | 是 | 年份；单一年份时 = `start` |
| `precision` | enum | 是 | `"year"` 确切年份 · `"circa"` 约数 · `"range"` 年份区间 · `"decade"` 年代 · `"century"` 世纪 · `"dynasty"` 只知朝代 |
| `source_url` | string\|null | 是 | 年代不是取自本记录 `source_url` 那一页时，填年代依据的页面；否则 `null`。**建筑必填** |

规则：

1. 作品本身有纪年（款识、题记）或机构给出年份的，**必须用年份**，不得退回朝代。机构只标朝代但作品有公认纪年时，以款识为准并在 `date.source_url` 给依据（例：倪瓒《容膝斋图》按画上 1372 年纪年录入，`precision: "year"`，不按"元"录入）。
2. 只有朝代时：`display` 写朝代名，`precision: "dynasty"`，`start` / `end` 按 1.8 的表，全站统一。
3. `circa`：来源给出区间就用区间；只给"c. 1658"时 `start = end = 1658`。`decade`：1930 年代 = 1930–1939。`century`：见 1.8 末条。
4. 建筑：`date` 是**建造年代**，从权威页（官方网站、UNESCO、所在机构）取，`date.source_url` 必填；照片年份写进 `image.photo_credit`。
5. 影片帧：`date` 为影片首映年。
6. 不凭记忆写年份。作品墙年代分段仍按 `date.start` 派生（1.7）。

### 2.2 `image` 对象（M3）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `thumb` | string | 是 | 缩略图 URL，按 2.2.1 的表拼。用于作品墙、C-Gallery、章节卡封面、品味库列表、任务示例、取景框小地图 |
| `display` | string | 是 | **必填非空**。章节内、作品页、练习、今日一图显示用，按 2.2.1 的表拼 |
| `large` | string | 是 | 大图 URL，按 2.2.1 的表拼。看大图放大到 2× 后、`frame.size < 0.5` 的取景框、`view.crop` 宽 `< 0.5` 时用 |
| `display_w` | integer | 是 | `display` 档的**实际**像素宽（量出来，不是请求值） |
| `large_w` | integer | 是 | `large` 档的**实际**像素宽 |
| `aspect` | number | 是 | 图的 **宽 / 高**，保留 3 位小数；有 `region` 时填**裁切后**的宽高比。用于占位防跳动与标注层对齐 |
| `region` | string\|null | 是 | IIIF 区域参数原文，如 `"pct:0,0,100,88"`；整图为 `null`。**三档必须用同一个值**。非 IIIF 图源一律 `null` |
| `seek` | integer\|null | 是 | 影片帧所在秒数（Commons seek 缩略图）；非影片帧为 `null`。三档必须同一秒数 |
| `iiif` | string\|null | 是 | 机构提供的 IIIF Image API 服务基址（以 `/info.json` 前一级结尾）；有 `region` 时仍填服务基址；没有 `null` |
| `photo_credit` | string\|null | 是 | 建筑、服装实物等"照片作者不是作品作者"时填，如 `"照片：Carol M. Highsmith，2011"`；署名行显示。**公有领域照片也要填**。其他 `null` |

#### 2.2.1 各图源三档（定死，全站只有这一种写法）

| 图源 | thumb | display | large |
| --- | --- | --- | --- |
| Commons 图片 | `500px-` | `1280px-`（原图宽不足 1280 用 `960px-`；不足 960 用原图 URL） | `1920px-`（原图宽不足 1920 用原图 URL） |
| Commons 影片帧 | `500px-seek%3D<秒>-` | `960px-seek%3D<秒>-` | `1280px-seek%3D<秒>-`（片源宽不足 1280 时同 display） |
| Met | `web-large` | `web-large`（与 thumb 同一 URL） | `original` |
| Rijksmuseum / NGA / Getty（IIIF） | `/<region 或 full>/500,/0/default.jpg` | `…/1280,/0/default.jpg` | `…/2560,/0/default.jpg` |
| 台北故宫（IIIF） | `…/500,/0/default.jpg` | `…/1280,/0/default.jpg` | `…/2400,/0/default.jpg` |
| Smithsonian | `&max=500` | `&max=1280` | `&max=2560` |
| CMA | `_web` | `_web`（与 thumb 同一 URL） | `_print` |
| Unsplash | `?w=500&q=75&auto=format` | `?w=1280&q=75&auto=format` | `?w=2400&q=75&auto=format` |
| AIC、LoC 直链 | **不用**，只用 Commons 镜像 | | |

- IIIF 一律用"宽度"写法（`W,`），不用 `,H` 或 `!W,H`。请求宽度不得超过该区域的实际像素宽，不足时取实际宽，`display_w` / `large_w` 如实填。
- Commons URL 一律 `upload.wikimedia.org`，不含 `Special:FilePath`、`thumb.wikimedia.org`、`utm_` 参数；`<a>/<ab>` 段从 API 返回的 `thumburl` 复制，只换宽度前缀。
- 具体拼法与样例见 `docs/PRODUCTION-GUIDE.md` 第 5 节。

#### 2.2.2 硬性要求

- `thumb` / `display` / `large` **必须是同一张图、同一 `region`、同一 `seek`**（仅分辨率不同），否则标注会错位。
- 必须是可直接被 `<img>` 引用的图片 URL（不是 HTML 页面），HTTPS；不得使用要求登录、带过期签名或禁止热链的 URL。
- `aspect` 必须在 `[0.3, 6]`；超出的图（极长立轴、手卷）必须用 IIIF 区域截段，另建记录并填 `group`、`part_label`。
- `display_w ≥ 500`。
- **台北故宫带色卡、装裱的图**：用 `pct:` 区域裁掉色卡与装裱，三档同区域，`region` 记录原文，`iiif` 仍填服务基址；标注坐标相对裁切后的图。
- **Met 作品要放大看时**：凡用于 `frame.size < 0.5` 的取景框、`view.crop` 宽度 `< 0.5`、或讲解依赖细节（纸纹、笔触）的作品，先找同一图的 Commons 镜像（Met Open Access 批量上传的文件）并按 Commons 档位录入，许可按 Commons 文件页；找不到就换作品。
- **影片帧**：`source_url` 填 Commons 影片文件页；`title` 填片名，`part_label` 写哪一帧；`creators` 至少一项 `role: "导演"`；`date` 为影片首映年；`institution: null`；`license.note` 写明 Commons 的 PD 模板与片源版本（如"2014 年修复版"）。Commons 上有同一画面的独立静帧文件时优先用静帧。**只取正片画面，不取片头片尾字卡与修复方标识**（修复版重制的字卡可能是新作品）。seek 帧三档都要在录入时请求到 200 再入库。
- 阅读分辨率规则（M12）：取景框与 `view.crop` 所用档位的像素宽 × `size`（或 crop 宽）≥ 600（档位：≥ 0.5 用 `display_w`，< 0.5 用 `large_w`）。

### 2.3 `license` 对象

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `code` | enum | 是 | `"PD"` 公有领域 · `"CC0"` · `"CC-BY"` · `"CC-BY-SA"` · `"free-embed"`（明确允许嵌入的免费许可，如 Unsplash License）· `"copyrighted"`（版权期内且无开放许可，只能 `link_only`） |
| `version` | string\|null | 是 | CC 版本，如 `"4.0"`、`"2.0"`；`CC-BY` / `CC-BY-SA` **必填**；PD/CC0/copyrighted/free-embed 填 `null` |
| `url` | string\|null | 是 | 许可文本 URL（如 `https://creativecommons.org/licenses/by-sa/4.0/`）；`CC-BY` / `CC-BY-SA` **必填**；copyrighted 填 `null`；Unsplash 填 `https://unsplash.com/license` |
| `attribution` | string\|null | 是 | `CC-BY` / `CC-BY-SA` **必填**：照抄来源页要求的署名（作者名 / 用户名）。台北故宫必须含 `CC BY 4.0 @ www.npm.gov.tw`（格式："品名 國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw"）。其他 `null` |
| `note` | string\|null | 是 | 核实说明，如"Met Open Access 标注 Public Domain""Commons 文件页标 PD-Art (PD-old-100)"。Unsplash 写 `"Unsplash License"`（`code: "free-embed"`）。影片帧写 PD 模板与片源版本。室内建筑照片写明"核验日 Commons 文件页未见删除模板"（M18） |

一致性规则：`embed: "image"` ⇒ `code` ≠ `copyrighted`；`code: "copyrighted"` ⇒ `embed: "link_only"` 且 `derivable: false`。许可以机构或 Commons 页面标注为准，**核实不了不用**。

页面署名行由模板自动拼出：`作者 · 作品名[ · part_label] · 年代 · 收藏机构 · [photo_credit · ]许可（链接）· 来源（链接）`。`image.region` 非空且许可为 CC BY / BY-SA 时，署名行自动加"（经裁切）"。

### 2.4 `notes`：精讲与标注

同一件作品可以在不同章节被从不同角度精讲，所以精讲文字和标注**按章节分开存放**。

```json
"notes": [
  { "chapter": "2.2", "text": "……150–300 字……", "annotations": [ ... ] }
]
```

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `chapter` | string | 是 | 章号。**同一作品每章最多一条 note**（重复 → 合并失败） |
| `text` | string (MD) | 是 | 精讲正文。第二部分"跨领域精讲"150–300 字；第三、四部分代表作 100–250 字；概念图例可短至 1–2 句 |
| `annotations` | array | 是 | 第二部分精讲 2–5 条；其他可为 `[]` |

**标注对象**（坐标 0–1 相对比例）：

| `type` | 用途 | 几何字段 | 显示 |
| --- | --- | --- | --- |
| `gaze` | 视线路径 | `points: [[x,y], ...]`（≥ 2 点，按视线经过顺序） | 折线，终点带箭头，起点带小圆点 |
| `light` | 光源方向 | `points: [[x1,y1],[x2,y2]]`（恰 2 点，从光源指向受光处；光源在画外时起点可在边缘 0 或 1 上） | 粗箭头，虚线 |
| `structure` | 结构线（构图线、透视线、对角线、三角形、地平线、网格） | `points: [[x,y], ...]`（≥ 2 点）+ `closed: boolean`（true 则首尾相连成多边形） | 细实线 |
| `region` | 区域圈注 | `shape: "ellipse" \| "rect"` + `box: [x, y, w, h]`（左上角 + 宽高；`x+w ≤ 1`、`y+h ≤ 1`） | 描边圈，不填充 |
| `swatch` | 色块取样点 | `point: [x, y]` + `hex: "#RRGGBB"`（人工目测取色，不读像素） | 小圆点 + 旁边色块 |

每条标注的公共字段：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 在该 note 内唯一，`a1`、`a2`…（显示时作为编号 ①②；`{{work ID show=a1,a3}}` 按它筛选） |
| `type` | enum | 是 | 上表五选一 |
| `label` | string | 是 | **一句说明**（≤ 40 字），显示在图下编号列表中，点击编号高亮对应标注 |
| 几何字段 | 见上表 | 是 | 不适用的几何字段不要写 |

- 对 `embed: "image"` 作品，坐标相对**这张图**（有 `region` 时相对裁切后的图，与 `aspect` 对应）。
- 对 `link_only` 作品，标注画在 `diagram_svg` 上，坐标相对 SVG 的 viewBox；没有 `diagram_svg` 的 `link_only` 作品 `annotations` 必须为 `[]`。
- 颜色由模板按 `type` 统一分配（不在数据里写颜色），保证深浅色模式下都清晰。

### 2.5 `appearances.section` 枚举（合并时派生）

| 值 | 含义 | 派生来源（11.3） |
| --- | --- | --- |
| `demo` | 完整示范 | 第一部分 `## 示范` 段内的块级短代码 |
| `figure` | 概念图例 | `## 概念`、`## 图例` 段内的块级短代码 |
| `look_first` | 先看再讲 | `## 先看再讲` 段 |
| `lecture` | 跨领域精讲 | `## 跨领域精讲` 段（**"每章 10–20 件""≥ 4 领域""嵌入真图 ≥ 70%"只按此计数**） |
| `compare` | 对比练习 | `compare` 练习的 `options[].work` |
| `edit` | 改一处 | `edit` 练习的 `work` |
| `analysis` | 陌生作品分析 | `analysis` 练习的 `work`（第二部分：该作品**全站**不得有其他任何出现，M17） |
| `task` | 拍摄任务示例参考 | `tasks.examples[].work` |
| `representative` | 代表作精讲 | 第三、四部分 `## 代表作品` 段 |
| `identify` | 辨认练习 | `identify` 练习的 `work` 与 `options[].work` |
| `out` | 第五部分引用 | 第五部分任何段 |

上表未列的段落（如 `## 视频与延伸`、`## 在解决什么问题`）里的块级作品短代码记为 `figure`。行内 `{{worklink}}` 不产生 appearance。

### 2.6 示例

见 `data/works.json`：一条 `embed: "image"` 的公有领域绘画（含 4 种标注），一条 IIIF 区域裁切的台北故宫书法局部（CC BY，`group` + `part_label`），一条 `link_only` 的版权电影（含自绘示意图与替代例子）。

---

## 3. `data/exercises.json` · 练习

四种类型共用一个文件，以 `type` 区分。

### 3.1 公共字段

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 见 1.2 |
| `type` | enum | 是 | `"compare"` 对比 · `"edit"` 改一处 · `"analysis"` 陌生作品分析 / 自由作答 · `"identify"` 辨认 |
| `chapter` | string | 是 | 所属章号 |
| `order` | integer | 是 | 章内同类型的顺序，从 1 起 |
| `title` | string | 是 | 短标题（≤ 20 字），用于练习记录页列表 |
| `question` | string (MD) | 是 | 题干（观察问题）。对比与辨认题**不得出现该题作品的作者名或作品名**（构建警告） |
| `explanation` | string (MD) | 是 | 解析，提交后显示，必须指到画面上的具体位置。`analysis` 类型此字段写"写作提示"，参考分析放 `reference` |
| `elements` | enum[] | 是 | 见 1.6，可为 `[]` |

### 3.2 `compare` 两件作品对比（不计分）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `options` | array | 是 | 2 项（二选一）；单选题最多 4 项。每项 `{ key: "A"\|"B"\|"C"\|"D", work: string\|null, svg: string\|null, label: string\|null, view: object\|null }` |
| `options[].work` | string\|null | 是 | 作品 id |
| `options[].svg` | string\|null | 是 | 自绘 SVG 选项，值为 `"assets/svg/<名>.svg"`（8.5）。**`work` 与 `svg` 恰有一个非空**；`svg` 非空时 `view` 必须为 `null`。SVG 选项没有署名行、没有收藏按钮，揭晓前后显示相同 |
| `options[].label` | string\|null | 是 | 选项短标签；不得含作者名、作品名 |
| `options[].view` | object\|null | 是 | 用同一件作品做"改一处前后"静态对比时用：`{ crop: [x,y,w,h]\|null, filter: { brightness?: number, contrast?: number, saturation?: number, temperature?: number }\|null }`，数值含义与实现同 3.3。普通对比填 `null`。`view` 非空时该作品须满足 `edit` 的许可要求（PD/CC0）；`crop` 宽 `< 0.5` 时用 `large` 档，且满足 2.2.2 的分辨率规则 |
| `reason_required` | boolean | 是 | 固定为 `true`：**必填一句理由**才能提交 |
| `reason_placeholder` | string\|null | 是 | 输入框提示语；`null` 用默认"用一句话说出你的依据" |
| `preferred` | string\|null | 是 | 解析倾向的选项 key；开放题（两者各有道理）填 `null`。揭晓时显示"解析倾向 A"或"两者都成立"，**不显示对错、不计分** |

两个选项不得同为"同一作品且 `view` 都为 `null`"。

### 3.3 `edit` 改一处

只能用 `license.code` ∈ {`PD`, `CC0`} 且 `embed: "image"` 的作品。浏览器内用 CSS 实时处理，**不用 canvas 读像素，不用 SVG 滤镜**。

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `work` | string | 是 | 作品 id |
| `params` | array | 是 | 1–2 个可调参数，见下表 |

`params[]` 每项：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `param` | enum | 是 | `"crop"` 裁切取景框 · `"brightness"` 明度 · `"contrast"` 对比度 · `"saturation"` 饱和度 · `"temperature"` 色温 |
| `control` | enum | 是 | `"slider"`（明度/对比度/饱和度/色温）· `"toggle"`（两态开关）· `"frame"`（仅 crop：取景框） |
| `label` | string | 是 | 控件名，如"明度" |
| `min`,`max`,`step` | number | slider 必填 | 范围与步长；其他控件填 `null` |
| `values` | array | toggle 必填 | 恰 2 个值 `[off, on]`，如 `[100, 0]`（饱和度原图 ↔ 黑白）；其他控件填 `null` |
| `frame` | object | frame 必填 | `{ aspect: number, size: number }`：取景框 宽/高，与取景框宽度占原图宽度的比例。**`size` ∈ [0.15, 1]**；`size < 0.5` 用 `large` 档；所用档位像素宽 × `size` ≥ 600。其他控件填 `null` |
| `initial` | number \| [x,y] | 是 | 初始值。slider/toggle 为数值；frame 为取景框**中心点** `[x, y]`（0–1） |
| `target` | number \| [x,y] | 是 | 解析建议值（"解析认为停在这里最好"） |
| `tolerance` | number | 是 | 用户最终值与 `target` 的差 ≤ 此值时提示"和解析一致"。frame 按中心点欧氏距离计 |
| `unit` | string\|null | 是 | 显示单位，如 `"%"` |

参数含义（实现必须统一）：

| param | 值域 | 实现 |
| --- | --- | --- |
| `brightness` | 0–200，100 = 原图 | `<img>` 上 `brightness(v/100 × 色温补偿)` |
| `contrast` | 0–200，100 = 原图 | `<img>` 上 `contrast(v/100)` |
| `saturation` | 0–200，100 = 原图，0 = 黑白 | `<img>` 上 `saturate(v/100)` |
| `temperature` | −100（冷）… 0（原图）… +100（暖） | **正片叠底色层，纯 CSS，无 SVG 滤镜**（M7）。结构：`.vt-edit-stage { position: relative; isolation: isolate; }` 内放 `<img>`，其上一层 `.vt-temp { position: absolute; inset: 0; mix-blend-mode: multiply; pointer-events: none; }`。`k = \|v\| / 100 × 0.30`。暖（v > 0）色层 `rgb(255, 255×(1−0.35k), 255×(1−k))`；冷（v < 0）色层 `rgb(255×(1−k), 255×(1−0.35k), 255)`；v = 0 色层 `display: none`。亮度补偿：`<img>` 的 `brightness()` 再乘 `(1 + 0.45k)`。回退：`CSS.supports('mix-blend-mode', 'multiply')` 为假时，色层改普通半透明（暖 `#ff9a3c` / 冷 `#3c8cff`，`opacity: k × 0.5`） |
| `crop` | 取景框中心 `[x,y]` | 外层容器按 `frame.aspect` 固定比例、`overflow:hidden`；内部图片按 `1/frame.size` 放大并用 `transform: translate()`（或 `object-position`）移动；中心点被限制在使取景框不超出原图的范围内 |

`<img>` 上的滤镜串固定为 `brightness(b × 补偿) contrast(c) saturate(s)`，色温由色层完成；串联顺序 brightness → contrast → saturation → temperature。`view.filter.temperature` 的静态对比用同一实现。

### 3.4 `analysis` 陌生作品分析 / 自由作答

第二部分每章恰 1 个（`ana-2-X`）；第一部分小练习中的"描述练习""好与喜欢"也用此类型（id 用 `ana-1-X-NN`）。

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `work` | string | 是 | 作品 id。第二部分（`ana-2-X`）：该作品**全站不得有其他任何出现**（任何章的任何段落、练习、任务、图例；M17） |
| `min_sentences` | integer | 是 | 默认 3（提示用，按中文句号 / 问号 / 感叹号粗略计数，不足时提示但允许提交） |
| `max_sentences` | integer | 是 | 默认 5（仅提示） |
| `reference` | string (MD) | 是 | 参考分析，提交后显示，150–300 字 |
| `checklist` | array | 是 | 自评清单 3–6 项：`[{ id: "c1", text: string }]`，提交后可勾选 |

### 3.5 `identify` 辨认练习（有客观答案）

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `work` | string\|null | 是 | 题目展示的作品；若题目是"从几件作品中选出……"则为 `null`，作品放在 options |
| `options` | array | 是 | 2–6 项：`[{ key: "A".., label: string\|null, work: string\|null, svg: string\|null }]`，**`label`、`work`、`svg` 至少一个非空**；`svg` 写 `"assets/svg/<名>.svg"` |
| `multi` | boolean | 是 | 是否多选（如 1.2 的词汇勾选） |
| `answer` | string[] | 是 | 正确选项 key 数组；单选时长度为 1 |
| `reason_required` | boolean | 是 | 是否必填依据。第三、四部分默认 `true`（规格 4.2"说出依据"）；第一部分词汇勾选可为 `false` |

提交后显示：对 / 错（多选显示每项对错）、正确答案、`explanation`（依据，至少举两个画面上看得见的特征；第三、四部分不足 40 字构建警告）。

### 3.6 每章数量要求（构建校验）

| 部分 | compare | edit | analysis | identify |
| --- | --- | --- | --- | --- |
| 一 | 合计 1–2 个小练习（任意类型，不含 edit） | — | — | — |
| 二 | 6–10 | 2–3 | 恰 1 | 可选 |
| 三、四 | 可选 | — | — | ≥ 4 |

---

## 4. `data/tasks.json` · 拍摄任务

只在第二部分，每章 2–3 个，全站约 20 个。照片不上传，只记录完成状态、自评和反思。

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | `task-2-X-NN` |
| `chapter` | string | 是 | `"2.1"`–`"2.8"` |
| `order` | integer | 是 | 章内顺序 |
| `title` | string | 是 | ≤ 12 字，如"窗边转一圈" |
| `purpose` | string | 是 | 目的：训练哪种观察（一句） |
| `requirements` | object | 是 | 见下 |
| `examples` | array | 是 | 示例参考 1–3 项：`[{ kind: "work"\|"svg"\|"text", work: string\|null, svg: string\|null, text: string }]`。`work` 引用作品 id；`svg` 写 `"assets/svg/<名>.svg"`；`text` 为说明（`kind: "text"` 时只有文字） |
| `checklist` | array | 是 | 自评清单 **3–5 项**：`[{ id: "c1", text }]` |
| `reflection` | string[] | 是 | 反思问题 1–2 个（用户各写一两句） |
| `elements` | enum[] | 是 | 见 1.6 |

`requirements`：

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `what` | string | 是 | 拍什么 |
| `count` | string | 是 | 拍几张，如"6 张""横竖各 1 张" |
| `constraints` | string[] | 是 | 限制条件 1–4 条（"用限制逼出观察"；只需手机，不修图，不需器材） |
| `minutes` | integer | 是 | 预计用时（分钟） |
| `setting` | enum | 是 | `"indoor"` · `"outdoor"` · `"any"` |

---

## 5. `data/videos.json` · 视频

嵌入用 `https://www.youtube-nocookie.com/embed/<youtube_id>?start=<start>[&end=<end>]&rel=0&playsinline=1`；不下载、不截图。

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | `vid-…` |
| `title` | object | 是 | `{ zh: string\|null, original: string }`：原标题照抄；`zh` 为本站给的中文意译（可 `null`） |
| `channel` | string | 是 | 频道名（照抄） |
| `channel_url` | string | 是 | 频道主页 URL |
| `kind` | enum | 是 | `"video_essay"` 影像分析视频论文 · `"museum"` **博物馆或机构官方讲解**（如 Salk Institute 官方视频）· `"trailer"` 官方预告片 · `"lecture"` 讲座 |
| `youtube_id` | string | 是 | 11 位视频 ID |
| `url` | string | 是 | `https://www.youtube.com/watch?v=<id>`（跳转链接，带 `&t=<start>s` 由模板拼） |
| `start` | integer | 是 | 起始秒数（整数），从头看为 `0` |
| `end` | integer\|null | 是 | 建议停止秒数；不限 `null`。**`duration > 1200` 秒的必须有 `end`，且 `end − start ≤ 900`**，否则不得嵌入，只能写进正文"延伸链接" |
| `duration` | integer\|null | 是 | 全片秒数（核验时记录） |
| `language` | string | 是 | 主要语言 ISO 639-1：`"en"`、`"zh"`、`"ja"`、`"fr"`… |
| `zh_subtitles` | enum | 是 | `"official"` 官方中文字幕 · `"none"` 无（YouTube 自动翻译不算） |
| `bilibili` | object\|null | 是 | `{ url: string, uploader: string, uploader_kind: "official"\|"author" }`；**只收官方账号或作者本人上传**。没有则 `null` |
| `bilibili_note` | string\|null | 是 | `bilibili` 为 `null` 时必须写 `"暂无官方版本"`；否则 `null` |
| `note` | string | 是 | 看它时留意什么（一句，可含时间点） |
| `chapters` | string[] | 派生 | **派生自 `{{video}}` 的使用，作者不写，分片中省略** |
| `verified` | string | 是 | 核验日期（视频可播放、频道归属、时间戳正确） |

去重：键为 `youtube_id` + `start`。相同键、不同 id → 合并失败。同一视频已由别章录入时，本章只写 `{{video <已有 id>}}`，不再建记录。

---

## 6. `data/glossary.json` · 术语

约 200 条。章节正文中用 `{{term id}}` 引用，点按显示一句解释。术语 id 与 owner 由 `data/_parts/_terms.json` 登记（11.2）。

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 英文术语 kebab-case；无通行英文的用拼音（`cun-fa`、`bu-bai`）；必须在 `_terms.json` 中 |
| `zh` | string | 是 | 中文术语。同一 `zh` 对应两个 id → 合并失败 |
| `en` | string\|null | 是 | 英文术语；中国书画专有词无通行英文时可 `null` |
| `aliases` | string[] | 是 | 同义词 / 别称（供搜索），可 `[]` |
| `short` | string | 是 | **一句解释**，≤ 50 字，不用其他术语解释术语 |
| `chapters` | string[] | 派生 | **合并时派生，分片中省略**：`chapters[0]` = `_terms.json` 指定的 owner 章（术语表页"去这一章看"链接到它），其余按 `{{term}}` 使用情况按章号排序 |
| `related` | string[] | 是 | 相关术语 id，可 `[]` |

每个术语只由 owner 章写进本章 `glossary.json`；非 owner 章只在正文用 `{{term id}}`。

---

## 7. localStorage 个人数据

### 7.1 存储

- 单一键：`vt:data`，值为下面对象的 JSON 字符串。
- 所有读写包 `try/catch`。读失败（隐私模式、配额满、JSON 损坏）时：使用内存中的空对象继续运行，页面顶部显示一次提示"浏览器无法保存记录，建议先导出"；JSON 损坏时把原字符串另存到 `vt:data:corrupt-<时间戳>` 后再重置（不静默丢数据）。
- 每次写入前更新 `updated_at`。写入采用"读—改—写"，避免多标签页互相覆盖（写前重新读取并按条目合并）。
- 站点加载时调用一次 `navigator.storage.persist()`（有则调，结果不提示）。
- **所有用户输入（理由、标签、分析、反思，含导入来的）一律用文本节点渲染，不拼进 HTML。**

### 7.2 结构（version 1；v1.1 只加可选字段）

```json
{
  "app": "visual-taste",
  "version": 1,
  "created_at": "2026-11-25T08:00:00.000Z",
  "updated_at": "2026-11-25T09:12:00.000Z",

  "meta": {
    "last_export_at": null,
    "records_since_export": 0
  },

  "favorites": {
    "<work_id>": {
      "reason": "为什么收藏（自由文本，可空字符串）",
      "tags": ["自由输入的标签"],
      "deleted": true,
      "created_at": "ISO",
      "updated_at": "ISO"
    }
  },

  "answers": {
    "<exercise_id>": {
      "type": "compare | edit | analysis | identify",
      "choice": ["A"],
      "reason": "一句理由",
      "values": { "brightness": 45, "contrast": 120, "crop": [0.42, 0.48] },
      "text": "陌生作品分析正文",
      "work": "仅今日一图记录使用",
      "checklist": ["c1", "c3"],
      "correct": true,
      "submitted_at": "ISO",
      "updated_at": "ISO"
    }
  },

  "tasks": {
    "<task_id>": {
      "status": "todo | done",
      "checklist": ["c1", "c2"],
      "reflection": ["第 1 个反思问题的回答", "第 2 个……"],
      "done_at": "ISO 或 null",
      "updated_at": "ISO"
    }
  },

  "progress": {
    "<chapter_id>": { "visited_at": "ISO", "scroll": 0.42 }
  },

  "last_position": {
    "path": "/language/light/",
    "chapter": "2.2",
    "anchor": "compare",
    "title": "2.2 光影",
    "at": "ISO"
  },

  "prefs": {
    "theme": "system | light | dark",
    "annotations": true
  }
}
```

字段规则：

| 位置 | 规则 |
| --- | --- |
| `meta` | 可选（旧数据没有时按 `{ last_export_at: null, records_since_export: 0 }` 处理）。每次新增或修改收藏、作答、任务时 `records_since_export` 加一；导出成功后清零并写 `last_export_at`。距上次导出超过 7 天且 `records_since_export ≥ 5`（或从未导出且记录 ≥ 5 条）时，首页与 `/me/` 顶部显示一条可关闭的提示："你有 N 条新记录还没备份 · 去导出" |
| `favorites.*.deleted` | 可选。**取消收藏为软删除**：条目保留，写 `"deleted": true` 并更新 `updated_at`；页面按未收藏处理（品味库不列出、♡ 为空心）；合并时照常比较 `updated_at`。重新收藏时去掉该标记（保留原 `reason`、`tags` 供编辑） |
| `answers.*` | 只存与类型相关的字段，其余省略：compare → `choice`（长度 1）+ `reason`；identify → `choice` + `reason`（可空）+ `correct`；edit → `values`（键为 param 名：`brightness` / `contrast` / `saturation` / `temperature` / `crop`）；analysis → `text` + `checklist`。`submitted_at` 为首次提交时间；再次修改只更新 `updated_at` |
| `tasks.*.status` | 只有 `todo` / `done` 两态；勾选或写反思不自动改状态，用户点"标记完成"才变 `done` |
| `reflection` | 数组下标与 tasks.json 中 `reflection` 问题一一对应 |
| `tags` | 去首尾空格、去重、保留大小写；单个标签 ≤ 20 字 |
| 文本长度 | 单个文本字段 ≤ 2000 字，超出截断并提示 |
| `progress.scroll` | 0–1，章节页离开时记录 |
| 今日一图观察 | 键为 `today-<YYYY-MM-DD>`，`type: "analysis"`，只有 `text`，另加 `work`（当天作品 id）；不对应 exercises.json 条目 |
| 引用不存在的 id | 保留（内容更新后 id 可能暂缺），页面上显示"该条目已下线" |

### 7.3 导出导入

- **导出**：下载文件 `visual-taste-<YYYYMMDD>.json`，内容为上面对象加一个字段 `"exported_at": "ISO"`。同时提供"复制到剪贴板"（手机上下载文件不便时用）。在不支持文件下载的环境（添加到主屏幕的网页应用）改用系统分享（`navigator.share` 分享文件或文本）；复制到剪贴板保留。导出成功后更新 `meta`。
- **导入**：选择文件或粘贴文本 →
  1. JSON 解析失败 → 报错，不改动现有数据；
  2. `app` ≠ `"visual-taste"` → 报错；
  3. `version` > 当前版本 → 报错"请先更新网站"；`version` < 当前 → 依次运行迁移函数 `migrate[v]`（v1 时为空，预留）；
  4. 让用户选择 **合并**（默认）或 **覆盖**：
     - 合并：`favorites` / `answers` / `tasks` 按 id 逐条比较，`updated_at` 较新的一方胜（软删除的收藏同样参与比较，不复活）；`favorites.tags` 取并集（较新一方为 `deleted` 时不并）；`progress` 取较新；`last_position` 取 `at` 较新；`prefs`、`meta` 保留本机；
     - 覆盖：整体替换（替换前自动把当前数据存为 `vt:data:backup-<时间戳>`）。
  5. 完成后显示"导入 N 条收藏、M 条作答、K 个任务"。导入的文本同样只用文本节点渲染。
- **清空**：二次确认后删除 `vt:data`（先自动导出一份到下载）。
- **iOS 说明**（`/me/data/` 页面文字）："iPhone 上一周不打开本站，Safari 可能清掉记录。把本站'添加到主屏幕'可以避免。"并写明"主屏幕应用与 Safari 的存储互相独立，换过去之前先导出再导入"。站点提供 `manifest.webmanifest`（`display: standalone`，`start_url` 与 `scope` 用 `BASE_URL`）。

---

## 8. 内容 Markdown

### 8.1 文件位置

`content/<部分目录>/<slug>.md`，部分目录与 slug 见 `02-toc.md`。例：`content/language/light.md`。

### 8.2 frontmatter

**所有字符串值一律加英文双引号**（防 `: ` 截断）；`id` 必须加引号；整数不加引号。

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
checklist:
  - "先看光从哪里来"
status: "draft"
updated: "2026-11-25"
---
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `id` | 是 | 章号，字符串 |
| `part` | 是 | 1–5 |
| `slug` | 是 | 与文件名一致 |
| `template` | 是 | `"see"` \| `"lang"` \| `"style"` \| `"out"`（第三、四部分都用 `style`） |
| `title` / `title_en` | 是 | |
| `summary` | 是 | 一句话定位，≤ 50 字 |
| `order` | 是 | 部分内顺序 |
| `cover` | 是 | 封面作品 id（首页、目录卡片用），须为 `embed: "image"` |
| `look_first_question` | 仅 lang | |
| `checklist` | 仅 style | 观看清单 4–8 条 |
| `status` | 是 | `"draft"` \| `"review"` \| `"done"`；draft 不进生产构建 |
| `updated` | 是 | `"YYYY-MM-DD"`，**按字符串校验** |

**`words` 字段删除**，字数由构建统计。上一章 / 下一章由 `part` + `order` 自动生成，不写进 frontmatter。

### 8.3 正文分段：固定 H2 标题

正文只用 `##`（段）和 `###`（段内小节）。各模板的 `##` 标题**文字固定、顺序固定**，构建脚本据此识别段落、生成锚点和段内导航、派生 `appearances`，缺段或乱序时构建失败。

| 模板 | `##` 标题（按顺序） → 锚点 |
| --- | --- |
| `see`（第一部分） | `示范` → `demo` · `图例` → `figures` · `小练习` → `practice` |
| `lang`（第二部分） | `先看再讲` → `look-first` · `概念` → `concepts` · `跨领域精讲` → `lecture` · `对比练习` → `compare` · `改一处` → `edit` · `陌生作品分析` → `analysis` · `拍摄任务` → `tasks` · `视频与延伸` → `more` |
| `style`（第三、四部分） | `在解决什么问题` → `problem` · `看它时注意什么` → `checklist` · `代表作品` → `works` · `辨认练习` → `identify` · `视频与延伸` → `more` |
| `out`（第五部分） | 不固定，自由使用 `##` |

`style` 模板的"看它时注意什么"段正文可为空，由 frontmatter `checklist` 渲染；正文写在此段的文字显示在清单下方。

### 8.4 短代码与解析（M9，实现方式为强制）

**语法**：

```
{{名称 参数1 参数2 键=值 键="带空格的值"}}
{{名称 参数|显示文字}}
```

- 双花括号包裹；名称为小写字母；参数之间用空格分隔；`键=值` 为可选参数，值含空格时用英文双引号；`|` 之后为显示文字（只用于行内短代码）。
- **块级短代码**（`work` `fig` `gallery` `svg` `ex` `task` `video`）必须**独占一行，前后各空一行**；**行内短代码**（`term` `worklink` `ch`）可以出现在句子中间。
- **参数值限制**：`caption="…"` 等引号值内不得出现 `"`、`|`、`{`、`}`；需要引号用「」。
- 引用不存在的 id → 构建失败（不是警告）。
- 代码块（```` ``` ````）内不处理短代码（原样输出）。
- **正文禁用 Markdown 图片语法 `![]()` 和 `<img>`，出现即失败**（图片只能经短代码进入，保证每张图有记录）。

**解析方式（强制）**：不用 Astro 自带的 Markdown 渲染。`src/lib/chapter.ts` 导出 `parseChapter(raw)`，对**原始文本**按行处理：

1. 按固定 `##` 标题切段，得到 `sections[{ anchor, title, blocks }]`；
2. 段内独占一行、匹配 `^\{\{(work|fig|gallery|svg|ex|task|video)\s[^{}]*\}\}$` 的行切为 `{ type: "shortcode", name, args }`；参数串按 `/(\w+)="([^"]*)"|(\w+)=(\S+)|(\S+)/g` 拆分；
3. 其余连续文本为 `{ type: "md", source }`：先把行内短代码（`term`、`worklink`、`ch`，正则 `/\{\{(term|worklink|ch)\s+([^{}|]+?)(?:\|([^{}]+))?\}\}/g`）替换成 HTML 字符串，再交给 Markdown 处理器（**关闭 smartypants**）转 HTML；正文中根相对的站内链接在这一步补 `BASE_URL`；
4. 页面模板遍历 `blocks`：`md` 块用 `set:html`，`shortcode` 块渲染真正的 Astro 组件；
5. 代码块内不处理短代码。

**短代码清单**：

| 短代码 | 级别 | 参数 | 渲染 |
| --- | --- | --- | --- |
| `{{work ID}}` | 块 | 可选 `note=章号`（默认当前章）、`annotations=on\|off`（默认 on）、`show=a1,a3`（只显示列出的标注 id，默认全部）、`text=off`（不显示精讲文字，默认 on） | 精讲卡：图片（或 link_only 卡）+ 标注层 + 标注列表 + 精讲文字（取该章 note）+ 署名行 + 收藏按钮。**所在章没有该作品的 note 且未写 `note=` → 失败** |
| `{{fig ID}}` | 块 | 可选 `caption="…"` | 图例：图片 + 一句说明（默认用 `summary`）+ 署名行（常显），无精讲、无标注 |
| `{{gallery ID ID ID …}}` | 块 | 2–4 个作品 id | 并排小图（先看再讲用），点开进作品页；署名折叠但随时可展开 |
| `{{svg 名}}` | 块 | **不带路径和扩展名的 `<名>`**（指 `assets/svg/<名>.svg`）；可选 `caption="…"` | 自绘示意图（非作品，不需要作品记录） |
| `{{ex ID}}` | 块 | — | 练习组件（按 type 渲染） |
| `{{task ID}}` | 块 | — | 拍摄任务卡 |
| `{{video ID}}` | 块 | — | 视频组件 |
| `{{term ID}}` | 行内 | 可选 `|显示文字`（默认显示 `zh`） | 带虚下划线的术语，点按弹出一句解释 |
| `{{worklink ID|显示文字}}` | 行内 | 显示文字必填 | 链接到作品页 |
| `{{ch 章号}}` | 行内 | 可选 `|显示文字`（默认"章号 标题"） | 链接到章节；指向 `status: "draft"` 的章 → 渲染为纯文字并警告（验收时不得有 draft） |

**同一作品分步示范**：同一章可多次 `{{work ID}}` 同一作品，各带不同 `show=`（1.1 的四步示范即同一作品四次）。

**书法入口标记**：以 `✎` 开头的引用块，渲染为 `<aside class="vt-bridge">`（左侧竖线 + "从书法看"小标）。第二部分每章"概念"段少于 2 个 → 警告（写作要求是至少 2 个）。

```markdown
> ✎ 写一个字时的重心：「戈」字一笔斜钩就能把整个字撑住。
```

**路径写法统一**：数据文件里一律写 `assets/svg/<名>.svg`（`diagram_svg`、`tasks.examples[].svg`、`options[].svg`）；正文短代码里一律写不带路径和扩展名的 `<名>`。

例：

```markdown
## 先看再讲

先别管术语。看下面四张图，问自己一个问题：光是从哪边来的？

{{gallery vermeer-milkmaid-1658 lange-migrant-mother-1936 anon-chartres-window-c13 dreyer-joan-1928}}

## 概念

### 光的方向

书法里墨色的浓淡就是一种明度（见 {{ch 1.3}}）。{{term chiaroscuro|明暗对照法}}（chiaroscuro）把这个道理推到极致。

> ✎ 墨分五色：同一管笔里，焦、浓、重、淡、清的层次就是明度阶梯。

{{fig caravaggio-calling-matthew-1599 caption="光从右上方斜射进来"}}

## 对比练习

{{ex cmp-2-2-01}}
```

**中英对照"首次出现"**：作者在每章第一次写人名、作品名、术语时手动写成"中文（English）"；`{{term}}` 不自动加英文。

### 8.5 自绘 SVG 的硬性要求（M5）

1. 文件放 `assets/svg/`，文件名 `^[a-z0-9]+(-[a-z0-9]+)*$`，带章前缀防撞名：概念与练习用图 `c<章号去点>-<名>`（`c27-tracking-loose`），link_only 示意图 `w-<作品 id>`。
2. 必须有 `viewBox`、`<title>`（一句客观描述，充当 alt）；不得含 `<script>`、`<image>`、外部引用、`<foreignObject>`。
3. 线条与文字用 `currentColor`；需要的少量色块用固定色，深浅色下都要可辨。内联时由构建给 `id` 加前缀防冲突。
4. 版式类 SVG 的 `viewBox` 宽固定 360；正文样张字号不小于 13 个单位（手机全宽显示时约等于 13 px）。SVG 不会自动换行，多行文字用 `<tspan>` 逐行排。
5. 字体类别本身是考点时（宋、黑、楷、衬线、无衬线），文字**转成路径**，字形只能取自开放字体许可的字体（思源宋体、思源黑体、霞鹜文楷、Source Serif、Source Sans），在 `/about/` 列出。字体类别不是考点时（字距、行距、对齐、层级），用 `<text>` 并继承页面字体。
6. 只画抽象几何，不描摹原作，不描摹商业字体（D-22）。

---

## 9. 构建期校验清单（搭站子代理实现为 `npm run check`）

失败 = 构建失败；警告 = 打印但继续。`npm run build` 与 `npm run check` 先跑 `npm run data:merge`（第 11 节）。

**数据完整性（失败）**

1. 五个文件均符合本 schema（建议用 zod 定义，Astro content collections 的 `file()` loader + 自定义 parser 读 `items`）。
2. 所有 id 唯一、格式合法；所有交叉引用（works ↔ exercises / tasks / videos / glossary / 正文短代码 / frontmatter `cover` / `alternatives` / SVG 路径）存在。
3. `embed: "image"` ⇒ `image`、`alt` 非空，`license.code` ≠ `copyrighted`；`link_only` ⇒ `image: null`、`source_url` 非空。
4. `CC-BY` / `CC-BY-SA` ⇒ `license.attribution` 非空。
5. `edit` 练习及带 `view` 的 compare 选项 ⇒ 作品 `license.code` ∈ {PD, CC0}、`derivable: true`、`embed: image`。
6. 标注坐标全部在 [0, 1]；每种 `type` 的几何字段齐全；`link_only` 且无 `diagram_svg` 时 `annotations` 为空。
7. 视频 `bilibili: null` ⇒ `bilibili_note: "暂无官方版本"`。
8. 正文 H2 段落按模板齐全且顺序正确。

**章节验收（第二部分失败，其余警告）**

9. 第二部分每章：`lecture` 作品 10–20 件、覆盖 ≥ 4 个 `field`、其中 `embed: image` ≥ 70%；每件 lecture 作品本章 note 有 2–5 条标注、正文 150–300 字。
10. 第二部分每章：compare 6–10、edit 2–3、analysis 恰 1、task 2–3、video 1–3。
11. 第三、四部分每章：`representative` 8–15 件、identify ≥ 4。
12. （v1.1 删除：`appearances` 改为合并时派生，不再交叉核对。）

**其他（警告）**

13. `verified` 早于 180 天。
14. `today_question` 候选池少于 30 件。
15. 第二部分正文字数不在 4000–6000（字数由构建统计）。
16. 仍存在 `EXAMPLE-` 条目（合并时已删除，构建时再过滤）。

**v1.1 新增 · 失败**（M15 及 M4、M5、M9、M12、M17）

17. `data:merge` 的全部冲突规则（11.3）：同一 id 两条完整记录；不同 id 指向同一张图；patch 指向的 id 没有 owner 记录；id 不在登记表里且该章没有提供完整记录；同一作品同一章两条 note；视频相同 `youtube_id`+`start` 不同 id；同一术语 `zh` 两个 id。
18. `data/`、`content/` 中出现"待核""待补""待确认""TODO"（范围见 1.4，`_todo.md` 除外）。
19. 图片 URL 形态：全部 HTTPS；Commons 必须是 `upload.wikimedia.org`、宽度在标准集合内、不含 `Special:FilePath` 与 `utm_`；三档属于同一文件、同一 `region`、同一 `seek`（按 11.3 的身份键比较）；各图源档位符合 2.2.1 的表；不出现 AIC（`artic.edu`）与 LoC（`loc.gov`）图片直链。
20. `aspect` 在 `[0.3, 6]`；`display_w ≥ 500`；取景框与 `view.crop`：所用档位像素宽 × `size`（或 crop 宽）≥ 600；`frame.size ≥ 0.15`；`images.metmuseum.org` 的图不得用于 `frame.size < 0.5` 或 crop 宽 `< 0.5`（须换 Commons 镜像）。
21. 标注几何：`region.box` 的 `x+w ≤ 1`、`y+h ≤ 1`；`swatch.hex` 合法（`^#[0-9A-Fa-f]{6}$`）；`label` ≤ 40 字；`{{work show=}}` 列出的标注 id 存在。
22. `compare`：`work` / `svg` 恰一个非空；`svg` 非空时 `view` 为 `null`；两个选项不得同为"同一作品且 `view` 都为 `null`"。`identify.options[]`：`label`、`work`、`svg` 至少一个非空。
23. **陌生作品分析（`ana-2-X`）的作品全站只出现这一次**（任何章的 appearances 里只有这一条 `analysis`）。
24. CC BY / BY-SA：`license.version`、`license.url`、`license.attribution` 都非空；台北故宫（`iiifod.npm.gov.tw`）的 `attribution` 含 `CC BY 4.0 @ www.npm.gov.tw`。
25. frontmatter `cover` 指向的作品 `embed: "image"`；frontmatter 符合 8.2（`updated` 为字符串、无 `words` 字段）。
26. 自绘 SVG 符合 8.5（文件名合法、有 `viewBox` 与 `<title>`，无 `<script>`、`<image>`、`<foreignObject>`、外链）；数据与短代码引用的 SVG 文件都存在。
27. 视频：`start` 为整数；`duration > 1200` 秒的必须有 `end`，且 `end − start ≤ 900`。
28. 正文：出现 `![](...)` 或 `<img`；块级短代码不独占一行；引号参数值含 `"` `|` `{` `}`；`{{work ID}}` 所在章没有该作品的 note 且未写 `note=`。
29. **产物扫描**（对 `dist/`）：所有 `<img>` 的远程 `src` 必须出现在 works 的 `image.*` 中；不得有第三方脚本、字体、统计请求；每页有 `noindex`；`link_only` 作品的页面里没有它的 `<img>`；页面不设置全局 `no-referrer`。
30. 子路径校验（产物中以 `/` 开头的站内 `href`/`src` 必须以 `BASE_URL` 开头）**必须在带 `SITE_BASE` 的那次构建上跑**（base 为 `/` 时该项恒真，没有意义）。CI 用带 base 的构建跑全部校验。

**v1.1 新增 · 警告**

31. 对比与辨认练习的 `question`（及选项 `label`）里出现该题作品的作者名或作品名。
32. 第二部分每章"概念"段书法入口块（`> ✎`）少于 2 个；整章没有任何 `chinese_art` 作品。
33. `link_only` 作品的 `source_url` 是维基百科。
34. 术语在全站一次都没被 `{{term}}` 引用。
35. 第三、四部分辨认练习的 `explanation` 不足 40 字。
36. `{{ch}}` 指向 `status: "draft"` 的章（验收时须为 0）。

**链接检查**（单独脚本 `npm run linkcheck`，M16）：

- **"图片可达"的定义：在真实浏览器里作为 `<img>` 加载成功（`naturalWidth > 0`）**，由站内体检页 `/about/check/` 判定（`04-templates.md`）；脚本不判定图片可达性的最终结论。
- 脚本遍历所有 `image.*`、`source_url`、`date.source_url`、`institution.url`、`license.url`、视频 `url` / `bilibili.url`、第五部分正文链接：
  - 每个域名并发 1；Commons 每 7 秒不超过 1 次（通用 UA，未附联系方式）；遇 429 按 `Retry-After` 退避；连接被重置时该域名暂停 5 分钟。
  - 结果写入 `.linkcheck-cache.json`（不提交），7 天内成功过的不重查，可断点续跑。
  - 优先走接口批量确认：Commons `imageinfo`（一次 50 个文件，同时核许可字段）、Met `objects/<id>`、IIIF `info.json`、YouTube oEmbed。
  - User-Agent：`VisualTasteSite/0.1 (educational static site; link checker)`，不含个人信息；是否附项目仓库地址由用户决定，未获同意前不附。
- 每条链接的结果只有四种，**不许合并**：`ok`（2xx；图片还须 `Content-Type: image/*`）· `dead`（404、410、域名不存在、Commons 400）· `blocked`（403 校验页、429、连接重置、超时——不算通过，也不算失败）· `browser_ok`（脚本 `blocked`，但在真实浏览器里打开或加载成功）。
- 验收口径见 `05-deploy.md` 第 6、7 节。

---

## 10. 变更记录

新增可选字段或枚举值的流程：在下表登记（日期、内容、依据）→ 同步 `docs/PRODUCTION-GUIDE.md` → 在 `DECISIONS.md` 追加一条。结构（字段名、类型、必填性、枚举含义）不再改。

| 日期 | 变更 |
| --- | --- |
| 2026-11-25 | v1 定稿 |
| 2026-11-25 | **v1.1 定稿**，依据架构评审 M1–M18：<br>· 作品记录单位 = 一件作品的一张图；新增 `group`、`part_label`；作品 id 命名规则与登记表 `_registry.json`（M1）<br>· 新增第 11 节分片布局与合并规则；`appearances`、`videos.chapters`、`glossary.chapters` 改为合并时派生；`elements` 合并后上限 8；删除第 9 节第 12 条（M2）<br>· `image.display` 改必填非空；新增 `display_w`、`large_w`、`region`、`seek`、`photo_credit`；各图源三档定死（M3）<br>· `date` 新增 `precision`、`source_url`；朝代起止年表 1.8；"待核"等字样入库即失败（M4）<br>· `compare.options[]`、`identify.options[]` 新增 `svg`；`compare.options[].work` 改 `string\|null`；新增 8.5 自绘 SVG 要求（M5）<br>· `edit.params[].param` 新增 `"contrast"`，`view.filter` 同步允许 `contrast`；串联顺序 brightness → contrast → saturation → temperature（M6）<br>· 色温改为 `mix-blend-mode: multiply` 色层 + 亮度补偿，删除 `url(#vt-temp)` SVG 滤镜（M7）<br>· 短代码改为 `parseChapter` 分段渲染；`{{work}}` 新增 `show=`、`text=`；书法入口 `> ✎`；参数值限制；frontmatter 字符串加引号、删除 `words`；禁用 Markdown 图片（M9）<br>· `frame.size` 下限 0.15 与分辨率规则（M12）<br>· localStorage 新增 `meta`、`favorites.*.deleted`（软删除）；用户文本只用文本节点渲染（M14）<br>· 第 9 节新增失败项 17–30、警告项 31–36（M15）<br>· 链接检查四种结果与限流规则（M16）<br>· `analysis` 作品全站唯一（M17）<br>· `videos.kind: "museum"` 含义改为"博物馆或机构官方讲解"；影片帧只取正片画面；长视频必须定起止（M18） |

---

## 11. 生产期分片的布局与合并规则（M1、M2）

### 11.1 目录布局

```
data/_parts/_registry.json          作品 id 登记（唯一真源，11.2）
data/_parts/_terms.json             术语 id 登记：[{ id, zh, owner }]
data/_parts/<章号>/works.json       { version, items }：本章为 owner 的作品，完整记录，含本章 note
data/_parts/<章号>/works.patch.json { version, items: [{ id, notes: [本章这一条] }] }：别章为 owner 的作品
data/_parts/<章号>/exercises.json   本章练习
data/_parts/<章号>/tasks.json       本章任务
data/_parts/<章号>/videos.json      本章视频
data/_parts/<章号>/glossary.json    本章为 owner 的术语
data/_parts/<章号>/_todo.md         本章待核事项（不进数据，11.5）
```

- `<章号>` 用点号原样，如 `data/_parts/2.1/`。
- 本章没有某类条目时，该文件写 `{ "version": 1, "items": [] }`（`_todo.md` 可省略）。
- 分片里的记录与正式文件字段完全相同，只是**省略派生字段**（`works.appearances`、`videos.chapters`、`glossary.chapters`）。
- 合并脚本 `npm run data:merge`（`scripts/merge-data.mjs`；`npm run build` 与 `npm run check` 先跑它）生成 `data/*.json` 五个文件，按 id 排序输出，结果提交进仓库。**分片是真源，`data/*.json` 不手改**，直到阶段 4 结束。合并时删掉全部 `EXAMPLE-` 条目。

### 11.2 登记表格式与使用规则

**`data/_parts/_registry.json`**（全量生产前由一个子代理读完全部章节清单后产出；之后只由总控更新）：

```json
{ "version": 1, "works": [
  { "id": "guoxi-early-spring-1072", "group": null, "owner": "2.2",
    "used_by": ["2.4", "2.6"], "title_zh": "早春图", "replaces": ["guo-xi-early-spring-960"] }
] }
```

| 字段 | 说明 |
| --- | --- |
| `id` | 按 1.2.1 规范化后的作品 id |
| `group` | 同 works.group |
| `owner` | 写完整记录的章：取使用它的章里**章号最小**的一章（按 1.1 < 1.2 < … < 2.1 < … < 5.5 的数值顺序） |
| `used_by` | 其他使用它的章（不含 owner），按章号排序 |
| `title_zh` | 中文名，供人查对 |
| `replaces` | 章节清单里要废弃的旧 id；生产时一律改用 `id`；没有写 `[]` |

使用规则：

1. 生产子代理只能用登记表里的 id（不得使用 `replaces` 里的旧 id）。
2. 本章是 owner 的作品：在本章 `works.json` 写完整记录（含本章 note，若本章需要精讲或标注）。
3. 本章在 `used_by` 里的作品：只在本章 `works.patch.json` 写本章那一条 note（本章不需要 note 时什么也不写）；**不写任何核心字段**。
4. 需要换图或加作品：在本章 `works.json` 用新 id（按 1.2.1 命名）建完整记录，并在本章 `_todo.md` 写一行说明，等总控更新登记表；合并脚本查重。
5. 选定陌生作品分析的作品后，在登记表里查一遍它没有别的 `used_by` / owner 记录。

**`data/_parts/_terms.json`**：术语 id 登记，数组 `[{ "id": "chiaroscuro", "zh": "明暗对照法", "owner": "2.2" }]`。每个术语只由 owner 章写进本章 `glossary.json`；其余章只用 `{{term id}}`。新术语写进本章 `_todo.md`，由总控登记。

### 11.3 合并规则

| 字段 | 合并规则 |
| --- | --- |
| 作品核心字段（`title`、`creators`、`date`、`image`、`license`、`alt`、`summary`、`today_question` 等） | 只取 owner 章 `works.json` 的记录。非 owner 章不写这些字段 |
| `notes` | 各章各写一条（owner 写在完整记录里，其余写在 patch 里），按 `chapter` 拼接、按章号排序。同一作品同一章出现两条 → 失败 |
| `appearances` | **合并时派生，作者不写**。规则：正文块级短代码所在的 `##` 段决定 section（`先看再讲`→`look_first`，`概念`/`图例`→`figure`，`示范`→`demo`，`跨领域精讲`→`lecture`，`代表作品`→`representative`，第五部分→`out`，其余段→`figure`）；练习引用按类型记 `compare` / `edit` / `analysis` / `identify`；任务示例记 `task`。同一 `{chapter, section}` 去重 |
| `elements` | owner 写 1–4 个；合并时并入"该作品以 `lecture` 出现的第二部分各章对应的要素"（1.6）。合并后上限 8 |
| `videos.chapters` | 派生自 `{{video}}` 的使用，作者不写 |
| 视频去重 | 键为 `youtube_id` + `start`。相同键、不同 id → 失败 |
| 术语 | 每个术语只由 `_terms.json` 指定的 owner 章写；`chapters[0]` = owner，其余由 `{{term}}` 使用情况派生。同一 `zh` 对应两个 id → 失败 |

**冲突一律失败，不自动择一**：

- 同一 id 出现两条完整记录（works、exercises、tasks、videos、glossary 都适用）；
- 不同 id 指向同一张图。图的身份键由脚本从 `image.display` 算出：Commons 文件名（含 `seek` 秒数）、Met 文件名、IIIF 标识符 + `region`、CMA 登录号、Smithsonian media id、Unsplash photo id；
- patch 指向的 id 没有 owner 记录；
- id 不在登记表里，且该章没有提供完整记录。

### 11.4 新作品与换图

- 新 id 按 1.2.1 命名，完整记录写在本章 `works.json`，本章 `_todo.md` 写一行"新增 <id>（<中文名>），原因……"。
- 合并脚本对新 id 按图身份键查重；与已有记录同图 → 失败，改用已有 id。
- 总控更新登记表后，新 id 以本章为 owner 登记。

### 11.5 `_todo.md`

每章分片目录一份，纯 Markdown 列表，**不进数据、不进 `content/`**。写：核不到的作品（许可、作者、年代、URL 当天不通）、新增作品与新术语、表外朝代、需要总控决定的事。格式：

```markdown
- [作品] nizan-rongxi-1372：台北故宫 IIIF 当天连接被重置，未写 verified，未入库。
- [新增] anon-pantheon-oculus-125（万神殿穹顶圆孔）：登记表缺，已在本章 works.json 建完整记录。
- [术语] fei-bai（飞白）：_terms.json 未登记。
```
