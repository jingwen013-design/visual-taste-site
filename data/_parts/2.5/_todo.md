# 2.5 线条与节奏 · 待处理事项（2026-11-25）

## 当日来源站状态

- [站点] upload.wikimedia.org：脚本请求三档缩略图连续返回 429（按规则停 60 秒重试仍 429），已停止访问 Wikimedia 全站（含 Commons API）。之前 Commons API 的 imageinfo 查询成功过一次，数据见下文各条，但图片三档未能请求到 200，因此相关作品不入库。
- [站点] digitalarchive.npm.gov.tw / iiifod.npm.gov.tw：manifest 请求连接被重置（ConnectionResetError），停 60 秒重试仍被重置，已停止访问台北故宫。三件台北故宫书法的 display 档本次未能复测。
- [站点] Met API 曾短暂返回 Incapsula 校验页，停 60 秒后恢复，之后的 Met 请求全部 200。

## 未入库的登记表作品（owner 为 2.5，均未写记录）

- [作品] huangtingjian-songfengge-song（松风阁诗）：台北故宫当日断连，未复测，未入库。**2.1 在 used_by 里，2.1 的 patch 会因缺 owner 记录而合并失败**，需总控决定：等台北故宫恢复后补录，或 2.1 改用别的作品。
- [作品] huaisu-zixu-777（自叙帖，PAW）：台北故宫当日断连，未入库。**2.8 在 used_by 里，同上会影响 2.8。**
- [作品] sushi-hanshi-latter-beisong（寒食帖后段）：台北故宫当日断连，未入库（仅 2.5 使用）。
- [作品] lange-tractored-out-1938（被拖拉机赶走）：Commons 图片 429，未入库。Commons imageinfo 已确认：4000×2863，Public domain，DateTimeOriginal 1938-06，Dorothea Lange。
- [作品] anon-fushimi-inari-torii（千本鸟居）：Commons 图片 429，未入库。年代已从神社官方页取到：https://inari.jp/en/map/spot_07/ 原文 "Worshipers have donated torii gates … since the Edo period (1603-1868)"，可录 `date: { display: "江户时代（1603–1868）起陆续奉纳", start: 1603, end: 1868, precision: "range", source_url: 上述页 }`；鸟居陆续更替，无单一建造年，id 年代段请总控定。Commons 文件 CC BY-SA 4.0，署名 Hyppolyte de Saint-Rambert，5184×3456。
- [作品] eisenstein-potemkin-steps-shadows-1925、eisenstein-potemkin-steps-wide-1925：Commons 影片帧 429，未入库，且 seek 3100 / 2900 两帧的画面内容未能看图核对（是否正片、是否为影子与全景）。Commons imageinfo：1368×1080 webm，Public domain，Published on 21 December 1925。
- [作品] ingres-madame-ingres-1814（安格尔夫人像）：Met web-large 实测 473×625，display_w < 500 不合格；Commons 镜像 File:Madame Jean-Auguste-Dominique Ingres, née Madeleine Chapelle MET DP806755.jpg（2551×3370，CC0）因 429 未能取图。未入库。**2.6 在 used_by 里（cmp-2-6-03），2.6 会受影响**；Commons 恢复后可按 5.1 用该镜像补录。
- [作品] anon-robe-a-la-francaise-1750（Met 83605 法式长袍）：Met web-large 实测 495×624 < 500；Commons 镜像 File:Robe à la Française MET CI54.70ab.jpg（1587×2000，CC0）因 429 未取图。未入库，本章改用 Rijksmuseum 的另一件（见新增）。
- [作品] worth-ball-gown-1895（沃斯舞会礼服）：Met web-large 实测 410×624 < 500，Commons 未找到镜像。未入库，本章改用 Rijksmuseum 织锦长袍。
- [作品] anon-cordoba-mezquita-785：**沿用登记表 id，但图源改了**：原定 Commons 上 J. Laurent 1860 年照片（因 429 无法取图），改用 Met 263840《[Mosque in Cordova]》（佚名，1880–90 年代蛋白照片，CC0）。part_label 改为「内景（1880–1890 年代照片）」。建筑年代取自主教座堂官方网站 https://mezquita-catedraldecordoba.es/descubre-el-monumento/la-historia/：始建 786–788（阿卜杜·拉赫曼一世），扩建 833–848、962–966、991–994，录为 786–994 range。官方页的始建年是 786，与 id 年代段 785 不一致，请总控决定是否改 id。
- [作品] durer-knight-death-devil-1513：**沿用登记表 id，图源由 Met 336223 改为 Rijksmuseum RP-P-OB-1269**（同一版画的另一张印本），因为 Met web-large 只有 487 px 宽（< 500），Commons 镜像当日 429。
- [作品] muybridge-animal-locomotion-horses-1887：**沿用登记表 id，图源由 Met 266439（第 IX 卷）改为 Rijksmuseum RP-F-F00634（第 625 版 纯种马疾驰，1887）**，以便 edit-2-5-01 的取景框满足像素要求（Met 600 px 无法做任何 size < 1 的取景框）。
- [作品] hokusai-great-wave-1830、delamotte-upper-gallery-1854：按登记表用 Met（JP1847 / 52.639.34），display_w 分别 600、523。2.6 若需要德拉莫特的细节放大，Met 图不够，Commons 镜像 File:The Upper Gallery MET DT247693.jpg（3107×3710，CC0）待 Commons 恢复后可换。

## 改一处与登记表点名事项

- [练习] edit-2-5-01（原德拉莫特取景框）：Met 600 px 图无论 size 多少都过不了「像素宽 × size ≥ 600」（只能 size = 1），Commons 镜像取不到。改为迈布里奇 Rijksmuseum 版的取景框：frame aspect 3.2、size 0.36，large_w 2560 × 0.36 = 921 ≥ 600。
- [练习] edit-2-5-02（原迈布里奇取景框）：改为科尔多瓦大清真寺照片（Met CC0）的对比度滑块，不涉及取景框分辨率。
- [练习] edit-2-5-03（原北斋取景框）：Met 600 px 同样无法合规。改为广重《大桥安宅骤雨》（owner 2.1）的饱和度开关。**依赖 2.1 的 owner 记录为 PD/CC0 且 embed=image**；另注意 Met web-large 只有 429 px 宽（< 500），2.1 若用 Met URL 会在 display_w 上失败，建议 2.1 用 Commons 镜像 File:Ōhashi Atake no yūdachi-…MET DP130156.jpg（Commons 搜索结果已确认存在）。本章 patch 的标注坐标按 Met DP130156 这张照片量取，Commons 镜像为同一张照片，坐标通用。

## 新增作品（已在 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] huangtingjian-lianpo-1095（黄庭坚《廉颇蔺相如列传》，Met 39918）：顶替松风阁、自叙帖在先看再讲、精讲和 cmp-2-5-01 的位置。
- [新增] zhuyunming-winter-journey-ming（祝允明扇面，Met 42683）：Met 只标明代，无纪年。顶替寒食帖在 cmp-2-5-05 的位置。
- [新增] anon-jinsushan-sutra-1060（金粟山藏经，Met 39914，1060–1080 年代）：等距重复的书法例子。
- [新增] ingres-bentinck-1815（安格尔铅笔肖像，Rijksmuseum RP-T-1953-209）：顶替 ingres-madame-ingres-1814 在本章的位置。
- [新增] anon-robe-printed-cotton-1775（法式长袍，Rijksmuseum BK-15996）：顶替 Met 83605。
- [新增] anon-robe-brocade-1765（织锦法式长袍，Rijksmuseum BK-NM-8432）：顶替沃斯舞会礼服，只用于 cmp-2-5-07。

## 视频

- [视频] vid-met-pleasures-chinese-calligraphy（Met 讲座，3623 秒）：未能逐段观看，自动字幕取不到，定不出 ≤ 15 分钟的片段，按规则不建视频记录，只在正文「视频与延伸」里放链接。
- [视频] 两个嵌入视频的 B 站版本未查到官方或作者本人上传，均写「暂无官方版本」；B 站未做人工核查。
- [视频] vid-met-van-gogh-cypresses-tour 全片 1013 秒，未定具体素描段的时间点，从 0 开始（正文与 note 已如实写「从头看」）。

## 术语

- [术语] `data/_parts/_terms.json` 当日不存在，本章 glossary.json 为空，正文未使用 `{{term}}`。建议登记（owner 2.5）：implied-line（隐含线）、contour-line（轮廓线）、hatching（排线）、ti-an（提按）、zhong-feng（中锋）、bi-duan-yi-lian（笔断意连）、xing-qi（行气）、rhythm（节奏）、movement（动势）、unity-with-variety（变化中的统一）。

## 其他

- [核对] mondrian-broadway-boogie-woogie-1942：MoMA 藏品页对脚本与抓取工具均返回 403，基本信息（1942–43，布面油画，127 × 127 cm，73.1943）经搜索引擎对该页的索引确认；creators.life 未能从来源页取得，填 null。
- [核对] 标注坐标均在实测 display 档图片上量取（Rijksmuseum 用 1280 档，Met 用 web-large 档）；阶段 3 在真实页面上复核。
- [备选] 室内建筑照片：本章的科尔多瓦内景为 Met 藏 19 世纪照片（CC0），不涉及 Commons 室内全景自由问题。
