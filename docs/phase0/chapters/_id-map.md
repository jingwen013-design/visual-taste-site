# 作品 id 对照表（旧 id → 登记表 id）

- 版本：2026-11-25，第二部分各节与 `data/_parts/_registry.json` v1 同步（已被对账取代，见 2.1 前的注）；第一、三、四、五部分各节（文末）与 v2 同步。登记表是唯一真源；本表只帮各章生产子代理替换清单里的旧 id。
- 各章清单正文里的旧 id **没有批量改**（只有 2.7 第 6 节按 M17 换了陌生作品）。生产时按本表替换，`replaces` 里的旧 id 一律不得再用。
- owner 规则：在精讲过该作品的章里取使用分量最重的一章（精讲 3、先看再讲 2、概念图例 1、每个对比/改一处/任务示例各 1），无章精讲时取全部使用章里最重的，并列取章号小者。**这与 schema 11.2 / 生产指南 3.3 写的"章号最小的一章"不同，是总控本次指定的规则**；以登记表的 `owner` 字段为准。
- owner 写完整记录（`works.json`），其他章只在 `works.patch.json` 写本章一条 note（只在练习、图例里用、不需要 note 时什么也不写）。
- 合并或换图的作品：图以登记表 `source_hint` 为准；owner 核验后若必须换图，按指南 4.5 写 `_todo.md` 报总控，并通知用它的章。

> **2026-11-25 第二部分对账后注**：下面 2.1–2.8 各节是生产前（登记表 v1）的分配，已被对账结果取代——第二部分以各章 `works.json` 的实际记录为准，登记表 v2 的 `status: recorded` 条目即现状；v1 里没有入库的作品已移入登记表 `retired`（或改由第一、三、四部分持有）。对账时改过的 id：
>
> | 旧 id | 新 id | 原因 |
> | --- | --- | --- |
> | `anon-taj-mahal-1632` | `anon-taj-mahal-1631` | date 为 1631–1648（UNESCO），年代段取 date.start |
> | `anon-taj-mahal-river-1632` | `anon-taj-mahal-river-1631` | 同上（同 group） |
> | `anon-pantheon-lightspot-125` | `anon-pantheon-lightspot-118` | date.start 118；自绘图同步改名 `w-anon-pantheon-lightspot-118` |
> | `anon-pantheon-oculus-125` | `anon-pantheon-oculus-118` | date.start 118 |
> | `anon-cordoba-mezquita-785` | `anon-cordoba-mezquita-786` | 主教座堂官方页始建 786 |
> | `zhaomengfu-autumn-colors-yuan` | `zhaomengfu-autumn-colors-1295` | 画上元贞元年纪年，precision year（恢复 v1 曾作废的写法） |
> | `huanggongwang-fuchun-yuan` | `huanggongwang-fuchun-1350` | 自题至正十年（1350），有纪年用纪年 |
> | `rembrandt-cottage-among-trees-1650` | `rembrandt-cottage-among-trees-1645` | Met 给约 1645–1655，precision circa，年代段取 date.start（2.5 陌生作品分析专用） |
> | `zumthor-vals-wall-1996` | `zumthor-vals-wall-1990` | date 按 decade 录为 1990 年代，年代段取 date.start；确切年份待补（见 TODO-data） |
> | `muellerbrockmann-tonhalle-1950` | `muellerbrockmann-musica-viva-1959` | 占位条定到单张（2.7） |
>
> 第二部分的跨章修复清单见 `DECISIONS.md` D-52 起与 `docs/TODO-data.md`。

## 2.1

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `cartier-bresson-saint-lazare-1932` | `cartierbresson-saint-lazare-1932` | 圣拉扎尔火车站后；来源页改为 ICP，不再用 MoMA |
| `fankuan-travelers-1000` | `fankuan-travelers-song` | 谿山行旅图 |
| `huangtingjian-songfengge-1102` | `huangtingjian-songfengge-song` | 松风阁诗；图改为 SDAAA pct:50,0,50,100（前半），不再用全卷 |
| `lahauri-taj-mahal-1632` | `anon-taj-mahal-1632` | 泰姬陵 |
| `mayuan-autumn-fishing-1200` | `mayuan-autumn-fishing-song` | 秋浦归渔图 |
| `hokusai-great-wave-1830`（id 不变） | `hokusai-great-wave-1830` | 神奈川冲浪里；图改为 Met 45434（JP1847），不再用 39799（JP2569） |

### 我是 owner 的作品（15 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-taj-mahal-1632` | 泰姬陵（佚名（建筑）） | 精讲、概念图例、任务示例 | — | 图源：Commons Taj_Mahal,_Agra,_India_edit3.jpg；建筑师归属未核，按规则用 anon；建造年代与 date.source_url 从 UNESCO 等权威页取。年代段为区分用。 |
| `bradley-chapbook-blue-lady-1894` | The Chap-Book 海报（蓝衣女子）（威尔·布拉德利） | 精讲、概念图例、对比 | — | 图源：建议 Commons William_Henry_Bradley_-_The_Blue_Lady,_poster_for_The_Chap-Book_-_Google_Art_Project.jpg（4.3 已核）；2.1 原用 ids.si.edu，项目 UA 被 403；M17：已从 2.7 陌生作品分析撤下。4.3 也用，第四部分登记时追加 used_by，owner 不变。 |
| `bruegel-hunters-snow-1565` | 雪中猎人（老彼得·勃鲁盖尔） | 精讲、概念图例、对比、改一处 | — | 图源：Commons Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_(Winter)_-_Google_Art_Project.jpg |
| `caillebotte-paris-street-1877` | 巴黎街道：雨天（卡耶博特） | 对比 | — | 图源：Commons Gustave_Caillebotte_-_Paris_Street;_Rainy_Day_-_Google_Art_Project.jpg |
| `degas-dance-class-1874` | 舞蹈课（德加） | 先看再讲、精讲、概念图例、对比、改一处、任务示例 | 2.5 | 图源：Met 438817（1987.47.1）；edit-2-1-01 取景框 0.6 × Met 600px = 360 < 600，须用 Commons Met OA 镜像或改设置。 |
| `fankuan-travelers-song` | 谿山行旅图（范宽） | 先看再讲、精讲、概念图例、对比 | 2.4 | 图源：台北故宫 IIIF K2A%2FK2A000826N000000000PAA（Detail/1195）；NPM 只标“宋”，按 dynasty 录入；先查色卡装裱，用 pct: 统一裁切。2.1、2.4 原写的 ,1200 / 1600 档一律改按指南第 5 节。 |
| `hiroshige-sudden-shower-1857` | 大桥安宅骤雨（歌川广重） | 精讲、概念图例、对比、任务示例 | 2.5 | 图源：Met 55433（JP2522） |
| `lange-migrant-mother-1936` | 移民母亲（多萝西娅·兰格） | 精讲、概念图例、对比、改一处 | — | 图源：Commons Lange-MigrantMother02.jpg |
| `mayuan-autumn-fishing-song` | 秋浦归渔图（马远） | 精讲、概念图例、任务示例 | — | 图源：台北故宫 IIIF K2A%2FK2A000110N000000000PAA（Detail/13960）；右缘带色卡，pct: 裁切。 |
| `nizan-mount-yu-1372` | 虞山林壑图（倪瓒） | 陌生作品分析 | — | 图源：Met 45636（1973.120.8）；陌生作品分析专用，全站不得在别处出现。 |
| `ozu-tokyo-story-1953` | 东京物语（小津安二郎） | 精讲 | — | link_only；图源：BFI 片页 |
| `raphael-school-athens-1509` | 雅典学院（拉斐尔） | 精讲、概念图例、对比 | — | 图源：Commons "The_School_of_Athens"_by_Raffaello_Sanzio_da_Urbino.jpg；年代段取区间起点；date 以来源为准。 |
| `stieglitz-steerage-1907` | 统舱（斯蒂格利茨） | 先看再讲、精讲 | — | 图源：CMA 2019.22 |
| `vermeer-little-street-1658` | 小街（维米尔） | 对比 | — | 图源：Rijksmuseum SK-A-2860 |
| `welles-citizen-kane-1941` | 公民凯恩（奥逊·威尔斯） | 精讲 | 2.4 | link_only；图源：BFI 片页；一条记录只有一个 diagram_svg（w-welles-citizen-kane-1941，由 owner 画）；2.4 的纵深示意改为本章概念图 c24-…，经 {{svg}} 放在正文。 |

### 我只写 patch 的作品（5 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `cartierbresson-saint-lazare-1932` | 圣拉扎尔火车站后 | 2.8 | 概念图例 | 只在图例/练习/任务里引用；需要标注时才写 note |
| `hokusai-great-wave-1830` | 神奈川冲浪里 | 2.5 | 先看再讲、精讲、对比 | 写本章一条 note |
| `huangtingjian-songfengge-song` | 松风阁诗 | 2.5 | 精讲、概念图例、对比 | 写本章一条 note |
| `lissitzky-red-wedge-1919` | 以红楔子打白军 | 2.4 | 精讲、概念图例、对比 | 写本章一条 note |
| `wangduo-qingliang-1641` | 清凉山诗 | 2.2 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |

## 2.2

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-pantheon-125` | `anon-pantheon-oculus-125` | 万神殿 |
| `anon-pantheon-light-125` | `anon-pantheon-lightspot-125` | 万神殿 |
| `whistler-nocturne-battersea-1870`（id 不变） | `whistler-nocturne-battersea-1870` | 夜曲：蓝与银——巴特西河段；图改为 2.3 的 Commons Google Art Project 文件，不再用 Smithsonian ids |

### 我是 owner 的作品（18 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `ando-church-of-light-1989` | 光之教会（安藤忠雄） | 精讲、概念图例、对比 | — | 图源：Commons Church_of_Light.JPG |
| `anon-pantheon-lightspot-125` | 万神殿（佚名（建筑）） | 先看再讲、精讲、概念图例、对比、任务示例 | — | group `anon-pantheon`；part_label：室内：天眼投下的光斑；图源：Commons Light_from_the_Pantheon_oculus,_Rome_(1).jpg（Lowagie） |
| `cameron-julia-jackson-1867` | 茱莉亚·杰克逊（茱莉亚·玛格丽特·卡梅隆） | 精讲 | — | 图源：Met 267426 |
| `caravaggio-calling-matthew-1599` | 圣马太蒙召（卡拉瓦乔） | 精讲、概念图例、对比 | — | 图源：Commons Caravaggio,_Michelangelo_Merisi_da_-_The_Calling_of_Saint_Matthew_-_1599-1600_(hi_res).jpg |
| `coppola-godfather-1972` | 教父（科波拉） | 精讲、概念图例 | — | link_only；图源：AFI 目录页 |
| `guoxi-early-spring-1072` | 早春图（郭熙） | 先看再讲、精讲、概念图例、对比 | 2.4、2.6 | 图源：台北故宫 IIIF K2A%2FK2A000053N000000000PAA（Detail/47）；画上纪年 1072（NPM manifest Time 字段），按年份录入。 |
| `kubrick-barry-lyndon-1975` | 巴里·林登（库布里克） | 精讲、概念图例 | — | link_only；图源：AFI 目录页 |
| `latour-penitent-magdalen-1640` | 忏悔的抹大拉（乔治·德·拉图尔） | 先看再讲、精讲、概念图例、对比、改一处 | — | 图源：Met 436839 |
| `legray-great-wave-sete-1857` | 大浪，塞特（古斯塔夫·勒格雷） | 先看再讲、精讲、概念图例、对比、任务示例 | — | 图源：Met 261941（1976.646）；4.1 原用 le-gray-great-wave-1857，第四部分登记时追加 used_by，owner 不变。 |
| `rembrandt-aristotle-homer-1653` | 亚里士多德与荷马胸像（伦勃朗） | 精讲、概念图例、对比、改一处 | — | 图源：Met 437394 |
| `rembrandt-night-watch-1642` | 夜巡（伦勃朗） | 对比 | — | 图源：Rijksmuseum SK-C-5 |
| `rothstein-dust-storm-1936` | 沙尘暴中的农夫与儿子（阿瑟·罗斯坦） | 精讲、概念图例、任务示例 | 2.4 | 图源：Commons Farmer_walking_in_dust_storm_Cimarron_County_Oklahoma2.jpg |
| `schalcken-fire-and-light-1690` | 火与光（（传）沙尔肯） | 陌生作品分析 | — | 图源：Rijksmuseum SK-A-370；陌生作品分析专用。 |
| `vermeer-water-pitcher-1662` | 持水罐的少妇（维米尔） | 精讲、概念图例、对比、改一处、任务示例 | 2.3 | 图源：Met 437881 |
| `wangduo-qingliang-1641` | 清凉山诗（王铎） | 精讲、概念图例 | 2.1 | 图源：Met 49029 |
| `wiene-caligari-cesare-1920` | 卡里加里博士的小屋（罗伯特·维内） | 精讲、概念图例、对比、任务示例 | — | group `wiene-caligari`；part_label：剧照：切萨雷与简；图源：Commons Cabinet_caligari_1920.jpg；画面未目测；若看不到画出的光影，改用 wiene-caligari-night-1920（以 patch 写 2.2 note），并写 _todo。 |
| `worth-evening-dress-1894` | 晚礼服（1894）（沃斯时装屋） | 精讲、对比 | — | 图源：Met 155771（2009.300.1095a, b）；2.2 清单的图片文件名 26.374.jpg 与馆藏号不符，owner 以 Met API primaryImage 为准。 |
| `wright-air-pump-1768` | 空气泵里的鸟实验（约瑟夫·赖特） | 精讲、概念图例、对比 | — | 图源：Commons An_Experiment_on_a_Bird_in_an_Air_Pump_by_Joseph_Wright_of_Derby,_1768.jpg |

### 我只写 patch 的作品（1 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `whistler-nocturne-battersea-1870` | 夜曲：蓝与银——巴特西河段 | 2.3 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |

## 2.3

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `liangkai-splashed-ink-immortal-1200` | `liangkai-splashed-ink-song` | 泼墨仙人 |
| `prokudin-gorsky-alim-khan-1911` | `prokudingorsky-alim-khan-1911` | 布哈拉埃米尔阿利姆汗像 |
| `toulouse-lautrec-divan-japonais-1892` | `toulouselautrec-divan-japonais-1892` | 日本咖啡馆 |
| `wangxizhi-kuaixue-shiqing` | `wangxizhi-kuaixue-jin` | 快雪时晴帖 |
| `yanzhenqing-nephew-draft-758` | `yanzhenqing-jizhi-tang` | 祭姪文稿；图改为 PBY 分段照片（去色卡），不再用 SDAAA pct:63,0,18,100 |
| `hokusai-great-wave-1830`（id 不变） | `hokusai-great-wave-1830` | 神奈川冲浪里；图改为 Met 45434（JP1847），不再用 39799（JP2569） |

### 我是 owner 的作品（19 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-festival-robe-qing-1750` | 吉服袍（佚名） | 精讲、概念图例 | — | 图源：Met 69066（1750–1799） |
| `anon-meridian-gate-1420` | 紫禁城午门（佚名（建筑）） | 精讲、概念图例、任务示例 | — | 图源：Commons Meridian_Gate_(Forbidden_City)_2015_August.jpg；建筑年代与 date.source_url 从权威页取；年代段为区分用。 |
| `anon-minghuang-shu-tang` | 明皇幸蜀图（佚名（唐人）） | 先看再讲、精讲、对比 | — | 图源：台北故宫 IIIF C2A%2FC2A000003N000000000PAA，region pct:14,39,72,28（Detail/28） |
| `anon-sainte-chapelle-1248` | 圣礼拜堂（佚名（建筑）） | 精讲 | — | part_label：上层礼拜堂彩窗；图源：Commons Sainte-Chapelle,_Paris,_upper_chapel_windows.jpg；室内照片：license.note 写核验日未见删除模板，_todo 登记备选。 |
| `eggleston-red-ceiling-1973` | 红色天花板（威廉·埃格尔斯顿） | 精讲 | — | link_only；图源：MFA Boston 藏品页（待浏览器复核） |
| `hammershoi-moonlight-strandgade-1900` | 月光，斯特兰德街 30 号（哈默修伊） | 陌生作品分析 | — | 图源：Met 441933；陌生作品分析专用。 |
| `lee-pie-town-singing-1940` | 学童唱歌，派镇（拉塞尔·李） | 精讲 | — | 图源：Commons School_children_singing._Pie_Town,_New_Mexico,_October_1940.jpg |
| `liangkai-splashed-ink-song` | 泼墨仙人（梁楷） | 精讲、概念图例、对比、任务示例 | — | 图源：台北故宫 IIIF K2A%2FK2A001292N000000002PAB，region pct:22,21,51.5,71（Detail/14658） |
| `monet-impression-sunrise-1872` | 印象·日出（莫奈） | 精讲、概念图例、对比、改一处 | — | 图源：Commons Monet_-_Impression,_Sunrise.jpg |
| `monet-stack-of-wheat-snow-1890` | 麦垛（雪景）（莫奈） | 对比 | — | 图源：Commons Claude_Monet_-_Stack_of_Wheat_-_1983.29_-_Art_Institute_of_Chicago.jpg |
| `monet-stacks-end-of-summer-1890` | 麦垛（夏末）（莫奈） | 对比 | — | 图源：Commons Claude_Monet_-_Stacks_of_Wheat_(End_of_Summer)_-_1985.1103_-_Art_Institute_of_Chicago.jpg |
| `monet-stacks-snow-sunset-1890` | 麦垛（日落，雪景）（莫奈） | 精讲、概念图例、改一处 | — | 图源：Commons Claude_Monet_-_Stacks_of_Wheat_(Sunset,_Snow_Effect)_-_1922.431_-_Art_Institute_of_Chicago.jpg |
| `prokudingorsky-alim-khan-1911` | 布哈拉埃米尔阿利姆汗像（普罗库丁-戈尔斯基） | 精讲、概念图例、对比 | — | 图源：Commons Prokudin-Gorskii-19.jpg |
| `toulouselautrec-divan-japonais-1892` | 日本咖啡馆（图卢兹-罗特列克） | 先看再讲、精讲、概念图例、对比 | — | 图源：Met 334197 |
| `vangogh-irises-1890` | 鸢尾花（梵高） | 精讲、概念图例、任务示例 | — | 图源：Met 436528 |
| `wangxizhi-kuaixue-jin` | 快雪时晴帖（王羲之（传）） | 精讲、对比 | 2.7 | 图源：台北故宫 IIIF K2B%2FK2B000141N000000000PAF，region pct:7,2,86,88（Detail/19）；2.3 与 2.7 用的是同一画布，合并为一张（2.3 的去色卡区域）；2.7 的题跋层级讲解用同一张图标注。 |
| `whistler-nocturne-battersea-1870` | 夜曲：蓝与银——巴特西河段（惠斯勒） | 先看再讲、精讲、概念图例、对比、任务示例 | 2.2 | 图源：Commons James_McNeill_Whistler_-_Nocturne-_Blue_and_Silver—Battersea_Reach_-_Google_Art_Project.jpg；2.2 原用 Smithsonian ids（项目 UA 403），统一用 2.3 的 Commons 文件。 |
| `wiene-caligari-night-1920` | 卡里加里博士的小屋（罗伯特·维内） | 先看再讲、精讲、概念图例 | — | group `wiene-caligari`；part_label：影片 24:00 处一帧（seek 1440）；图源：Commons The_Cabinet_of_Dr._Caligari_(1920).webm seek 1440 |
| `wong-in-the-mood-for-love-2000` | 花样年华（王家卫） | 精讲、概念图例 | — | link_only；图源：Janus Films 片页 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `hokusai-great-wave-1830` | 神奈川冲浪里 | 2.5 | 精讲、概念图例、改一处 | 写本章一条 note |
| `vermeer-water-pitcher-1662` | 持水罐的少妇 | 2.2 | 精讲、对比 | 写本章一条 note |
| `yanzhenqing-jizhi-tang` | 祭姪文稿 | 2.7 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |

## 2.4

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-pantheon-125` | `anon-pantheon-oculus-125` | 万神殿 |
| `fankuan-travelers-1000` | `fankuan-travelers-song` | 谿山行旅图 |
| `huizong-poem-1100` | `huizong-shitie-song` | 诗帖 |
| `qing-court-qingming-1736` | `qingcourt-qingming-hongqiao-1736` | 清院本清明上河图；区域由 owner 统一为一个 |
| `yanzhenqing-nephew-draft-758` | `yanzhenqing-jizhi-tang` | 祭姪文稿；图改为 PBY 分段照片（去色卡），不再用 SDAAA pct:63,0,18,100 |
| `zhaomengfu-autumn-colors-1295` | `zhaomengfu-autumn-colors-yuan` | 鹊华秋色 |
| `welles-citizen-kane-1941`（id 不变） | `welles-citizen-kane-1941` | 公民凯恩；diagram_svg 只能一个，归 owner；本章示意图改作概念图经 {{svg}} 引用 |

### 我是 owner 的作品（14 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-dragon-robe-1700` | 龙袍（佚名） | 精讲、概念图例、对比、任务示例 | — | 图源：Met 70589（1700–1722） |
| `anon-pantheon-oculus-125` | 万神殿（佚名（建筑）） | 精讲、概念图例、对比 | — | group `anon-pantheon`；part_label：室内：穹顶与天眼；图源：Commons Interior_oculus_of_the_Rome_Pantheon.jpg（Le Berre）；与 2.2 的光斑照片是同一建筑的两张不同照片，各一条记录，同 group。 |
| `bruegel-harvesters-1565` | 收割者（老彼得·勃鲁盖尔） | 精讲、概念图例、对比、改一处 | — | 图源：Met 435809 |
| `cezanne-sainte-victoire-1902` | 圣维克多山（塞尚） | 精讲、概念图例、对比、任务示例 | — | 图源：Met 435878 |
| `gaudi-casa-batllo-1904` | 巴特罗之家（高迪） | 精讲、概念图例、对比 | — | part_label：立面；图源：Commons Facade_of_Casa_Batlló.jpg |
| `hiroshige-kinryuzan-1856` | 浅草金龙山（歌川广重） | 先看再讲、精讲、概念图例、对比、改一处、任务示例 | — | 图源：Met 56689（JP2519）；edit-2-4-03 取景框 0.6 × Met 600px 不达标，须用 Commons Met OA 镜像或改设置。 |
| `hobbema-middelharnis-1689` | 米德尔哈尼斯的林荫道（霍贝玛） | 先看再讲、精讲、概念图例、对比、改一处、任务示例 | — | 图源：Commons Meindert_Hobbema_001.jpg |
| `huizong-shitie-song` | 诗帖（宋徽宗（赵佶）） | 精讲、概念图例、对比、任务示例 | — | part_label：局部；图源：台北故宫 IIIF C2B%2FC2B000001N000000000PAG，region pct:0,0,100,84（Detail/13889） |
| `lissitzky-red-wedge-1919` | 以红楔子打白军（利西茨基） | 先看再讲、精讲、概念图例、任务示例 | 2.1、2.7 | 图源：Commons Klinom_Krasnym_Bej_Belych.JPG；2.7 原用另一文件 Beat_the_Whites_with_the_Red_Wedge.jpg（同 id 不同图），统一为 Klinom 文件；2.7 不另建记录。 |
| `qingcourt-qingming-hongqiao-1736` | 清院本清明上河图（陈枚等（清院本）） | 精讲、概念图例、对比 | 2.8 | part_label：局部：虹桥段；图源：台北故宫 IIIF K2A%2FK2A001110N000000000SDAAA（Detail/3782）；2.4 用 pct:25,0,15,100，2.8 用 2300,0,1700,601，两区域重叠又不同。统一为一个区域（owner 定，用 pct: 写法，宽度不超过区域实际像素），2.8 按这张图写 note。NPM manifest Time 字段为乾隆元年（1736）。 |
| `saenredam-assendelft-1649` | 阿森德尔夫特圣奥杜尔夫斯教堂内景（萨恩勒丹） | 陌生作品分析 | — | 图源：Rijksmuseum SK-C-217；陌生作品分析专用；2.4 概念 3 草稿里提到它，正文概念段不得出现。 |
| `wiene-caligari-asylum-1920` | 卡里加里博士的小屋（罗伯特·维内） | 精讲、概念图例 | — | group `wiene-caligari`；part_label：影片 56:00 处一帧（seek 3360）；图源：Commons The_Cabinet_of_Dr._Caligari_(1920).webm seek 3360 |
| `worth-evening-dress-1882` | 晚礼服（约 1882）（沃斯时装屋） | 精讲、概念图例、对比 | — | 图源：Met 159187 |
| `zhaomengfu-autumn-colors-yuan` | 鹊华秋色（赵孟頫） | 精讲、概念图例、对比 | — | part_label：局部：画心；图源：台北故宫 IIIF K2A%2FK2A001011N000000000SDAAA，region pct:59.5,0,17,100（Detail/909） |

### 我只写 patch 的作品（5 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `fankuan-travelers-song` | 谿山行旅图 | 2.1 | 先看再讲、精讲、概念图例、对比 | 写本章一条 note |
| `guoxi-early-spring-1072` | 早春图 | 2.2 | 精讲、概念图例 | 写本章一条 note |
| `rothstein-dust-storm-1936` | 沙尘暴中的农夫与儿子 | 2.2 | 精讲、概念图例 | 写本章一条 note |
| `welles-citizen-kane-1941` | 公民凯恩 | 2.1 | 精讲 | 写本章一条 note |
| `yanzhenqing-jizhi-tang` | 祭姪文稿 | 2.7 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |

## 2.5

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `cordoba-mezquita-interior-laurent-1860` | `anon-cordoba-mezquita-785` | 科尔多瓦大清真寺 |
| `delamotte-crystal-palace-upper-gallery-1854` | `delamotte-upper-gallery-1854` | 水晶宫上层回廊 |
| `fsa-lange-tractored-out-1938` | `lange-tractored-out-1938` | 被拖拉机赶走 |
| `fushimi-inari-senbon-torii` | `anon-fushimi-inari-torii` | 伏见稻荷大社千本鸟居 |
| `huaisu-zixutie-618` | `huaisu-zixu-777` | 自叙帖；图改为 PAW 后段，不再用 PAT |
| `huang-tingjian-songfengge-960` | `huangtingjian-songfengge-song` | 松风阁诗 |
| `li-gonglin-classic-filial-piety-1085` | `ligonglin-filial-piety-1085` | 孝经图 |
| `su-shi-hanshitie-960` | `sushi-hanshi-latter-beisong` | 寒食帖 |
| `van-gogh-street-saintes-maries-1888` | `vangogh-street-saintes-maries-1888` | 圣玛丽街道 |

### 我是 owner 的作品（22 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-cordoba-mezquita-785` | 科尔多瓦大清真寺（佚名（建筑）） | 精讲、概念图例、对比 | — | part_label：内景（J. Laurent 1860 年摄）；图源：Commons Córdoba._Vista_interior_de_la_Catedral_ó_Mezquita_LCCN94511958.jpg；作者段按建筑写 anon，摄影者写 photo_credit；年代段为通行始建年，date 从权威页取。 |
| `anon-fushimi-inari-torii` | 伏见稻荷大社千本鸟居（佚名（建筑）） | 先看再讲、精讲、概念图例、任务示例 | — | 图源：Commons Fushimi_Inari_Taisha_tunnel_droit.jpg；例外：暂无年代段。千本鸟居陆续奉纳更替，无单一建造年；owner 从神社官方页定 date 后报告总控，若有可用年代由总控在发布前补年代段。 |
| `anon-robe-a-la-francaise-1750` | 法式长袍（佚名） | 精讲、概念图例、对比、任务示例 | — | 图源：Met 83605 |
| `delamotte-upper-gallery-1854` | 水晶宫上层回廊（德拉莫特） | 精讲、概念图例、改一处、任务示例 | 2.6 | 图源：Met 269621；edit-2-5-01 取景框 0.45 不得用 Met URL，须 Commons 镜像或改设置。 |
| `durer-knight-death-devil-1513` | 骑士、死神与魔鬼（丢勒） | 精讲、概念图例、对比 | — | 图源：Met 336223 |
| `eisenstein-potemkin-steps-shadows-1925` | 战舰波将金号（爱森斯坦） | 先看再讲、精讲、概念图例、对比、任务示例 | — | group `eisenstein-potemkin`；part_label：影片第 3100 秒一帧：士兵影子；图源：Commons Battleship_Potemkin_(1925).webm seek 3100 |
| `eisenstein-potemkin-steps-wide-1925` | 战舰波将金号（爱森斯坦） | 对比 | — | group `eisenstein-potemkin`；part_label：影片第 2900 秒一帧：阶梯全景；图源：Commons Battleship_Potemkin_(1925).webm seek 2900 |
| `fortuny-delphos-1939` | Delphos 褶裥长裙（福尔图尼） | 精讲、概念图例 | — | link_only；图源：Met 81599 |
| `hokusai-great-wave-1830` | 神奈川冲浪里（葛饰北斋） | 先看再讲、精讲、概念图例、改一处 | 2.1、2.3、2.8 | 图源：Met 45434（JP1847）；同 id 原指向两张不同印本：2.1/2.3 用 Met 39799（JP2569），2.5/2.8 用 Met 45434（JP1847）。统一为 JP1847 一张。edit-2-5-03 取景框 0.55 在 Met 600px 图上不达标，须用 Commons 上 Met OA 的同图镜像（按 5.1 录入），找不到则改 size 或换图并写 _todo。 |
| `huaisu-zixu-777` | 自叙帖（怀素） | 精讲、概念图例、对比 | 2.8 | part_label：局部：后段；图源：台北故宫 IIIF K2B%2FK2B000062N000000000PAW（Detail/14901）；2.5 原用 PAT 画布、2.8 用 PAW（后段）；两章需求都能由后段满足，合并为 PAW 一张，裁色卡。纪年 777 取自 NPM manifest Time 字段（2.8 记录）。 |
| `huangtingjian-songfengge-song` | 松风阁诗（黄庭坚） | 先看再讲、精讲、对比 | 2.1 | part_label：局部：前半；图源：台北故宫 IIIF K2B%2FK2B000069N000000000SDAAA，region pct:50,0,50,100（Detail/43）；2.1 原用全卷 full（aspect 7.24 超过 6，不可用），统一为 2.5 的前半区域；2.1 的章法讲解改落在这一段。 |
| `ingres-madame-ingres-1814` | 安格尔夫人像（安格尔） | 精讲、概念图例、对比 | 2.6 | 图源：Met 366344；2.6 cmp-2-6-03 看纸纹：Met 600px 不够，2.6 若坚持此题需 owner 改用 Commons Met OA 镜像（与 owner 协商，写 _todo）。 |
| `lange-tractored-out-1938` | 被拖拉机赶走（多萝西娅·兰格） | 精讲、任务示例 | — | 图源：Commons Tenantless_farm_Texas_panhandle_1938.jpg |
| `ligonglin-filial-piety-1085` | 孝经图（李公麟） | 精讲、概念图例 | — | part_label：局部；图源：Met 39895 |
| `mondrian-broadway-boogie-woogie-1942` | 百老汇爵士乐（蒙德里安） | 精讲 | — | link_only；图源：MoMA 78682 |
| `muybridge-animal-locomotion-horses-1887` | 动物运动：马（迈布里奇） | 精讲、概念图例、对比、改一处 | — | 图源：Met 266439；edit-2-5-02 取景框 0.35 不得用 Met URL，须 Commons 镜像或改设置。 |
| `rembrandt-cottage-among-trees-1650` | 林间农舍（伦勃朗） | 陌生作品分析 | — | 图源：Met 337491；陌生作品分析专用。 |
| `seurat-circus-sideshow-1887` | 马戏团游行（修拉） | 精讲、概念图例、对比 | — | 图源：Met 437654 |
| `sushi-hanshi-latter-beisong` | 寒食帖（苏轼） | 精讲、概念图例、对比、任务示例 | — | group `sushi-hanshi`；part_label：局部：第二首后段；图源：台北故宫 IIIF B2B%2FB2B001001N000000000PAE，region pct:0,0,100,88（Detail/14714） |
| `toorop-delftsche-slaolie-1894` | 代尔夫特色拉油海报（托罗普） | 精讲、对比 | — | 图源：Rijksmuseum RP-P-1912-2395 |
| `vangogh-street-saintes-maries-1888` | 圣玛丽街道（梵高） | 精讲 | — | 图源：Met 336318 |
| `worth-ball-gown-1895` | 舞会礼服（沃斯时装屋） | 对比 | — | 图源：Met 155989 |

### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `degas-dance-class-1874` | 舞蹈课 | 2.1 | 概念图例、对比 | 只在图例/练习/任务里引用；需要标注时才写 note |
| `hiroshige-sudden-shower-1857` | 大桥安宅骤雨 | 2.1 | 精讲、概念图例、对比、任务示例 | 写本章一条 note |

## 2.6

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-wool-cloak-1850` | `anon-wool-cloak-1825` | 斗篷 |
| `delamotte-crystal-palace-upper-gallery-1854` | `delamotte-upper-gallery-1854` | 水晶宫上层回廊 |
| `foguang-temple-east-hall-dougong` | `anon-foguang-dougong-857` | 佛光寺东大殿 |
| `guo-xi-early-spring-960` | `guoxi-early-spring-1072` | 早春图 |
| `huang-gongwang-fuchun-1271` | `huanggongwang-fuchun-yuan` | 富春山居图（无用师卷） |
| `kahn-salk-institute` | `kahn-salk-court-1965` | 萨尔克生物研究所 |
| `kalf-still-life-silver-jug-1655` | `kalf-silver-jug-1655` | 银壶与瓷碗静物 |
| `ni-zan-rongxi-studio-1271` | `nizan-rongxi-1372` | 容膝斋图 |
| `van-gogh-wheat-field-cypresses-1889` | `vangogh-wheat-cypresses-1889` | 麦田与柏树 |
| `zumthor-therme-vals-wall` | `zumthor-vals-wall-1996` | 瓦尔斯温泉浴场 |

### 我是 owner 的作品（17 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-foguang-dougong-857` | 佛光寺东大殿（佚名（建筑）） | 精讲、概念图例、对比、任务示例 | — | part_label：转角铺作；图源：Commons Foguang_Temple_2011-07.jpg；年代段为通行建造年，date 从权威页取。 |
| `anon-kosode-cherry-fence-1650` | 樱花桧垣纹小袖（佚名） | 精讲、概念图例 | — | 图源：Met 53610 |
| `anon-linen-shirt-1780` | 衬衫（佚名） | 精讲、概念图例 | — | 图源：Met 159171 |
| `anon-wool-cloak-1825` | 斗篷（佚名） | 精讲、概念图例、对比、任务示例 | — | 图源：Met 91031（1825–1875） |
| `balenciaga-evening-dress-1964` | 晚礼服（巴黎世家时装屋） | 精讲 | — | link_only；图源：Met 81720 |
| `gongxian-wintry-mountains-1679` | 寒山图（龚贤） | 陌生作品分析 | — | 图源：Met 49132；陌生作品分析专用。 |
| `huanggongwang-fuchun-yuan` | 富春山居图（无用师卷）（黄公望） | 精讲 | — | part_label：局部；图源：台北故宫 IIIF K2A%2FK2A001016N000000000PAD，region pct:0,0,100,88（Detail/1194） |
| `kahn-salk-court-1965` | 萨尔克生物研究所（路易斯·康） | 精讲、概念图例、对比、改一处、任务示例 | — | part_label：中庭；图源：Commons Salk_Institute_Highsmith.jpg |
| `kalf-silver-jug-1655` | 银壶与瓷碗静物（卡尔夫） | 精讲、概念图例、对比 | — | 图源：Rijksmuseum SK-A-199 |
| `nizan-rongxi-1372` | 容膝斋图（倪瓒） | 先看再讲、精讲、概念图例、对比 | — | 图源：台北故宫 IIIF K2A%2FK2A000299N000000000PAA（Detail/610）；按画上 1372 年纪年录入（M4），date.source_url 填依据页。 |
| `rembrandt-jewish-bride-1665` | 犹太新娘（伦勃朗） | 先看再讲、精讲、概念图例、对比、改一处、任务示例 | — | 图源：Rijksmuseum SK-C-216；edit-2-6-02 取景框 0.2 × large 2560 = 512 < 600，改 size ≥ 0.24。 |
| `seurat-aman-jean-1882` | 阿曼-让像（修拉） | 精讲、概念图例、对比 | — | 图源：Met 339751；cmp-2-6-03（看纸纹）、cmp-2-6-08（放大 20%）不能压在 Met 600px 上：用 Commons Met OA 镜像，找不到换作品（M3、M12）。 |
| `talbot-fruit-sellers-1845` | 卖水果的人（塔尔博特） | 精讲、概念图例、对比 | — | 图源：Met 283067 |
| `vangogh-wheat-cypresses-1889` | 麦田与柏树（梵高） | 精讲、概念图例、改一处 | — | 图源：Met 436535 |
| `weston-pepper-30-1930` | 青椒 30 号（爱德华·韦斯顿） | 精讲 | — | link_only；图源：Met 269902 |
| `worth-fancy-dress-1870` | 化装舞会服（沃斯时装屋） | 先看再讲、精讲、概念图例、对比、任务示例 | — | 图源：Met 156069 |
| `zumthor-vals-wall-1996` | 瓦尔斯温泉浴场（彼得·卒姆托） | 先看再讲、精讲、概念图例、对比、任务示例 | — | part_label：室内：石墙；图源：Commons Therme_Vals_wall_structure,_Vals,_Graubünden,_Switzerland_-_20040530.jpg；M18：室内照片保留，license.note 写核验日未见删除模板；_todo 登记备选 kahn-salk-court-1965。 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `delamotte-upper-gallery-1854` | 水晶宫上层回廊 | 2.5 | 精讲、概念图例、对比 | 写本章一条 note |
| `guoxi-early-spring-1072` | 早春图 | 2.2 | 精讲、概念图例、对比 | 写本章一条 note |
| `ingres-madame-ingres-1814` | 安格尔夫人像 | 2.5 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |

## 2.7

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-shi-chen-stele-rubbing-169` | `anon-shichen-rubbing-c19` | 史晨碑拓本 |
| `anon-trajan-column-inscription-113` | `anon-trajan-inscription-113` | 图拉真纪功柱基座铭文 |
| `anon-zhuangzi-song-edition-1250` | `anon-zhuangzi-c13` | 宋刻本南华真经注疏 |
| `atget-shop-front-michel-le-comte-1901` | `atget-shop-front-1901` | 商店门面，米歇尔-勒孔特街 |
| `demuth-figure-5-gold-1928` | `demuth-figure-5-1928` | 我看见金色的数字 5 |
| `mucha-job-1894` | `mucha-job-1896` | JOB |
| `mueller-brockmann-tonhalle-1950` | `muellerbrockmann-tonhalle-1950` | 苏黎世音乐厅海报 |
| `ouyang-xun-jiuchenggong-632` | `ouyangxun-jiuchenggong-tang` | 九成宫醴泉铭 |
| `su-shi-cold-food-1082` | `sushi-hanshi-chunjiang-beisong` | 寒食帖 |
| `toulouse-lautrec-moulin-rouge-1891` | `toulouselautrec-moulin-rouge-1891` | 红磨坊：拉古吕 |
| `wang-xizhi-kuaixue-album` | `wangxizhi-kuaixue-jin` | 快雪时晴帖；图改为同画布的去色卡区域 pct:7,2,86,88 |
| `yan-zhenqing-nephew-eulogy-758` | `yanzhenqing-jizhi-tang` | 祭姪文稿 |
| `lissitzky-red-wedge-1919`（id 不变） | `lissitzky-red-wedge-1919` | 以红楔子打白军；图改为 Commons Klinom_Krasnym_Bej_Belych.JPG，不再用 Beat_the_Whites_with_the_Red_Wedge.jpg |
| `bradley-chap-book-blue-lady-1894` | 本章不再使用 | M17：陌生作品分析改用 `reed-childhoods-country-1896`（已写入本章第 6 节）；Chap-Book 归 2.1 |

### 我是 owner 的作品（18 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-diamond-sutra-868` | 金刚经（咸通九年刻本）（佚名（王玠施刻）） | 精讲、概念图例 | — | part_label：扉画与经首；图源：Commons Jingangjing.jpg |
| `anon-shichen-rubbing-c19` | 史晨碑拓本（佚名） | 精讲 | — | 图源：Met 36445（拓本 19 世纪；碑 169 年）；对象是 19 世纪拓本，按 century 录入，碑年写进 note。 |
| `anon-trajan-inscription-113` | 图拉真纪功柱基座铭文（佚名） | 精讲、概念图例 | — | 图源：Commons Inscription,_Trajan's_Column.jpg；113 年为推定，date 与 source_url 从权威页定，定不下不入库。 |
| `anon-zhuangzi-c13` | 宋刻本南华真经注疏（佚名） | 精讲、概念图例、对比、任务示例 | — | part_label：卷第七；图源：Commons Zhuangzi_Song_Edition.jpg |
| `apollinaire-calligrammes-1918` | 图画诗（阿波利奈尔） | 先看再讲 | — | part_label：第 58–59 页；图源：Commons Apollinaire_-_Calligrammes,_p._58-59.png |
| `atget-shop-front-1901` | 商店门面，米歇尔-勒孔特街（欧仁·阿杰） | 精讲、任务示例 | — | 图源：Commons Eugène_Atget,_Shop_Front,_rue_Michel-Le-Comte_-_Getty_Museum.jpg |
| `caslon-specimen-1734` | 卡斯隆字体样张（威廉·卡斯隆） | 精讲、概念图例 | — | 图源：Commons A_Specimen_by_William_Caslon.jpg |
| `demuth-figure-5-1928` | 我看见金色的数字 5（德穆斯） | 精讲 | — | link_only；图源：Met 488315 |
| `gutenberg-b42-genesis-1455` | 四十二行圣经（古腾堡） | 精讲、概念图例、对比、改一处、任务示例 | — | part_label：创世记首页；图源：Commons Gutenberg_Bible_B42_Genesis.JPG |
| `morris-kelmscott-chaucer-1896` | 凯尔姆斯科特版乔叟作品集（威廉·莫里斯） | 先看再讲 | — | 图源：Commons Kelmscott_Chaucer.jpg |
| `mucha-job-1896` | JOB（穆夏） | 精讲、概念图例、对比 | — | 图源：Commons Alphonse_Mucha_-_Job_-_Google_Art_Project.jpg；年代 1894/1896 待 owner 从机构页定下并填 date.source_url；定不下不入库。年代段为区分用。 |
| `muellerbrockmann-tonhalle-1950` | 苏黎世音乐厅海报（米勒-布罗克曼） | 精讲 | — | link_only；占位：须换机构藏品页并定到单张，否则不入库。定到单张后 owner 按单张起新 id（写 _todo），由总控替换本条。 |
| `ouyangxun-jiuchenggong-tang` | 九成宫醴泉铭（欧阳询） | 先看再讲、对比 | 2.8 | part_label：宋拓剪裱本第 3 开；图源：台北故宫 IIIF K2D%2FK2D000075N000000000PAF（Detail/1999） |
| `reed-childhoods-country-1896` | 《童年之国》书籍海报（埃塞尔·里德） | 陌生作品分析 | — | 图源：Commons In_Childhood's_Country_MET_DT8007.jpg（Met 339248 / 1984.1202.137 的 OA 镜像）；M17 替换 Chap-Book，陌生作品分析专用。Met web-large 只有 284px 宽，按 5.3 用 Commons 镜像。 |
| `sushi-hanshi-chunjiang-beisong` | 寒食帖（苏轼） | 精讲、对比 | — | group `sushi-hanshi`；part_label：局部：第二首开头；图源：台北故宫 IIIF B2B%2FB2B001001N000000000PAY（Detail/14714），pct: 裁色卡；与 2.5 的 PAE 是同一卷的不同分段照片，分两条记录。owner 确认 PAY 画面含“春江欲入户”一带（cmp-2-7-06 的解析依赖它），否则换画布。 |
| `toulouselautrec-moulin-rouge-1891` | 红磨坊：拉古吕（图卢兹-罗特列克） | 精讲、概念图例、对比、改一处 | — | 图源：Met 333990；edit-2-7-01 取景框 0.6 × Met 600px 不达标，须用 Commons Met OA 镜像或改设置。 |
| `wiene-caligari-title-1920` | 卡里加里博士的小屋（罗伯特·维内） | 精讲 | — | group `wiene-caligari`；part_label：带字的画面；M18：原 Commons Titel_…jpg 是 2014 修复版片名字卡，须换正片里带字的一帧或 1920 年原版海报（确认 PD 模板后）；id 保留。 |
| `yanzhenqing-jizhi-tang` | 祭姪文稿（颜真卿） | 先看再讲 | 2.3、2.4 | part_label：局部；图源：台北故宫 IIIF K2B%2FK2B000060N000000000PBY（Detail/3），pct: 裁去色卡；三章需求（印章分量、字内空白、行距与涂改）用同一段即可，合并为一张；选分辨率更高的分段照片 PBY（3060×2288），不再用拼接画布 SDAAA 的 pct:63,0,18,100。owner 确认画面含涂改与边缘印章，否则改选其他 PB* 画布并通知 2.3/2.4。 |

### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `lissitzky-red-wedge-1919` | 以红楔子打白军 | 2.4 | 精讲、概念图例、对比 | 写本章一条 note |
| `wangxizhi-kuaixue-jin` | 快雪时晴帖 | 2.3 | 精讲、概念图例 | 写本章一条 note |

## 2.8

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-summer-palace-long-corridor-1750` | `anon-summer-palace-corridor-1750` | 颐和园长廊 |
| `cartier-bresson-gare-saint-lazare-1932` | `cartierbresson-saint-lazare-1932` | 圣拉扎尔火车站后 |
| `eisenstein-potemkin-steps-1925` | `eisenstein-potemkin-steps-high-1925` | 战舰波将金号 |
| `huaisu-autobiography-777` | `huaisu-zixu-777` | 自叙帖 |
| `qing-court-qingming-scroll-1736` | `qingcourt-qingming-hongqiao-1736` | 清院本清明上河图；区域以 2.4 owner 定的为准，不再用 2300,0,1700,601 |
| `wang-hui-kangxi-tour-scroll3-1698` | `wanghui-kangxi-tour-1698` | 康熙南巡图 |
| （九成宫，清单未写 id） | `ouyangxun-jiuchenggong-tang` | cmp-2-8-07 选项 A |

### 我是 owner 的作品（17 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-summer-palace-corridor-1750` | 颐和园长廊（佚名（建筑）） | 精讲 | — | 图源：Commons Summer_Palace_Long_Corridor_(9864916116).jpg；建造年代须从权威页取（清单只引了另一 Commons 文件描述）。 |
| `cartierbresson-saint-lazare-1932` | 圣拉扎尔火车站后（卡蒂埃-布列松） | 精讲、概念图例、任务示例 | 2.1 | link_only；图源：ICP 藏品页（2.8 实测 200）；2.1 原用 MoMA 页（403）；统一用 ICP。 |
| `daguerre-boulevard-du-temple-1838` | 圣殿大道（达盖尔） | 精讲、概念图例、对比、改一处、任务示例 | — | 图源：Commons Boulevard_du_Temple_by_Daguerre.jpg |
| `degas-race-horses-1885` | 赛马（德加） | 先看再讲 | — | 图源：Met 437994 |
| `duchamp-nude-descending-1912` | 下楼梯的裸女，第 2 号（杜尚） | 精讲 | — | link_only；图源：费城艺术博物馆 51449 |
| `eisenstein-potemkin-mother-1925` | 战舰波将金号（爱森斯坦） | 先看再讲、对比 | — | group `eisenstein-potemkin`；part_label：影片第 3050 秒一帧：母亲抱子；图源：Commons Battleship_Potemkin_(1925).webm seek 3050 |
| `eisenstein-potemkin-steps-high-1925` | 战舰波将金号（爱森斯坦） | 精讲、概念图例、对比 | — | group `eisenstein-potemkin`；part_label：影片第 3150 秒一帧：阶梯俯拍；图源：Commons Battleship_Potemkin_(1925).webm seek 3150 |
| `gericault-epsom-derby-1821` | 1821 年埃普索姆赛马（籍里柯） | 精讲、概念图例、对比 | — | 图源：Commons Le_Derby_de_1821_à_Epsom_-_Théodore_Géricault_-_Musée_du_Louvre_Peintures_MI_708.jpg |
| `lumiere-train-la-ciotat-1895` | 火车进站（卢米埃尔） | 精讲、对比 | — | part_label：影片第 20 秒一帧；图源：Commons L'arrivée_d'un_train_à_La_Ciotat_(1895)_-_frères_Lumière.webm seek 20；片源仅 464 宽，帧只有 330px，低于 display_w ≥ 500 的下限：换更高清的 PD 片源，否则不入库。 |
| `marey-bird-in-flight-1886` | 飞鸟（马雷） | 精讲、概念图例、对比、任务示例 | — | 图源：Met 286544 |
| `mccay-little-nemo-1905` | 小尼莫梦乡历险记（温莎·麦凯） | 精讲、概念图例、对比 | — | part_label：1905-10-22 版；图源：Commons Little_Nemo_in_Slumberland_(1905-10-22).jpeg |
| `murnau-sunrise-1927` | 日出（茂瑙） | 精讲、概念图例、对比 | — | part_label：影片第 2000 秒一帧：电车段；图源：Commons Sunrise_-_A_Song_of_Two_Humans_(1927).webm seek 2000 |
| `muybridge-horse-in-motion-1878` | 运动中的马（迈布里奇） | 精讲、概念图例、对比、改一处、任务示例 | — | 图源：Commons The_Horse_in_Motion_high_res.jpg；edit-2-8-01 取景框 0.23：large_w × 0.23 须 ≥ 600（large_w 1920 只得 441），改 size 或换更大源。 |
| `muybridge-leapfrog-1887` | 跳背游戏的男孩（迈布里奇） | 先看再讲、对比 | — | 图源：Met 268638 |
| `nardunbu-horsemanship-shunzhi-1662` | 顺治皇帝御前马术（纳尔敦布） | 陌生作品分析 | — | part_label：局部；图源：Met 65013；陌生作品分析专用。Met period 字段“Ming dynasty”与 1662 矛盾，按 1662 年录入，_todo 报告。 |
| `vertov-man-movie-camera-1929` | 持摄影机的人（维尔托夫） | 精讲、概念图例 | — | part_label：影片第 1200 秒一帧；图源：Commons Man_With_A_Movie_Camera_(Dziga_Vertov,_1929).webm seek 1200 |
| `wanghui-kangxi-tour-1698` | 康熙南巡图（王翚等） | 精讲、概念图例、改一处 | — | part_label：第三卷局部；图源：Met 49156；edit-2-8-02 取景框 0.3 压在 Met 600px 上（M3、M12）：用 Commons Met OA 镜像或换作品。 |

### 我只写 patch 的作品（4 件）

| id | 作品 | owner | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- |
| `hokusai-great-wave-1830` | 神奈川冲浪里 | 2.5 | 精讲、概念图例、对比 | 写本章一条 note |
| `huaisu-zixu-777` | 自叙帖 | 2.5 | 精讲、概念图例、对比 | 写本章一条 note |
| `ouyangxun-jiuchenggong-tang` | 九成宫醴泉铭 | 2.7 | 对比 | 只在图例/练习/任务里引用；需要标注时才写 note |
| `qingcourt-qingming-hongqiao-1736` | 清院本清明上河图 | 2.4 | 精讲、概念图例、对比 | 写本章一条 note |

## 同一件作品、多条记录（group）

| group | 记录 |
| --- | --- |
| `anon-pantheon` | `anon-pantheon-lightspot-125`（2.2，室内：天眼投下的光斑）；`anon-pantheon-oculus-125`（2.4，室内：穹顶与天眼） |
| `eisenstein-potemkin` | `eisenstein-potemkin-steps-shadows-1925`（2.5，影片第 3100 秒一帧：士兵影子）；`eisenstein-potemkin-steps-wide-1925`（2.5，影片第 2900 秒一帧：阶梯全景）；`eisenstein-potemkin-mother-1925`（2.8，影片第 3050 秒一帧：母亲抱子）；`eisenstein-potemkin-steps-high-1925`（2.8，影片第 3150 秒一帧：阶梯俯拍） |
| `sushi-hanshi` | `sushi-hanshi-latter-beisong`（2.5，局部：第二首后段）；`sushi-hanshi-chunjiang-beisong`（2.7，局部：第二首开头） |
| `wiene-caligari` | `wiene-caligari-cesare-1920`（2.2，剧照：切萨雷与简）；`wiene-caligari-night-1920`（2.3，影片 24:00 处一帧（seek 1440））；`wiene-caligari-asylum-1920`（2.4，影片 56:00 处一帧（seek 3360））；`wiene-caligari-title-1920`（2.7，带字的画面） |

## 陌生作品分析（全站唯一，不得在任何别处出现）

- 2.1：`nizan-mount-yu-1372` 虞山林壑图（倪瓒）
- 2.2：`schalcken-fire-and-light-1690` 火与光（（传）沙尔肯）
- 2.3：`hammershoi-moonlight-strandgade-1900` 月光，斯特兰德街 30 号（哈默修伊）
- 2.4：`saenredam-assendelft-1649` 阿森德尔夫特圣奥杜尔夫斯教堂内景（萨恩勒丹）
- 2.5：`rembrandt-cottage-among-trees-1650` 林间农舍（伦勃朗）
- 2.6：`gongxian-wintry-mountains-1679` 寒山图（龚贤）
- 2.7：`reed-childhoods-country-1896` 《童年之国》书籍海报（埃塞尔·里德）
- 2.8：`nardunbu-horsemanship-shunzhi-1662` 顺治皇帝御前马术（纳尔敦布）

---

# 第一、三、四、五部分（2026-11-25 第二部分对账后追加，与 `_registry.json` v2 同步）

- 本节按登记表 v2 生成。登记表 `status`：`recorded` = 第二部分已入库（只写 patch 或直接引用）；`planned` = 新作品，owner 写完整记录；`reassigned` = 第二部分因 Commons / 台北故宫限流未能入库而退役、改由本节某章持有的作品。
- **引用了第二部分已退役作品的章**（下表"我是 owner"里标【原第二部分退役】的条目）：生产时先按指南第 11 节串行核验图源；Commons / 台北故宫仍不可核时，**换成登记表里现有的作品**（或本章另一件 planned 作品）并在 `_todo.md` 报总控，不得写未核的记录。能核通，就由本章作为 owner 写完整记录。仍留在 `retired` 列表里的作品（没有 owner）不得引用，要用先报总控恢复。
- 用第二部分已入库作品的章：只在 `works.patch.json` 写本章 note（代表作精讲要写 note；只作图例、辨认、对比的可不写），图、年代、许可以 owner 记录为准；清单里写的图源若与 owner 记录不同，一律改用 owner 的图，**坐标按 owner 的图量**。
- 建筑年代带†的条目：id 年代段暂定，owner 从权威页定 `date.start` 后若与 id 不同，先报总控改 id 再写记录。
- 第五部分只用 `{{worklink}}`（不产生 appearance），不写 patch。

## 1.1

### 我是 owner 的作品（1 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `avercamp-winter-skaters-1608` | 冬景与溜冰者（亨德里克·阿维坎普） | 示范、封面 | — | 荷兰国立博物馆 SK-A-1718；rijksid:200108163, rijksiiif:aXnzA, rijksobj:SK-A-1718；清单 docs/phase0/chapters/1.1.md:47 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `bruegel-harvesters-1565` | 收割者 | 2.4 | 已入库 | 图例 | 只在图例/练习引用；需要标注时才写 note |
| `hiroshige-sudden-shower-1857` | 大桥安宅骤雨 | 2.1 | 已入库 | 小练习（分析） | 只在图例/练习引用；需要标注时才写 note |
| `lange-migrant-mother-1936` | 移民母亲 | 4.1 | 待 owner 生产（原第二部分退役） | 图例、辨认 | 只在图例/练习引用；需要标注时才写 note |

## 1.2

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `legray-effect-of-sun-1856` | `legray-effect-sun-1856` | 即第二部分已入库的记录（owner 2.3） |

### 我是 owner 的作品（7 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-pont-du-gard-c1` | 加尔桥（照片）（古罗马工程） | 图例 | — | 法国 加尔省（建筑实地）；commons:Pont_du_Gard_(30).jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/1.2.md:50 |
| `canaletto-dolo-1735` | 多洛镇景（《景色》组画）（卡纳莱托） | 图例 | — | 克利夫兰艺术博物馆 1925.1239.4（蚀刻版画）；cma:1925.1239.4；清单 docs/phase0/chapters/1.2.md:48 |
| `heda-gilt-cup-1635` | 有镀金酒杯的静物（威廉·克拉斯·赫达） | 图例 | — | 荷兰国立博物馆 SK-A-4830；rijksid:200109354, rijksiiif:UjEro, rijksobj:SK-A-4830；清单 docs/phase0/chapters/1.2.md:49 |
| `hiroshige-shono-rain-1833` | 庄野·白雨（东海道五十三次）（歌川广重） | 图例 | — | 克利夫兰艺术博物馆 1948.306；cma:1948.306；清单 docs/phase0/chapters/1.2.md:44 |
| `hokusai-red-fuji-1830` | 凯风快晴（赤富士）（葛饰北斋） | 辨认 | — | 克利夫兰艺术博物馆 1930.189；cma:1930.189；清单 docs/phase0/chapters/1.2.md:51 |
| `latour-st-peter-repentant-1645` | 忏悔的圣彼得（乔治·德·拉图尔） | 图例、对比 | 3.1 | 克利夫兰艺术博物馆 1951.454；cma:1951.454；清单 docs/phase0/chapters/1.2.md:46 |
| `vangogh-two-poplars-1889` | 圣雷米附近阿尔皮耶山中的两棵白杨（文森特·梵高） | 图例 | — | 克利夫兰艺术博物馆 1958.32；cma:1958.32；清单 docs/phase0/chapters/1.2.md:45 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `hokusai-great-wave-1830` | 神奈川冲浪里（《富岳三十六景》） | 2.5 | 已入库 | 图例、封面 | 只在图例/练习引用；需要标注时才写 note |
| `legray-effect-sun-1856` | 阳光效果，诺曼底 | 2.3 | 已入库 | 图例 | 只在图例/练习引用；需要标注时才写 note |
| `whistler-nocturne-1878` | 夜曲 | 1.3 | 待 owner 生产 | 对比 | 只在图例/练习引用；需要标注时才写 note |

## 1.3

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `cameron-julia-jackson-1867` | `cameron-julia-jackson-cma-1867` | CMA 2015.15 与 Met 267426（1996.99.2）同题同年、姿势相近，但卡梅伦为杰克逊拍过 50 余张，无法确认是同一底片：按"拿不准当作不同记录、同 group"处理 |
| `yueshandaozong-semicursive-1660` | `yueshandaozong-calligraphy-1660` | 即第二部分已入库的记录（owner 2.7） |

### 我是 owner 的作品（6 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `huizong-shitie-song` | 【原第二部分退役】宋徽宗诗帖（秾芳诗，局部）（宋徽宗赵佶） | 图例 | — | 台北故宫博物院；npm:13889, npmfile:C2B000001N000000000PAA；第二部分原定 台北故宫 IIIF C2B%2FC2B000001N000000000PAG，region pct:0,0,100,84（Detail/13889）；第二部分对账时移出（2.4：台北故宫不通；Commons 只有长条全卷或带色卡图，不合规），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/1.3.md:59 |
| `rembrandt-tobias-1640` | 托比亚斯为父亲治眼（伦勃朗） | 图例 | — | 克利夫兰艺术博物馆 1969.69（钢笔、褐色墨水素描）；cma:1969.69；清单 docs/phase0/chapters/1.3.md:62 |
| `sushi-hanshi-latter-beisong` | 【原第二部分退役】黄州寒食诗帖（局部）（苏轼） | 示范、封面 | — | 台北故宫博物院；npm:14714, npmfile:B2B001001N000000000PAD；第二部分原定 台北故宫 IIIF B2B%2FB2B001001N000000000PAE，region pct:0,0,100,88（Detail/14714）；第二部分对账时移出（2.5：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/1.3.md:57 |
| `wangduo-nigu-1646` | 拟古帖（局部）（王铎） | 图例 | — | 台北故宫博物院；npm:2690, npmfile:K2B000447N000000000PAA；清单 docs/phase0/chapters/1.3.md:64 |
| `wenzhengming-running-script-1525` | 行楷书诗（轴，中文名按英文馆名意译）（文徵明） | 图例、备选 | 3.2 | 克利夫兰艺术博物馆 1998.169；cma:1998.169；清单 docs/phase0/chapters/1.3.md:72 |
| `whistler-nocturne-1878` | 夜曲（詹姆斯·惠斯勒） | 图例、对比 | 1.2 | 克利夫兰艺术博物馆 1941.89（石版画）；cma:1941.89；清单 docs/phase0/chapters/1.3.md:60 |

### 我只写 patch 的作品（7 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `barbier-robe-du-soir-1913` | 《女士与时装杂志》时装版画：晚礼服 | 3.7 | 待 owner 生产 | 图例 | 只在图例/练习引用；需要标注时才写 note |
| `cameron-julia-jackson-cma-1867` | 朱莉娅·杰克逊 | 3.3 | 待 owner 生产 | 图例、辨认 | 只在图例/练习引用；需要标注时才写 note |
| `chenjiru-four-poems-c16` | 行书诗四首（卷） | 3.2 | 待 owner 生产 | 备选 | 只在图例/练习引用；需要标注时才写 note |
| `huaisu-zixu-777` | 自叙帖（局部） | 3.2 | 待 owner 生产（原第二部分退役） | 图例 | 只在图例/练习引用；需要标注时才写 note |
| `stieglitz-steerage-1907` | 统舱 | 2.1 | 已入库 | 示范 | 写本章一条 note（代表作精讲） |
| `toorop-delftsche-slaolie-1894` | 代尔夫特色拉油海报 | 2.5 | 已入库 | 对比 | 只在图例/练习引用；需要标注时才写 note |
| `yueshandaozong-calligraphy-1660` | 行草书 | 2.7 | 已入库 | 备选 | 只在图例/练习引用；需要标注时才写 note |

## 1.4

### 我是 owner 的作品（4 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `bouguereau-rest-1879` | 休憩（威廉·布格罗） | 示范、对比 | — | 克利夫兰艺术博物馆 1915.722；cma:1915.722；清单 docs/phase0/chapters/1.4.md:45 |
| `castiglione-hundred-horses-1728` | 百骏图（卷）（郎世宁） | 示范 | — | 台北故宫博物院；npm:3614, npmfile:K2A000916N000000000SDAAA；清单 docs/phase0/chapters/1.4.md:47 |
| `cezanne-pigeon-tower-1890` | 贝尔维的鸽楼（保罗·塞尚） | 小练习（分析） | 3.1 | 克利夫兰艺术博物馆 1936.19；cma:1936.19；清单 docs/phase0/chapters/1.4.md:51 |
| `manet-morisot-muff-1871` | 戴手笼的贝尔特·莫里索（爱德华·马奈） | 示范、对比、封面 | — | 克利夫兰艺术博物馆 1958.34；cma:1958.34；清单 docs/phase0/chapters/1.4.md:46 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `atget-montagne-ste-genevieve-1898` | 圣热纳维耶芙山街 | 3.3 | 待 owner 生产 | 图例 | 只在图例/练习引用；需要标注时才写 note |
| `nizan-rongxi-1372` | 容膝斋图（轴） | 4.7 | 待 owner 生产（原第二部分退役） | 示范 | 写本章一条 note（代表作精讲） |
| `white-edge-of-wood-1900` | 林边·黄昏 | 3.3 | 待 owner 生产 | 图例 | 只在图例/练习引用；需要标注时才写 note |

## 3.1

### 我是 owner 的作品（15 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `caravaggio-crucifixion-andrew-1606` | 圣安德烈被钉十字架（卡拉瓦乔） | 代表作 | — | 克利夫兰艺术博物馆 1976.2；cma:1976.2；清单 docs/phase0/chapters/3.1.md:47 |
| `cezanne-sainte-victoire-1904` | 圣维克多山（保罗·塞尚） | 代表作 | — | 克利夫兰艺术博物馆 1958.21；cma:1958.21；清单 docs/phase0/chapters/3.1.md:52 |
| `david-cupid-psyche-1817` | 丘比特与普叙赫（雅克-路易·大卫） | 代表作 | — | 克利夫兰艺术博物馆 1962.37；cma:1962.37；清单 docs/phase0/chapters/3.1.md:49 |
| `gauguin-in-the-waves-1889` | 浪中（保罗·高更） | 代表作 | — | 克利夫兰艺术博物馆 1978.63；cma:1978.63；清单 docs/phase0/chapters/3.1.md:54 |
| `ingres-antiochus-stratonice-1838` | 安条克与斯特拉托妮丝（让-奥古斯特-多米尼克·安格尔） | 辨认 | — | 克利夫兰艺术博物馆 1966.13；cma:1966.13；清单 docs/phase0/chapters/3.1.md:67 |
| `kandinsky-composition-vii-1913` | 构成第七号（瓦西里·康定斯基） | 代表作 | — | 莫斯科 特列季亚科夫画廊（Commons 复制件）；commons:Vassily_Kandinsky,_1913_-_Composition_7.jpg；清单 docs/phase0/chapters/3.1.md:56 |
| `kirchner-on-the-street-1914` | 街上（恩斯特·路德维希·基希纳） | 辨认 | — | 克利夫兰艺术博物馆 1963.213（蚀刻、飞尘）；cma:1963.213；清单 docs/phase0/chapters/3.1.md:70 |
| `kirchner-wrestlers-1909` | 马戏团里的摔跤手（恩斯特·路德维希·基希纳） | 代表作 | — | 克利夫兰艺术博物馆 1966.49；cma:1966.49；清单 docs/phase0/chapters/3.1.md:55 |
| `malevich-black-square-1915` | 黑色方块（卡济米尔·马列维奇） | 代表作 | — | 莫斯科 特列季亚科夫画廊（Commons 复制件）；commons:Kazimir_Malevich,_1915,_Black_Suprematic_Square,_oil_on_linen_canvas,_79.5_x_79.5_cm,_Tretyakov_Gallery,_Moscow.jpg；清单 docs/phase0/chapters/3.1.md:57 |
| `picasso-demoiselles-1907` | 亚维农的少女（巴勃罗·毕加索） | 代表作 | — | 纽约现代艺术博物馆 MoMA；清单 docs/phase0/chapters/3.1.md:58 |
| `pollock-one-number-31-1950` | 一：第 31 号，1950（杰克逊·波洛克） | 代表作 | — | 纽约现代艺术博物馆 MoMA；清单 docs/phase0/chapters/3.1.md:59 |
| `raphael-school-athens-1509` | 【原第二部分退役】雅典学院（拉斐尔） | 代表作 | — | 梵蒂冈 签字厅（湿壁画，Commons 复制件）；commons:"The_School_of_Athens"_by_Raffaello_Sanzio_da_Urbino.jpg；第二部分原定 Commons "The_School_of_Athens"_by_Raffaello_Sanzio_da_Urbino.jpg；第二部分对账时移出（2.1：Commons 429，未入库），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.1.md:46 |
| `turner-burning-parliament-1835` | 上下议院的大火，1834 年 10 月 16 日（透纳） | 代表作、辨认、封面 | — | 克利夫兰艺术博物馆 1942.647；cma:1942.647；清单 docs/phase0/chapters/3.1.md:50 |
| `vangogh-plane-trees-1889` | 大梧桐（圣雷米的修路工）（文森特·梵高） | 代表作 | — | 克利夫兰艺术博物馆 1947.209；cma:1947.209；清单 docs/phase0/chapters/3.1.md:53 |
| `warhol-campbells-soup-1962` | 金宝汤罐头（安迪·沃霍尔） | 代表作 | — | 纽约现代艺术博物馆 MoMA 476.1996.1-32；清单 docs/phase0/chapters/3.1.md:60 |

### 我只写 patch 的作品（5 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `cezanne-pigeon-tower-1890` | 贝尔维的鸽楼 | 1.4 | 待 owner 生产 | 辨认 | 只在图例/练习引用；需要标注时才写 note |
| `latour-st-peter-repentant-1645` | 忏悔的圣彼得 | 1.2 | 待 owner 生产 | 辨认 | 只在图例/练习引用；需要标注时才写 note |
| `monet-gardeners-house-antibes-1888` | 安提布的园丁小屋 | 2.3 | 已入库 | 辨认 | 只在图例/练习引用；需要标注时才写 note |
| `monet-low-tide-pourville-1882` | 迪耶普附近普尔维尔的退潮 | 2.3 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `rembrandt-night-watch-1642` | 夜巡 | 2.2 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 3.2

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `huanggongwang-fuchun-yuan` | `huanggongwang-fuchun-1350` | 画上自题至正十年（1350），按 schema 1.2.1"有纪年用纪年"，旧 id huanggongwang-fuchun-yuan 作废 |
| `zhaomengfu-autumn-colors-yuan` | `zhaomengfu-autumn-colors-1295` | 即第二部分已入库的记录（owner 2.4） |

### 我是 owner 的作品（14 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-streams-mountains-1100` | 溪山无尽图（卷）（佚名） | 代表作 | — | 克利夫兰艺术博物馆 1953.126；cma:1953.126；清单 docs/phase0/chapters/3.2.md:60 |
| `badashanren-fish-rocks-c17` | 鱼石图（卷）（八大山人） | 代表作 | — | 克利夫兰艺术博物馆 1953.247；cma:1953.247；清单 docs/phase0/chapters/3.2.md:57 |
| `chenjiru-four-poems-c16` | 行书诗四首（卷）（陈继儒） | 辨认 | 1.3 | 克利夫兰艺术博物馆 2004.65；cma:2004.65；清单 docs/phase0/chapters/3.2.md:70 |
| `cuibai-magpies-hare-1061` | 双喜图（轴）（崔白） | 代表作、辨认 | 4.7 | 台北故宫博物院；npm:48, npmfile:K2A000834N000000000PAA；3.2 拟台北故宫 IIIF，4.7 拟 Commons 文件；同一件，合并为一条（作者通行拼写 Cui Bai）；清单 docs/phase0/chapters/3.2.md:56 |
| `dengshiru-clerical-couplet-1804` | 隶书五言联（邓石如） | 代表作 | — | 台北故宫博物院；npm:30513, npmfile:B2B001035N000000000PAA；清单 docs/phase0/chapters/3.2.md:48 |
| `dongqichang-qingbian-1617` | 青弁图（轴）（董其昌） | 代表作 | — | 克利夫兰艺术博物馆 1980.10；cma:1980.10；清单 docs/phase0/chapters/3.2.md:55 |
| `huaisu-zixu-777` | 【原第二部分退役】自叙帖（局部）（怀素） | 代表作 | 1.3、4.7 | 台北故宫博物院；npm:14901, npmfile:K2B000062N000000000PAV；第二部分原定 台北故宫 IIIF K2B%2FK2B000062N000000000PAW（Detail/14901）；第二部分对账时移出（2.5：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.2.md:51 |
| `ligonglin-longmian-c12` | 龙眠山庄图（传，局部）（传 李公麟） | 代表作 | — | 克利夫兰艺术博物馆 1981.57.1；cma:1981.57.1；清单 docs/phase0/chapters/3.2.md:58 |
| `mayuan-moonlight-nansong` | 月下把杯图（册页）（马远） | 代表作 | — | 克利夫兰艺术博物馆 1997.89；cma:1997.89；清单 docs/phase0/chapters/3.2.md:53 |
| `ouyangxun-jiuchenggong-tang` | 【原第二部分退役】九成宫醴泉铭（拓本册，首开）（欧阳询书） | 代表作、辨认 | — | 台北故宫博物院；npm:1999, npmfile:K2D000075N000000000PAB；第二部分原定 台北故宫 IIIF K2D%2FK2D000075N000000000PAF（Detail/1999）；第二部分对账时移出（2.7：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.2.md:49 |
| `shenzhou-tiger-hill-1490` | 虎丘十二景·远望虎丘（册页）（沈周） | 代表作 | — | 克利夫兰艺术博物馆 1964.371.1；cma:1964.371.1；清单 docs/phase0/chapters/3.2.md:61 |
| `wuchangshuo-seal-couplet-1927` | 篆书七言联（吴昌硕） | 代表作 | — | 台北故宫博物院；npm:18697, npmfile:A2B000386N000000000PAA；清单 docs/phase0/chapters/3.2.md:47 |
| `xiaoyuncong-album-leaf-1668` | 四季山水册·第七开（萧云从） | 辨认 | — | 克利夫兰艺术博物馆 1955.302.7；cma:1955.302.7；清单 docs/phase0/chapters/3.2.md:69 |
| `yanzhenqing-jizhi-tang` | 【原第二部分退役】祭侄文稿（局部）（颜真卿） | 代表作 | — | 台北故宫博物院；npm:3, npmfile:K2B000060N000000000PAE；第二部分原定 台北故宫 IIIF K2B%2FK2B000060N000000000PBY（Detail/3），pct: 裁去色卡；第二部分对账时移出（2.7：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.2.md:50 |

### 我只写 patch 的作品（5 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `fankuan-travelers-song` | 溪山行旅图（轴） | 4.7 | 待 owner 生产（原第二部分退役） | 代表作、封面 | 写本章一条 note（代表作精讲） |
| `huanggongwang-fuchun-1350` | 富春山居图（无用师卷） | 4.7 | 待 owner 生产（原第二部分退役） | 代表作 | 写本章一条 note（代表作精讲） |
| `malin-scholar-clouds-1256` | 坐看云起图 | 2.1 | 已入库 | 辨认 | 只在图例/练习引用；需要标注时才写 note |
| `wenzhengming-running-script-1525` | 行楷书诗（轴，中文名按英文馆名意译） | 1.3 | 待 owner 生产 | 辨认 | 只在图例/练习引用；需要标注时才写 note |
| `zhaomengfu-autumn-colors-1295` | 鹊华秋色图 | 2.4 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 3.3

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `cameron-julia-jackson-1867` | `cameron-julia-jackson-cma-1867` | CMA 2015.15 与 Met 267426（1996.99.2）同题同年、姿势相近，但卡梅伦为杰克逊拍过 50 余张，无法确认是同一底片：按"拿不准当作不同记录、同 group"处理 |

### 我是 owner 的作品（13 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `atget-montagne-ste-genevieve-1898` | 圣热纳维耶芙山街（欧仁·阿杰） | 代表作 | 1.4 | 克利夫兰艺术博物馆 1985.115；cma:1985.115；清单 docs/phase0/chapters/3.3.md:50 |
| `cameron-julia-jackson-cma-1867` | 朱莉娅·杰克逊（朱莉娅·玛格丽特·卡梅伦） | 代表作 | 1.3 | group cameron-julia-jackson；克利夫兰艺术博物馆 2015.15（蛋白照片）；cma:2015.15；CMA 2015.15 与 Met 267426（1996.99.2）同题同年、姿势相近，但卡梅伦为杰克逊拍过 50 余张，无法确认是同一底片：按"拿不准当作不同记录、同 group"处理；清单 docs/phase0/chapters/3.3.md:46 |
| `daguerre-boulevard-du-temple-1838` | 【原第二部分退役】圣殿大道（路易·达盖尔） | 代表作 | — | 原达盖尔银版已毁于二战（Commons 复制件）；commons:Boulevard_du_Temple_by_Daguerre.jpg；第二部分原定 Commons Boulevard_du_Temple_by_Daguerre.jpg；第二部分对账时移出（2.8：Commons 429），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.3.md:44 |
| `eggleston-memphis-tricycle-1971` | 孟菲斯（三轮车）（威廉·埃格尔斯顿） | 代表作 | — | 纽约现代艺术博物馆 MoMA 188.1975.1；清单 docs/phase0/chapters/3.3.md:57 |
| `hine-addie-card-1910` | 艾迪·卡德，12 岁，北波纳尔棉纺厂纺纱工（刘易斯·海因） | 代表作、辨认 | — | 大都会艺术博物馆 2011.553.7（Commons 上 Met 开放获取文件）；commons:Lewis_Hine_-_Addie_Card,_12_years._Spinner_in_North_Pownal_Cotton_Mill_MET_DP262027.jpg；清单 docs/phase0/chapters/3.3.md:51 |
| `prokudingorsky-alim-khan-1911` | 【原第二部分退役】布哈拉埃米尔阿利姆汗（谢尔盖·普罗库金-戈尔斯基） | 代表作、辨认 | 4.1 | 美国国会图书馆（Commons 合成彩色文件）；commons:Alim_Khan_(1880–1944),_Emir_of_Bukhara,_photographed_by_S.M._Prokudin-Gorskiy_in_1911.jpg；第二部分原定 Commons Prokudin-Gorskii-19.jpg；第二部分对账时移出（2.3：Commons 429），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；3.3 与 4.1 各拟一个 Commons 文件（同一张三色合成照片），合并为一条；清单 docs/phase0/chapters/3.3.md:55 |
| `rothstein-dust-storm-1936` | 【原第二部分退役】沙尘暴中的农夫，俄克拉何马州锡马龙县（阿瑟·罗斯坦） | 代表作 | 4.1 | 美国国会图书馆 FSA/OWI 收藏（Commons 镜像）；commons:Farmer_walking_in_dust_storm_Cimarron_County_Oklahoma2.jpg；第二部分原定 Commons Farmer_walking_in_dust_storm_Cimarron_County_Oklahoma2.jpg；第二部分对账时移出（2.2：只有 Commons 图源，Commons 媒体 429），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.3.md:53 |
| `sherman-film-still-21-1978` | 无题电影剧照 #21（辛迪·舍曼） | 代表作 | — | 纽约现代艺术博物馆 MoMA 830.1995；清单 docs/phase0/chapters/3.3.md:58 |
| `strand-wall-street-1915` | 华尔街（保罗·斯特兰德） | 代表作、辨认 | — | Commons 文件页标私人收藏；PD-US-expired；commons:Wall_Street_by_Paul_Strand,_1915.jpg；清单 docs/phase0/chapters/3.3.md:49 |
| `talbot-articles-of-glass-1844` | 玻璃器皿（威廉·亨利·福克斯·塔尔博特） | 辨认 | — | 克利夫兰艺术博物馆 1992.121；cma:1992.121；清单 docs/phase0/chapters/3.3.md:65 |
| `talbot-scene-in-york-1845` | 约克一景（威廉·亨利·福克斯·塔尔博特） | 代表作 | — | 克利夫兰艺术博物馆 1984.163（盐纸照片，卡罗法负片）；cma:1984.163；清单 docs/phase0/chapters/3.3.md:45 |
| `white-at-the-window-1896` | 窗边（克拉伦斯·H·怀特） | 辨认 | — | 克利夫兰艺术博物馆 1980.129（铂金照片加水彩）；cma:1980.129；清单 docs/phase0/chapters/3.3.md:64 |
| `white-edge-of-wood-1900` | 林边·黄昏（克拉伦斯·H·怀特） | 代表作、辨认 | 1.4 | 克利夫兰艺术博物馆 1989.405（凹版照相）；cma:1989.405；清单 docs/phase0/chapters/3.3.md:47 |

### 我只写 patch 的作品（4 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `cartierbresson-saint-lazare-1932` | 圣拉扎尔火车站后 | 2.8 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `evans-allie-mae-burroughs-1936` | 艾莉·梅·伯勒斯 | 4.1 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |
| `lange-migrant-mother-1936` | 移民母亲 | 4.1 | 待 owner 生产（原第二部分退役） | 代表作 | 写本章一条 note（代表作精讲） |
| `stieglitz-steerage-1907` | 统舱 | 2.1 | 已入库 | 代表作、封面 | 写本章一条 note（代表作精讲） |

## 3.4

### 我是 owner 的作品（13 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `bayer-bauhaus-ausstellung-1923` | 1923 年魏玛包豪斯展览明信片（赫伯特·拜耶） | 代表作 | — | 纽约现代艺术博物馆 MoMA（石版明信片，15 × 10 cm）；清单 docs/phase0/chapters/3.4.md:50 |
| `grasset-sculptress-1897` | 女雕塑家（欧仁·格拉塞） | 辨认 | — | 克利夫兰艺术博物馆 1986.136；cma:1986.136；清单 docs/phase0/chapters/3.4.md:61 |
| `guimard-abbesses-entrance-1900` | 阿贝斯站地铁入口（照片）（赫克托·吉马尔） | 代表作 | — | 法国 巴黎 18 区（实地）；commons:Paris_(75018)_Métro_Abbesses_Édicule_Guimard.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.4.md:48 |
| `hirt-national-parks-wildlife-1936` | 国家公园保护野生动物（WPA 海报）（J. 赫特） | 代表作 | — | 美国国会图书馆（Commons 镜像）；commons:The_national_parks_preserve_wild_life,_WPA_poster,_ca._1938.jpg；清单 docs/phase0/chapters/3.4.md:51 |
| `kare-mac-icons-1982` | 苹果 Macintosh 图标草图本（苏珊·卡雷） | 代表作 | — | 纽约现代艺术博物馆 MoMA 112.2015；清单 docs/phase0/chapters/3.4.md:54 |
| `klimt-secession-poster-1898` | 第一届维也纳分离派展览海报（审查后版本）（古斯塔夫·克里姆特） | 代表作 | — | 维也纳博物馆（Commons 复制件）；commons:Klimt_-_Erstes_Ausstellungsplakat_der_Wiener_Secession_(zensierte_Version).jpeg；清单 docs/phase0/chapters/3.4.md:49 |
| `morris-peacock-dragon-1878` | 孔雀与龙（毛织物）（威廉·莫里斯） | 辨认 | — | 克利夫兰艺术博物馆 1953.330；cma:1953.330；清单 docs/phase0/chapters/3.4.md:60 |
| `morris-tulip-1875` | 郁金香（印花棉布）（威廉·莫里斯） | 代表作 | — | 克利夫兰艺术博物馆 1937.579；cma:1937.579；清单 docs/phase0/chapters/3.4.md:44 |
| `mucha-documents-decoratifs-38-1901` | 《装饰资料》图版 38（阿尔丰斯·穆夏） | 辨认 | — | 克利夫兰艺术博物馆 1969.237；cma:1969.237；清单 docs/phase0/chapters/3.4.md:63 |
| `mucha-lorenzaccio-1896` | 《洛伦扎奇奥》海报（阿尔丰斯·穆夏） | 代表作 | — | 克利夫兰艺术博物馆 1973.1018（彩色石版）；cma:1973.1018；清单 docs/phase0/chapters/3.4.md:46 |
| `muellerbrockmann-der-film-1960` | 《电影》海报（约瑟夫·米勒-布罗克曼） | 代表作 | — | 纽约现代艺术博物馆 MoMA 57.1960；清单 docs/phase0/chapters/3.4.md:52 |
| `sottsass-carlton-1981` | 卡尔顿书架隔断（埃托·索特萨斯） | 代表作 | — | 大都会艺术博物馆 1997.460.1a–d；metobj:486989；清单 docs/phase0/chapters/3.4.md:53 |
| `vanrysselberghe-lembree-1897` | 朗布雷画廊海报（泰奥·范里斯尔伯格） | 辨认 | — | 克利夫兰艺术博物馆 1968.257；cma:1968.257；清单 docs/phase0/chapters/3.4.md:62 |

### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `toorop-delftsche-slaolie-1894` | 代尔夫特色拉油海报 | 2.5 | 已入库 | 代表作、辨认、封面 | 写本章一条 note（代表作精讲） |
| `toulouselautrec-may-milton-1895` | 梅·米尔顿 | 2.3 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 3.5

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `stahl-caligari-poster-1920` | `stahlarpke-caligari-poster-1920` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |

### 我是 owner 的作品（9 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `bilinsky-metropolis-poster-1927` | 《大都会》海报（鲍里斯·比林斯基） | 代表作 | — | Commons 文件（PD-Art）；commons:Boris_Bilinski_(1900-1948)_Plakat_für_den_Film_Metropolis_(1).jpg；清单 docs/phase0/chapters/3.5.md:51 |
| `desica-bicycle-thieves-1948` | 偷自行车的人（维托里奥·德西卡） | 代表作 | — | —（电影，无收藏机构）；清单 docs/phase0/chapters/3.5.md:53 |
| `eisenstein-potemkin-steps-high-1925` | 【原第二部分退役】战舰波将金号（影片帧，敖德萨阶梯，seek=3150 秒）（谢尔盖·爱森斯坦） | 代表作、辨认 | 4.4 | group eisenstein-potemkin；（影片；Commons 公有领域文件）；commons:Battleship_Potemkin_(1925).webm；第二部分原定 Commons Battleship_Potemkin_(1925).webm seek 3150；第二部分对账时移出（2.8：Commons 影片帧 429（seek 3150 画面已确认是正片）），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；4.4 的 eisenstein-potemkin-steps-1925 与 3.5 是同一文件同一秒（seek 3150），合并；清单 docs/phase0/chapters/3.5.md:49 |
| `godard-breathless-1960` | 筋疲力尽（让-吕克·戈达尔） | 代表作 | — | —（电影，无收藏机构）；清单 docs/phase0/chapters/3.5.md:54 |
| `keaton-general-cannon-1926` | 将军号（剧照）（巴斯特·基顿、克莱德·布鲁克曼） | 代表作、辨认 | 4.4 | （影片；Commons 公有领域文件）；commons:Buster_Keaton_with_a_cannon_in_The_General.jpg；4.4 清单拟影片帧 seek 2000；3.5 用同一场面的独立剧照（Commons 规则：有静帧优先用静帧），合并为一条；清单 docs/phase0/chapters/3.5.md:50 |
| `melies-trip-to-the-moon-1902` | 月球旅行记（剧照）（乔治·梅里爱） | 代表作、辨认 | — | （影片；Commons 公有领域文件）；commons:A_Trip_to_the_Moon_(Le_Voyage_dans_la_Lune).jpg；清单 docs/phase0/chapters/3.5.md:45 |
| `murnau-nosferatu-1922` | 诺斯费拉图（影片帧，seek=600 秒）（F. W. 穆瑙） | 代表作 | — | group murnau-nosferatu；（影片；Commons 公有领域文件）；commons:Nosferatu_(1922).webm；清单 docs/phase0/chapters/3.5.md:48 |
| `stahlarpke-caligari-poster-1920` | 《卡里加里博士的小屋》海报（埃里希·路德维希·施塔尔、奥托·阿尔普克） | 代表作 | — | Commons 文件（来源见文件页）；commons:1920_Erich_Ludwig_Stahl_und_Otto_Arpke_Plakat-Variante_zum_Horrorfilm_"Das_Cabinet_des_Dr._Caligari",_DECLA.jpg；清单 docs/phase0/chapters/3.5.md:47 |
| `wiene-caligari-cesare-1920` | 【原第二部分退役】卡里加里博士的小屋（剧照）（罗伯特·维内） | 代表作、辨认、封面 | — | group wiene-caligari；（影片；Commons 公有领域文件）；commons:Cabinet_caligari_1920.jpg；第二部分原定 Commons Cabinet_caligari_1920.jpg；第二部分对账时移出（2.2：Commons 媒体 429），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/3.5.md:46 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `ozu-tokyo-story-1953` | 东京物语 | 2.1 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `welles-citizen-kane-1941` | 公民凯恩 | 2.1 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `wong-in-the-mood-for-love-2000` | 花样年华 | 2.3 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 3.6

### 我是 owner 的作品（17 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-erechtheion-caryatids-bc421` | 伊瑞克提翁神庙女像柱廊（照片）（古希腊建筑） | 代表作 | — | 希腊 雅典卫城（实地）；commons:Porch_of_the_Caryatids,_Erechtheion,_Acropolis_of_Athens,_From_Southeast.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:46 |
| `anon-foguang-east-hall-857` | 佛光寺东大殿（照片）（唐代木构） | 代表作 | — | group anon-foguang；中国 山西五台（实地）；commons:Foguang_Temple_4.JPG；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:56 |
| `anon-horyuji-c7` | 法隆寺金堂与五重塔（照片）（飞鸟时代木构） | 代表作、辨认 | — | 日本 奈良（实地）；commons:Horyu-ji,_kondou_and_tou.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:57 |
| `anon-sainte-chapelle-upper-1248` | 圣礼拜堂上堂内景（照片）（哥特建筑） | 代表作、封面 | — | 法国 巴黎（实地）；commons:Interior_of_Saint-Chapelle_in_Paris.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:49 |
| `anon-taihedian-qing` | 太和殿（照片）（明清官式木构） | 代表作 | 4.5 | 中国 北京故宫（实地）；commons:Hall_of_Supreme_Harmony_2010.jpg；3.6 与 4.5 各拟一张太和殿照片，用途相近，合并为一条，owner 3.6 选图；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:58 |
| `baldus-notre-dame-1852` | 巴黎圣母院（照片）（爱德华·巴尔杜斯） | 代表作、辨认 | — | 克利夫兰艺术博物馆 1991.35（盐纸照片）；cma:1991.35；清单 docs/phase0/chapters/3.6.md:48 |
| `borromini-sant-ivo-1642` | 智慧圣依华堂（照片）（弗朗切斯科·博罗米尼） | 代表作 | — | 意大利 罗马（实地）；commons:Sant'Ivo_alla_Sapienza_-Rome.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:51 |
| `bramante-tempietto-1502` | 坦比哀多（照片）（多纳托·布拉曼特） | 代表作 | — | 意大利 罗马（实地）；commons:Tempietto_di_Bramante02783.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:50 |
| `gehry-guggenheim-bilbao-1997` | 毕尔巴鄂古根海姆博物馆（照片）（弗兰克·盖里） | 代表作 | — | 西班牙 毕尔巴鄂（实地）；commons:Museo_Guggenheim_--_2021_--_Bilbao,_Euskadi,_España.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:55 |
| `gropius-bauhaus-dessau-1925` | 德绍包豪斯校舍（照片）（瓦尔特·格罗皮乌斯） | 代表作 | — | 德国 德绍（实地）；commons:Bauhaus-Dessau_main_building.jpg；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:52 |
| `miesvanderrohe-barcelona-pavilion-1929` | 巴塞罗那德国馆（重建，照片）（密斯·凡·德·罗） | 代表作、辨认 | 4.5 | 西班牙 巴塞罗那（实地）；commons:The_Barcelona_Pavilion,_Barcelona,_2010.jpg；4.5 清单与 3.6 清单用的是同一个 Commons 文件，合并为一条；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:53 |
| `negre-chartres-portal-1857` | 沙特尔大教堂王者门右门（照片）（夏尔·内格尔） | 辨认 | — | 克利夫兰艺术博物馆 1992.11（凹版照相）；cma:1992.11；清单 docs/phase0/chapters/3.6.md:65 |
| `panini-pantheon-interior-1747` | 罗马万神殿内景（乔瓦尼·保罗·帕尼尼） | 代表作 | — | 克利夫兰艺术博物馆 1974.39（油画）；cma:1974.39；清单 docs/phase0/chapters/3.6.md:47 |
| `piranesi-pantheon-1761` | 罗马景观：万神殿（乔瓦尼·巴蒂斯塔·皮拉内西） | 辨认 | — | 克利夫兰艺术博物馆 1922.5（蚀刻）；cma:1922.5；清单 docs/phase0/chapters/3.6.md:64 |
| `robert-colonnade-st-peters-1769` | 教皇选举期间的圣彼得广场柱廊（于贝尔·罗贝尔） | 辨认 | — | 克利夫兰艺术博物馆 1976.97.1（油画）；cma:1976.97.1；清单 docs/phase0/chapters/3.6.md:66 |
| `stillman-parthenon-portico-1882` | 帕特农神庙西门廊（照片）（威廉·詹姆斯·斯蒂尔曼） | 代表作 | — | 克利夫兰艺术博物馆 1993.34（蛋白照片）；cma:1993.34；清单 docs/phase0/chapters/3.6.md:45 |
| `wright-fallingwater-1935` | 流水别墅（照片）（弗兰克·劳埃德·赖特） | 代表作 | 4.5 | 美国 宾夕法尼亚州（实地）；commons:Fallingwater_2007.jpg；3.6 与 4.5 各拟一张照片（Fallingwater_2007.jpg / Highsmith 照片），用途相同，合并为一条；owner 选图时优先 Highsmith（公有领域）；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/3.6.md:54 |

### 我只写 patch 的作品（0 件）


## 3.7

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-robe-a-la-francaise-1775` | `anon-robe-printed-cotton-1775` | 清单的 Rijksmuseum BK-15996 即 2.5 已入库的这一件，直接用 2.5 的记录 |

### 我是 owner 的作品（15 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-bustle-1880` | 裙撑（tournure）（佚名） | 代表作 | — | 荷兰国立博物馆 BK-1963-15；rijksid:200113644, rijksiiif:dfflB；清单 docs/phase0/chapters/3.7.md:51 |
| `anon-bustle-photo-1872` | 穿裙撑的三位女子与提花篮的女孩（照片）（佚名） | 辨认 | — | 荷兰国立博物馆 RP-F-F20463；rijksid:200360863, rijksiiif:NqbqD, rijksobj:RP-F-F20463；清单 docs/phase0/chapters/3.7.md:67 |
| `anon-empire-gown-1811` | 高腰长裙（帝政风格）（佚名） | 代表作 | — | 荷兰国立博物馆 BK-1983-44；rijksid:200115436, rijksiiif:Pgwob；清单 docs/phase0/chapters/3.7.md:49 |
| `anon-evening-dress-1920` | 红黑白丝绸晚装（佚名） | 代表作、辨认 | — | 荷兰国立博物馆 BK-1973-364；rijksid:200115551, rijksiiif:ApgYK；清单 docs/phase0/chapters/3.7.md:54 |
| `anon-gown-1840` | 尖腰长裙（佚名） | 代表作、辨认 | — | 荷兰国立博物馆 BK-1981-33；rijksid:200115441, rijksiiif:KLKIQ；清单 docs/phase0/chapters/3.7.md:50 |
| `anon-kimono-1905` | 未婚女子和服（振袖）（佚名） | 代表作、辨认 | — | 荷兰国立博物馆 AK-RAK-2009-3-1；rijksid:200514543, rijksiiif:xhxSZ；清单 docs/phase0/chapters/3.7.md:60 |
| `anon-qing-jifu-1796` | 吉服（半正式朝服）（佚名） | 代表作 | — | 克利夫兰艺术博物馆 1983.32；cma:1983.32；清单 docs/phase0/chapters/3.7.md:61 |
| `barbier-robe-du-soir-1913` | 《女士与时装杂志》时装版画：晚礼服（乔治·巴尔比耶） | 代表作 | 1.3 | 荷兰国立博物馆 RP-P-2009-1749；rijksid:200519415, rijksiiif:GBxAk, rijksobj:RP-P-2009-1749；清单 docs/phase0/chapters/3.7.md:53 |
| `dior-bar-1947` | "Bar" 套装（克里斯蒂安·迪奥） | 代表作 | 4.6 | 大都会艺术博物馆 C.I.58.34.30；metobj:81460；清单 docs/phase0/chapters/3.7.md:57 |
| `joles-crepe-dress-1930` | 双绉印花连衣裙（约勒斯公司） | 代表作 | — | 荷兰国立博物馆 BK-1984-75；rijksid:200115422, rijksiiif:SgDTV；清单 docs/phase0/chapters/3.7.md:55 |
| `kruysveldtdemare-dress-jacket-1952` | 连衣裙与上衣套装（卡塔琳娜·克勒伊斯费尔德-德马雷） | 代表作 | — | 荷兰国立博物馆 BK-1986-57；rijksid:200115387, rijksiiif:ksKSZ；清单 docs/phase0/chapters/3.7.md:58 |
| `pichenot-robe-charmeuse-1913` | 《女士与时装杂志》时装版画：白色缎纹绉连衣裙（罗贝尔·皮舍诺） | 辨认 | — | 荷兰国立博物馆 RP-P-2009-1751；rijksid:200519417, rijksiiif:EVHGy, rijksobj:RP-P-2009-1751；清单 docs/phase0/chapters/3.7.md:68 |
| `quant-mini-dress-1966` | 迷你裙（玛丽·匡特） | 代表作 | — | 维多利亚与艾伯特博物馆 T.86-1982；清单 docs/phase0/chapters/3.7.md:59 |
| `stapelveld-ensemble-1948` | 连衣裙与短上衣套装（斯塔佩尔费尔德夫人） | 代表作 | — | 荷兰国立博物馆 BK-1984-74；rijksid:200115423, rijksiiif:ScNdU；清单 docs/phase0/chapters/3.7.md:56 |
| `vanasch-wedding-dress-1908` | 羊腿袖婚纱（M. A. 范阿施） | 代表作 | — | 荷兰国立博物馆 BK-1984-122；rijksid:200115406, rijksiiif:wbTXX；清单 docs/phase0/chapters/3.7.md:52 |

### 我只写 patch 的作品（1 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `anon-robe-printed-cotton-1775` | 法式长袍（印花条纹面料） | 2.5 | 已入库 | 代表作、封面 | 写本章一条 note（代表作精讲） |

## 4.1

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `le-gray-great-wave-1857` | `legray-great-wave-sete-1857` | 清单的 Met 1976.646 即 2.2 已入库的这一件 |
| `prokudin-gorsky-alim-khan-1911` | `prokudingorsky-alim-khan-1911` | 3.3 与 4.1 各拟一个 Commons 文件（同一张三色合成照片），合并为一条 |

### 我是 owner 的作品（12 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `adams-tetons-snake-river-1942` | 提顿山与蛇河（安塞尔·亚当斯） | 代表作 | — | 美国国家档案馆 NARA（联邦委托作品，经 Commons）；commons:Adams_The_Tetons_and_the_Snake_River.jpg, commons:Adams_The_Tetons_and_the_Snake_River.jpg)；清单 docs/phase0/chapters/4.1.md:68 |
| `cameron-julia-jackson-1867` | 【原第二部分退役】朱莉娅·杰克逊（朱莉娅·玛格丽特·卡梅伦） | 代表作、辨认 | — | group cameron-julia-jackson；大都会艺术博物馆 Met（1996.99.2）；metimg:dt1121, metobj:267426；第二部分原定 Met 267426；第二部分对账时移出（2.2：Met web-large 474 px（< 500），需 Commons 镜像），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；沿用登记表原 id（原指 Met 267426）；CMA 2015.15 另建 cameron-julia-jackson-cma-1867，同 group cameron-julia-jackson；清单 docs/phase0/chapters/4.1.md:69 |
| `evans-allie-mae-burroughs-1936` | 艾莉·梅·伯勒斯（沃克·埃文斯） | 代表作、辨认 | 3.3 | 美国国会图书馆 FSA/OWI 收藏（Commons 镜像）；commons:Allie_Mae_Burroughs_print.jpg；清单 docs/phase0/chapters/4.1.md:72 |
| `frank-trolley-new-orleans-1955` | 新奥尔良电车（罗伯特·弗兰克） | 代表作 | — | Met（Met 标注非公有领域）；metobj:285923；清单 docs/phase0/chapters/4.1.md:77 |
| `lange-migrant-mother-1936` | 【原第二部分退役】移民母亲（多萝西娅·兰格） | 代表作、辨认 | 1.1、3.3 | group lange-migrant-mother；荷兰国立博物馆 RP-F-F17668（明胶银盐照片）；rijksid:200321143, rijksiiif:VzFXe, rijksobj:RP-F-F17668；第二部分原定 Commons Lange-MigrantMother02.jpg；第二部分对账时移出（2.1：Commons 429，未入库），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；1.1、3.3 清单用 Rijksmuseum RP-F-F17668，4.1 用 Commons LoC 扫描；同一底片，合并为一条，owner 选图（Rijksmuseum 可访问）；清单 docs/phase0/chapters/4.1.md:62 |
| `lange-migrant-mother-8b29523-1936` | 移民母亲（同组，另一张）（多萝西娅·兰格） | 辨认 | — | group lange-migrant-mother；LoC（fsa.8b29523，经 Commons）；commons:Migrant_Mother,_alternative_version_(LOC_fsa.8b29523).jpg, commons:Migrant_Mother,_alternative_version_(LOC_fsa.8b29523).jpg)；清单 docs/phase0/chapters/4.1.md:64 |
| `lange-migrant-mother-8b29525-1936` | 移民母亲（同组，较远一张）（多萝西娅·兰格） | 代表作、辨认 | — | group lange-migrant-mother；LoC（fsa.8b29525，经 Commons）；commons:Migrant_Mother_sequence_by_Dorothea_Lange,_8b29525u.jpg, commons:Migrant_Mother_sequence_by_Dorothea_Lange,_8b29525u.jpg)；清单 docs/phase0/chapters/4.1.md:63 |
| `lange-migrant-mother-8b29527-1936` | 移民母亲（同组，哺乳一张）（多萝西娅·兰格） | 辨认 | — | group lange-migrant-mother；LoC（fsa.8b29527，经 Commons）；commons:Migrant_Mother,_alternative_version_(LOC_fsa.8b29527).jpg, commons:Migrant_Mother,_alternative_version_(LOC_fsa.8b29527).jpg)；清单 docs/phase0/chapters/4.1.md:65 |
| `laserlicht-focal-length-comparison-2025` | 焦段对比：61 mm 与 135 mm（Laserlicht（Commons 用户）） | 代表作、辨认 | — | —（Commons 自拍作品；德国斯特滕）；commons:Brennweitenvergleich_Weingeist_Stetten.jpg, commons:Brennweitenvergleich_Weingeist_Stetten.jpg)；清单 docs/phase0/chapters/4.1.md:67 |
| `muybridge-horse-in-motion-1878` | 【原第二部分退役】运动中的马（埃德沃德·迈布里奇） | 代表作 | — | LoC（经 Commons）；commons:The_Horse_in_Motion_high_res.jpg, commons:The_Horse_in_Motion_high_res.jpg)；第二部分原定 Commons The_Horse_in_Motion_high_res.jpg；第二部分对账时移出（2.8：Commons 429（display 1280 曾 200，其余两档未测）），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/4.1.md:66 |
| `osullivan-canyon-de-chelly-1873` | 谢伊峡谷源头俯瞰（蒂莫西·奥沙利文） | 代表作 | — | Met（2015.778.38）；metimg:dp-2597-221, metobj:700114；清单 docs/phase0/chapters/4.1.md:71 |
| `watkins-sentinel-dome-1865` | 从哨兵穹顶看优胜美地（卡尔顿·沃特金斯） | 代表作、辨认 | — | Met（1989.1084.1–.3）；metimg:dt6342, metobj:689997；清单 docs/phase0/chapters/4.1.md:70 |

### 我只写 patch 的作品（4 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `legray-great-wave-sete-1857` | 大浪，塞特 | 2.2 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `prokudingorsky-alim-khan-1911` | 布哈拉埃米尔阿利姆汗 | 3.3 | 待 owner 生产（原第二部分退役） | 代表作、辨认 | 写本章一条 note（代表作精讲） |
| `rothstein-dust-storm-1936` | 沙尘暴中的农夫，俄克拉何马州锡马龙县 | 3.3 | 待 owner 生产（原第二部分退役） | 代表作 | 写本章一条 note（代表作精讲） |
| `stieglitz-steerage-1907` | 统舱 | 2.1 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 4.2

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `anon-boscoreale-cubiculum-50bce` | `anon-boscoreale-cubiculum-bc50` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `anon-feast-of-sada-1525` | `sultanmuhammad-feast-of-sada-1525` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `giovanni-di-paolo-creation-1445` | `giovannidipaolo-creation-1445` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `van-eyck-crucifixion-last-judgment-1436` | `vaneyck-crucifixion-last-judgment-1436` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `van-gogh-self-portrait-1887` | `vangogh-self-portrait-1887` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |

### 我是 owner 的作品（10 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-boscoreale-cubiculum-bc50` | 博斯科雷亚莱别墅卧室（佚名（古罗马）） | 代表作 | — | Met（03.14.13a–g）；整间房，约 2.65 × 3.34 × 5.83 m；metimg:dp143704, metobj:247017；清单 docs/phase0/chapters/4.2.md:66 |
| `bonheur-horse-fair-1852` | 马市（罗莎·博纳尔） | 代表作、辨认 | 5.1 | Met（87.25）；244.5 × 506.7 cm；metimg:dp-23550-001, metobj:435702；清单 docs/phase0/chapters/4.2.md:70 |
| `duccio-madonna-child-1290` | 圣母子（杜乔） | 代表作 | — | Met（2004.442）；含原装画框高 27.9 cm；metimg:dp142735, metobj:438754；清单 docs/phase0/chapters/4.2.md:62 |
| `giovannidipaolo-creation-1445` | 创世与逐出乐园（乔瓦尼·迪·保罗） | 代表作、辨认 | — | Met（1975.1.31，Lehman 收藏）；46.4 × 52.1 cm；metimg:dp-40104-001, metobj:458971；清单 docs/phase0/chapters/4.2.md:63 |
| `hilliard-young-man-1588` | 青年像（可能为埃塞克斯伯爵罗伯特·德弗罗）（尼古拉斯·希利亚德） | 代表作、辨认 | 5.1 | Met（35.89.4）；椭圆 40 × 33 mm；metimg:dp327706, metobj:436649；清单 docs/phase0/chapters/4.2.md:69 |
| `homer-natural-bridge-1901` | 百慕大天然桥（温斯洛·霍默） | 代表作、辨认 | — | Met（10.228.12）；36.7 × 53.3 cm；metimg:dp-21452-001, metobj:11129；清单 docs/phase0/chapters/4.2.md:67 |
| `leonardo-adoration-magi-1481` | 三王来拜（未完成）（列奥纳多·达·芬奇） | 代表作、辨认 | — | 乌菲兹美术馆 Uffizi（经 Commons，Google Art Project 图）；commons:Leonardo_da_Vinci_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg, commons:Leonardo_da_Vinci_-_Adorazione_dei_Magi_-_Google_Art_Project.jpg)；清单 docs/phase0/chapters/4.2.md:74 |
| `sultanmuhammad-feast-of-sada-1525` | 萨达节（《列王纪》第 22v 页）（传为苏丹·穆罕默德） | 代表作 | — | Met（1970.301.2）；画面 24.1 × 23 cm，书页 47 × 31.8 cm；metimg:dp107689, metobj:452111；清单 docs/phase0/chapters/4.2.md:68 |
| `vaneyck-crucifixion-last-judgment-1436` | 耶稣受难；最后的审判（扬·凡·艾克） | 代表作 | — | Met（33.92ab）；每扇 56.5 × 19.7 cm；metimg:lc-33_92ab-primary_temp, metobj:436282；清单 docs/phase0/chapters/4.2.md:64 |
| `vangogh-self-portrait-1887` | 自画像（文森特·凡·高） | 代表作 | — | Rijksmuseum（SK-A-3262）；42 × 34 cm；rijksid:200109794, rijksiiif:bTpft, rijksobj:SK-A-3262；清单 docs/phase0/chapters/4.2.md:72 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `rembrandt-jewish-bride-1665` | 以撒与利百加（犹太新娘） | 2.6 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `rembrandt-night-watch-1642` | 夜巡 | 2.2 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `seurat-circus-sideshow-1887` | 马戏团游行 | 2.5 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 4.3

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `bradley-chap-book-blue-lady-1894` | `bradley-chapbook-blue-lady-1894` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `du-bois-acres-of-land-1900` | `dubois-acres-of-land-1900` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `toulouse-lautrec-moulin-rouge-1891` | `toulouselautrec-moulin-rouge-1891` | 4.3 清单拟 Met 333990（web-large 仅 394 px，不合规）；2.7 记录已改用 Rijksmuseum 同版另一印本，直接用它 |

### 我是 owner 的作品（7 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `behrens-aeg-metallfadenlampe-1907` | AEG 金属丝灯泡海报（彼得·贝伦斯） | 代表作 | — | Commons（原件馆藏阶段 1 补）；commons:1907_Peter_Behrens_Plakat_AEG-Metallfadenlampe.jpg, commons:1907_Peter_Behrens_Plakat_AEG-Metallfadenlampe.jpg)；清单 docs/phase0/chapters/4.3.md:60 |
| `bradley-chapbook-blue-lady-1894` | 【原第二部分退役】《书本》杂志海报（蓝衣女子）（威尔·布拉德利） | 代表作 | — | Commons（Google Art Project 图）；原件馆藏阶段 1 按文件页补；commons:William_Henry_Bradley_-_The_Blue_Lady,_poster_for_The_Chap-Book_-_Google_Art_Project.jpg, commons:William_Henry_Bradley_-_The_Blue_Lady,_poster_for_The_Chap-Book_-_Google_Art_Project.jpg)；第二部分原定 建议 Commons William_Henry_Bradley_-_The_Blue_Lady,_poster_for_The_Chap-Book_-_Google_Art_Project.jpg（4.3 已核）；2.1 原用 ids.si.edu，项目 UA 被 403；第二部分对账时移出（2.1：Commons 429，未入库），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/4.3.md:57 |
| `dubois-acres-of-land-1900` | 佐治亚州黑人拥有的土地面积（W. E. B. 杜波依斯） | 代表作、辨认 | — | LoC（LCCN 2013650438，经 Commons）；commons:The_Georgia_Negro_LCCN2013650438.jpg, commons:The_Georgia_Negro_LCCN2013650438.jpg)；清单 docs/phase0/chapters/4.3.md:64 |
| `dux-see-america-1937` | "看看美国"旅游海报（亚历山大·达克斯） | 代表作 | — | LoC（WPA 联邦作品，经 Commons）；commons:See_America,_WPA_poster,_ca._1937.jpg, commons:See_America,_WPA_poster,_ca._1937.jpg)；清单 docs/phase0/chapters/4.3.md:59 |
| `minard-carte-figurative-1869` | 1812–13 年俄国战役法军兵力递减图（夏尔·约瑟夫·米纳尔） | 代表作、辨认 | — | 法国国家图书馆 BnF Gallica（btv1b52504201x，经 Commons）；commons:Carte_figurative_des_pertes_successives_en_hommes_de_l'armée_française_dans_la_Campagne_de_Russie_1812-13.jpg, commons:Carte_figurative_des_pertes_successives_en_hommes_de_l'armée_française_dans_la_Campagne_de_Russie_1812-13.jpg)；清单 docs/phase0/chapters/4.3.md:63 |
| `nightingale-causes-of-mortality-1858` | 东方战场军队死亡原因图（玫瑰图）（弗洛伦斯·南丁格尔） | 代表作 | — | David Rumsey 地图收藏（图号 10563.002，经 Internet Archive → Commons）；commons:Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._(IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002).jpg, commons:Diagram_of_the_Causes_of_Mortality_in_the_Army_in_the_East._(IA_dr_diagram-of-the-causes-of-mortality-in-the-army-in-the-east-10563002).jpg)；清单 docs/phase0/chapters/4.3.md:65 |
| `rand-ibm-logo-1972` | IBM 八条纹标志（保罗·兰德） | 代表作 | — | IBM（企业标志，商标与版权均在保护期）；清单 docs/phase0/chapters/4.3.md:66 |

### 我只写 patch 的作品（4 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `colonna-hypnerotomachia-1499` | 寻爱绮梦 | 2.7 | 已入库 | 代表作、辨认 | 写本章一条 note（代表作精讲） |
| `lissitzky-red-wedge-1919` | 以红楔子打白军 | 2.4 | 已入库 | 代表作、辨认 | 写本章一条 note（代表作精讲） |
| `morris-well-worlds-end-1896` | 世界尽头的井 | 2.7 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `toulouselautrec-moulin-rouge-1891` | 红磨坊：拉古吕 | 2.7 | 已入库 | 代表作、辨认 | 写本章一条 note（代表作精讲） |

## 4.4

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `eisenstein-potemkin-steps-1925` | `eisenstein-potemkin-steps-high-1925` | 4.4 的 eisenstein-potemkin-steps-1925 与 3.5 是同一文件同一秒（seek 3150），合并 |
| `wiene-caligari-1920` | `wiene-caligari-set-1920` | 4.4 清单的影片帧（seek 3300）与 2.4 的 wiene-caligari-asylum-1920（另一秒数）不是同一张图：另建记录，同 group wiene-caligari |

### 我是 owner 的作品（10 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `eisenstein-potemkin-baby-1925` | 战舰波将金号（第 3250 秒，婴儿车中的婴儿）（谢尔盖·爱森斯坦） | 代表作、辨认 | — | group eisenstein-potemkin；—（影片，Commons 公有领域视频文件取帧）；commons:Battleship_Potemkin_(1925).webm, commons:Battleship_Potemkin_(1925).webm)；清单 docs/phase0/chapters/4.4.md:59 |
| `eisenstein-potemkin-mother-1925` | 【原第二部分退役】战舰波将金号（第 3050 秒，母亲抱孩子）（谢尔盖·爱森斯坦） | 代表作 | — | group eisenstein-potemkin；—（影片，Commons 公有领域视频文件取帧）；commons:Battleship_Potemkin_(1925).webm, commons:Battleship_Potemkin_(1925).webm)；第二部分原定 Commons Battleship_Potemkin_(1925).webm seek 3050；第二部分对账时移出（2.8：Commons 影片帧 429（seek 3150 的 960 档曾 200）），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/4.4.md:58 |
| `murnau-nosferatu-field-1922` | 诺斯费拉图（第 5020 秒，原野中的小人影）（F. W. 茂瑙） | 代表作、辨认 | — | group murnau-nosferatu；—（影片，Commons 公有领域视频文件取帧）；commons:Nosferatu_(1922).webm, commons:Nosferatu_(1922).webm)；清单 docs/phase0/chapters/4.4.md:60 |
| `murnau-nosferatu-window-1922` | 诺斯费拉图（第 5060 秒，窗格后的奥尔洛克）（F. W. 茂瑙） | 代表作 | — | group murnau-nosferatu；—（影片，Commons 公有领域视频文件取帧）；commons:Nosferatu_(1922).webm, commons:Nosferatu_(1922).webm)；清单 docs/phase0/chapters/4.4.md:61 |
| `murnau-sunrise-marsh-1927` | 日出（第 1000 秒，月下沼泽）（F. W. 茂瑙） | 代表作 | — | —（影片，Commons 公有领域视频文件取帧）；commons:Sunrise_-_A_Song_of_Two_Humans_(1927).webm, commons:Sunrise_-_A_Song_of_Two_Humans_(1927).webm)；清单 docs/phase0/chapters/4.4.md:63 |
| `porter-great-train-robbery-1903` | 火车大劫案（第 120 秒画面）（埃德温·S. 波特） | 代表作 | — | group porter-great-train-robbery；—（影片，Commons 公有领域视频文件取帧）；commons:The_Great_Train_Robbery_(1903).webm, commons:The_Great_Train_Robbery_(1903).webm)；清单 docs/phase0/chapters/4.4.md:55 |
| `porter-great-train-robbery-final-1903` | 火车大劫案（片尾单镜头：劫匪朝观众开枪）（埃德温·S. 波特） | 代表作、辨认 | — | group porter-great-train-robbery；—（影片，Commons 公有领域视频文件取帧）；commons:Edwin_Stanton_Porter_The_Great_Train_Robbery_(1903)_-_Final_Scene.webm, commons:Edwin_Stanton_Porter_The_Great_Train_Robbery_(1903)_-_Final_Scene.webm)；清单 docs/phase0/chapters/4.4.md:56 |
| `tati-playtime-1967` | 玩乐时间（雅克·塔蒂） | 代表作 | — | —（Janus Films 页面）；清单 docs/phase0/chapters/4.4.md:68 |
| `vertov-man-movie-camera-street-1929` | 持摄影机的人（第 3950 秒，街道鸟瞰）（吉加·维尔托夫） | 代表作、辨认 | — | —（影片，Commons 公有领域视频文件取帧）；commons:Man_With_A_Movie_Camera_(Dziga_Vertov,_1929).webm, commons:Man_With_A_Movie_Camera_(Dziga_Vertov,_1929).webm)；清单 docs/phase0/chapters/4.4.md:65 |
| `wiene-caligari-set-1920` | 卡里加里博士的小屋（第 3300 秒，彩绘布景与圈入）（罗伯特·维内） | 代表作 | — | group wiene-caligari；—（影片，Commons 公有领域视频文件取帧）；commons:The_Cabinet_of_Dr._Caligari_(1920).webm, commons:The_Cabinet_of_Dr._Caligari_(1920).webm)；4.4 清单的影片帧（seek 3300）与 2.4 的 wiene-caligari-asylum-1920（另一秒数）不是同一张图：另建记录，同 group wiene-caligari；清单 docs/phase0/chapters/4.4.md:62 |

### 我只写 patch 的作品（4 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `eisenstein-potemkin-steps-high-1925` | 战舰波将金号（影片帧，敖德萨阶梯，seek=3150 秒） | 3.5 | 待 owner 生产（原第二部分退役） | 代表作 | 写本章一条 note（代表作精讲） |
| `keaton-general-cannon-1926` | 将军号（剧照） | 3.5 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |
| `ozu-tokyo-story-1953` | 东京物语 | 2.1 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `wong-in-the-mood-for-love-2000` | 花样年华 | 2.3 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 4.5

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `bergmann-church-of-light-2006` | `ando-church-of-light-1989` | 4.5 清单拟嵌入 Commons 室内照片；2.2 已把该建筑定为 copyrighted + link_only（建筑师在世、室内照片），沿用 2.2 的判断，只写 patch |
| `chang-katsura-villa-2008` | `anon-katsura-villa-c17` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `gisling-hall-supreme-harmony-2008` | `anon-taihedian-qing` | 3.6 与 4.5 各拟一张太和殿照片，用途相近，合并为一条，owner 3.6 选图 |
| `highsmith-fallingwater-2007` | `wright-fallingwater-1935` | 3.6 与 4.5 各拟一张照片（Fallingwater_2007.jpg / Highsmith 照片），用途相同，合并为一条；owner 选图时优先 Highsmith（公有领域） |
| `lemay-pantheon-exterior-2019` | `anon-pantheon-exterior-118` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `lowagie-pantheon-light-2014` | `anon-pantheon-lightspot-118` | 即 2.2 的光斑记录（现为 link_only；Commons 恢复后 owner 改回嵌入 Lowagie 照片） |
| `meltzer-guggenheim-skylight-2019` | `wright-guggenheim-skylight-1959` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `pomeroy-barcelona-pavilion-2010` | `miesvanderrohe-barcelona-pavilion-1929` | 4.5 清单与 3.6 清单用的是同一个 Commons 文件，合并为一条 |
| `praefcke-kimbell-galleries-2009` | `kahn-kimbell-galleries-1972` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `taber-chartres-nave-2019` | `anon-chartres-nave-1194` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `zhang-salk-courtyard-2018` | `kahn-salk-court-1965` | 4.5 清单拟另一张 Commons 中庭照片；2.6 记录（Highsmith 中庭照片）是同一中庭同一朝向，本章不需另建，直接用 2.6 的记录 |
| `zuckerman-guggenheim-ramp-1995` | `wright-guggenheim-ramp-1959` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |

### 我是 owner 的作品（6 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-chartres-nave-1194` | 沙特尔主教堂中殿（清洗修复后）（中世纪匠师（哥特式）） | 代表作、辨认 | — | 法国 沙特尔；commons:Cleaned_and_restored_Nave_Chartres_Cathedral.jpg, commons:Cleaned_and_restored_Nave_Chartres_Cathedral.jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:63 |
| `anon-katsura-villa-c17` | 桂离宫（春）（江户时代宫家营造） | 代表作 | — | 日本 京都；commons:Katsura_Imperial_Villa_in_Spring.jpg, commons:Katsura_Imperial_Villa_in_Spring.jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:72 |
| `anon-pantheon-exterior-118` | 万神庙（外观，自圆亭广场）（古罗马（哈德良时期）） | 代表作 | 5.3 | group anon-pantheon；意大利 罗马；commons:Pantheon,_Roma,_LZ,_IT.jpg, commons:Pantheon,_Roma,_LZ,_IT.jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:61 |
| `kahn-kimbell-galleries-1972` | 金贝尔美术馆展厅（路易斯·康） | 代表作、辨认 | — | 美国 得克萨斯州 沃斯堡；commons:Kimbell_Art_Museum_Fort_Worth_galleries_1.jpg, commons:Kimbell_Art_Museum_Fort_Worth_galleries_1.jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:69 |
| `wright-guggenheim-ramp-1959` | 古根海姆美术馆（螺旋坡道）（弗兰克·劳埃德·赖特） | 代表作、辨认 | — | group wright-guggenheim；美国 纽约；commons:Frank_Lloyd_Wright_-_New_York,_NY_-_Solomon_R._Guggenheim_Museum_(R).jpg, commons:Frank_Lloyd_Wright_-_New_York,_NY_-_Solomon_R._Guggenheim_Museum_(R).jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:64 |
| `wright-guggenheim-skylight-1959` | 古根海姆美术馆（仰拍天窗）（弗兰克·劳埃德·赖特） | 代表作、辨认 | — | group wright-guggenheim；美国 纽约；commons:Solomon_R._Guggenheim_Museum_skylight.jpg, commons:Solomon_R._Guggenheim_Museum_skylight.jpg)；建筑年代待补权威出处；id 年代段暂定，owner 定 date.start 后若不同，报总控改 id；清单 docs/phase0/chapters/4.5.md:65 |

### 我只写 patch 的作品（6 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `ando-church-of-light-1989` | 光之教会（茨木春日丘教会） | 2.2 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `anon-pantheon-lightspot-118` | 万神殿 | 2.2 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `anon-taihedian-qing` | 太和殿（照片） | 3.6 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |
| `kahn-salk-court-1965` | 萨尔克生物研究所 | 2.6 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `miesvanderrohe-barcelona-pavilion-1929` | 巴塞罗那德国馆（重建，照片） | 3.6 | 待 owner 生产 | 代表作、辨认 | 写本章一条 note（代表作精讲） |
| `wright-fallingwater-1935` | 流水别墅（照片） | 3.6 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |

## 4.6

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `gazette-du-bon-ton-eros-1924` | `anon-gazette-bon-ton-eros-1924` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |

### 我是 owner 的作品（10 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `anon-dress-1795` | 连衣裙（佚名） | 代表作、辨认 | — | Met Costume Institute（C.I.37.46.1）；metimg:dp101986, metobj:82284；清单 docs/phase0/chapters/4.6.md:64 |
| `anon-gazette-bon-ton-eros-1924` | 《高雅品味报》1924 年第 9 期第 51 图：爱神（沃斯晚装与外套）（佚名插画家（Rijksmuseum 记为 anonymous）） | 代表作、辨认 | — | Rijksmuseum（RP-P-2009-1815）；24.6 × 19.1 cm；rijksid:200519479, rijksiiif:NDaag, rijksobj:RP-P-2009-1815；清单 docs/phase0/chapters/4.6.md:71 |
| `anon-habit-a-la-disposition-1780` | "按位刺绣"男装上衣面料（佚名（法国）） | 代表作 | — | Met Costume Institute（1998.191a–d）；metimg:1998.191a_f, metobj:80608；清单 docs/phase0/chapters/4.6.md:67 |
| `anon-kimono-plum-1850` | 梅树纹和服（佚名（日本）） | 代表作、辨认 | — | Met（1976.281）；157.5 × 124.5 cm；metimg:dp-22456-001, metobj:45385；清单 docs/phase0/chapters/4.6.md:68 |
| `anon-robe-a-la-francaise-1760` | 法式长袍（佚名（法国）） | 代表作、辨认 | — | Met Costume Institute（2009.300.914a, b）；metimg:67.269.1a-b_front_cp4, metobj:159498；清单 docs/phase0/chapters/4.6.md:62 |
| `fortuny-delphos-1920` | "德尔斐"褶裥长裙（福图尼） | 代表作 | — | Met Costume Institute（2005.328；Met 标注非公有领域）；metobj:123027；清单 docs/phase0/chapters/4.6.md:73 |
| `grapanche-dinner-dress-1884` | 晚宴礼服（格拉庞什夫人） | 代表作 | — | Met Costume Institute（C.I.63.23.3a, b）；metimg:dt200601, metobj:82880；清单 docs/phase0/chapters/4.6.md:65 |
| `sargent-madame-x-1883` | X 夫人（维尔吉妮·戈特罗）（约翰·辛格·萨金特） | 代表作 | — | Met（16.53）；208.6 × 109.9 cm；metimg:dp-29006-001, metobj:12127；清单 docs/phase0/chapters/4.6.md:70 |
| `worcester-corset-1880` | 紧身胸衣（伍斯特紧身胸衣公司） | 代表作 | — | Met Costume Institute（2009.300.3110a, b）；metimg:50.105.43_cp4, metobj:158012；清单 docs/phase0/chapters/4.6.md:66 |
| `worth-evening-dress-1892` | 晚礼服（沃斯时装屋） | 代表作、辨认 | — | Met Costume Institute（2009.300.2740a, b）；metimg:44.90.1a-b_front_cp4, metobj:157601；清单 docs/phase0/chapters/4.6.md:63 |

### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `anon-dragon-robe-1700` | 龙袍 | 2.4 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |
| `dior-bar-1947` | "Bar" 套装 | 3.7 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |

## 4.7

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `cui-bo-magpies-hare-1061` | `cuibai-magpies-hare-1061` | 3.2 拟台北故宫 IIIF，4.7 拟 Commons 文件；同一件，合并为一条（作者通行拼写 Cui Bai） |
| `fan-kuan-travelers-1000` | `fankuan-travelers-song` | 3.2 拟台北故宫 IIIF，4.7 拟 Commons Google Art Project 文件；同一件，合并为一条，owner 选图 |
| `guo-xi-early-spring-1072` | `guoxi-early-spring-1072` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `guo-xi-old-trees-1080` | `guoxi-old-trees-1080` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `han-gan-night-shining-white-750` | `hangan-night-shining-white-750` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `huaisu-autobiography-777` | `huaisu-zixu-777` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `huang-gongwang-fuchun-1350` | `huanggongwang-fuchun-1350` | 画上自题至正十年（1350），按 schema 1.2.1"有纪年用纪年"，旧 id huanggongwang-fuchun-yuan 作废 |
| `huang-tingjian-lian-po-1095` | `huangtingjian-lianpo-1095` | 即第二部分已入库的记录（owner 2.5） |
| `li-tang-whispering-pines-1124` | `litang-whispering-pines-1124` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `ma-yuan-scholar-waterfall-1200` | `mayuan-scholar-waterfall-c13` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `ni-zan-rongxi-studio-1372` | `nizan-rongxi-1372` | 1.4 拟台北故宫 IIIF，4.7 拟 Commons 文件；同一件，合并为一条 |
| `zhao-mengfu-autumn-colors-1295` | `zhaomengfu-autumn-colors-scroll-1295` | 4.7 要讲读手卷全卷（引首—本幅—拖尾），与 2.4 记录（只含画心）不是同一张图：另建记录，同 group zhaomengfu-autumn-colors |

### 我是 owner 的作品（9 件，写完整记录）

| id | 作品 | 本章用在 | 其他使用章 | 提示 |
| --- | --- | --- | --- | --- |
| `fankuan-travelers-song` | 【原第二部分退役】溪山行旅图（轴）（范宽） | 代表作、辨认 | 3.2 | 台北故宫博物院；npm:1195, npmfile:K2A000826N000000000PAA；第二部分原定 台北故宫 IIIF K2A%2FK2A000826N000000000PAA（Detail/1195）；第二部分对账时移出（2.1：台北故宫连接重置，未入库），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；3.2 拟台北故宫 IIIF，4.7 拟 Commons Google Art Project 文件；同一件，合并为一条，owner 选图；清单 docs/phase0/chapters/4.7.md:63 |
| `guoxi-early-spring-1072` | 【原第二部分退役】早春圖 軸（郭熙） | 代表作、辨认 | — | 台北故宫（故畫000053）；絹本，158.3 × 108.1 cm；commons:Guo_Xi_-_Early_Spring_(large).jpg, commons:Guo_Xi_-_Early_Spring_(large).jpg)；[台北故宫详情页](https:, npm:47；第二部分原定 台北故宫 IIIF K2A%2FK2A000053N000000000PAA（Detail/47）；第二部分对账时移出（2.2：台北故宫 IIIF 连接重置），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；清单 docs/phase0/chapters/4.7.md:64 |
| `guoxi-old-trees-1080` | 窠石平遠圖（Met 英文名直译："古木平远"）（郭熙（传）） | 代表作 | — | Met（1981.276）；绢本设色，画心 35.6 × 104.4 cm；metimg:dp167812_crd, metobj:39668；清单 docs/phase0/chapters/4.7.md:72 |
| `hangan-night-shining-white-750` | 照夜白圖（韓幹） | 代表作 | — | Met（1977.78）；画心 30.8 × 34 cm，连装裱全卷长 11.4 m；metimg:dp153705, metobj:39901；清单 docs/phase0/chapters/4.7.md:70 |
| `huanggongwang-fuchun-1350` | 【原第二部分退役】富春山居图（无用师卷）（黄公望） | 代表作、辨认 | 3.2 | 台北故宫博物院；npm:1194, npmfile:K2A001016N000000000SDAAA；第二部分原定 台北故宫 IIIF K2A%2FK2A001016N000000000PAD，region pct:0,0,100,88（Detail/1194）；第二部分对账时移出（2.6：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；画上自题至正十年（1350），按 schema 1.2.1"有纪年用纪年"，旧 id huanggongwang-fuchun-yuan 作废；清单 docs/phase0/chapters/4.7.md:66 |
| `litang-whispering-pines-1124` | 萬壑松風圖 軸（李唐） | 代表作 | — | 台北故宫（故畫000896）；絹本，188.7 × 139.8 cm；commons:Li_Tang_-_Wind_in_Pines_Among_a_Myriad_Valleys.jpg, commons:Li_Tang_-_Wind_in_Pines_Among_a_Myriad_Valleys.jpg)；[台北故宫详情页](https:, npm:33；清单 docs/phase0/chapters/4.7.md:65 |
| `mayuan-scholar-waterfall-c13` | 高士观瀑（Met 英文名直译）（馬遠） | 代表作 | — | Met（1973.120.9）；册页，绢本设色，25.1 × 26 cm；metimg:dp154090, metobj:40086；清单 docs/phase0/chapters/4.7.md:73 |
| `nizan-rongxi-1372` | 【原第二部分退役】容膝斋图（轴）（倪瓒） | 代表作、辨认 | 1.4 | 台北故宫博物院；npm:610, npmfile:K2A000299N000000000PAA；第二部分原定 台北故宫 IIIF K2A%2FK2A000299N000000000PAA（Detail/610）；第二部分对账时移出（2.6：台北故宫断连），改由本条 owner 持有；生产时若图源仍不可核，换成登记表现有作品并报总控；1.4 拟台北故宫 IIIF，4.7 拟 Commons 文件；同一件，合并为一条；清单 docs/phase0/chapters/4.7.md:68 |
| `zhaomengfu-autumn-colors-scroll-1295` | 鵲華秋色 卷（趙孟頫） | 代表作 | — | group zhaomengfu-autumn-colors；台北故宫（故畫001011）；紙本，引首 28.2 × 99.6 cm，本幅 28.4 × 93.2 cm，拖尾 28.4 × 320.2 cm；commons:2_Zhao_Mengfu_Autumn_Colors_on_the_Qiao_and_Hua_Mountains_Handscroll,_ink_and_colors_on_paper,_28.4_x_93.2_cm_National_Palace_Museum,_Taipei..jpg, commons:2_Zhao_Mengfu_Autumn_Colors_on_the_Qiao_and_Hua_Mountains_Handscroll,_ink_and_colors_on_paper,_28.4_x_93.2_cm_National_Palace_Museum,_Taipei..jpg)；[台北故宫详情页](https:, npm:909；4.7 要讲读手卷全卷（引首—本幅—拖尾），与 2.4 记录（只含画心）不是同一张图：另建记录，同 group zhaomengfu-autumn-colors；清单 docs/phase0/chapters/4.7.md:67 |

### 我只写 patch 的作品（3 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `cuibai-magpies-hare-1061` | 双喜图（轴） | 3.2 | 待 owner 生产 | 代表作 | 写本章一条 note（代表作精讲） |
| `huaisu-zixu-777` | 自叙帖（局部） | 3.2 | 待 owner 生产（原第二部分退役） | 备选 | 只在图例/练习引用；需要标注时才写 note |
| `huangtingjian-lianpo-1095` | 廉颇蔺相如列传 | 2.5 | 已入库 | 代表作 | 写本章一条 note（代表作精讲） |

## 5.1

### 我是 owner 的作品（0 件，写完整记录）


### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `bonheur-horse-fair-1852` | 马市 | 4.2 | 待 owner 生产 | worklink | 只用 `{{worklink}}`，不写 patch |
| `hilliard-young-man-1588` | 青年像（可能为埃塞克斯伯爵罗伯特·德弗罗） | 4.2 | 待 owner 生产 | worklink | 只用 `{{worklink}}`，不写 patch |

## 5.2

本章清单没有引用作品。

## 5.3

### 要替换的 id

| 清单里的旧 id | 改用 | 说明 |
| --- | --- | --- |
| `lemay-pantheon-exterior-2019` | `anon-pantheon-exterior-118` | 按 schema 1.2.1 规范化（作者段去空格连字符；建筑不用摄影者名；年代段按 date；公元前写 bc） |
| `lowagie-pantheon-light-2014` | `anon-pantheon-lightspot-118` | 即 2.2 的光斑记录（现为 link_only；Commons 恢复后 owner 改回嵌入 Lowagie 照片） |

### 我是 owner 的作品（0 件，写完整记录）


### 我只写 patch 的作品（2 件）

| id | 作品 | owner | 状态 | 本章用在 | 本章要做什么 |
| --- | --- | --- | --- | --- | --- |
| `anon-pantheon-exterior-118` | 万神庙（外观，自圆亭广场） | 4.5 | 待 owner 生产 | worklink | 只用 `{{worklink}}`，不写 patch |
| `anon-pantheon-lightspot-118` | 万神殿 | 2.2 | 已入库 | worklink | 只用 `{{worklink}}`，不写 patch |

## 5.4

本章清单没有引用作品。

## 5.5

本章清单没有引用作品。

