# 2.7 待处理事项（2026-11-25）

## 访问受限（按指南第 11 节停止访问）

- [站点] 台北故宫：iiifod.npm.gov.tw 请求 info.json 连接被重置，停 60 秒后重试仍被重置，停止访问 npm.gov.tw。清单里 4 张台北故宫图（祭姪文稿 PBY、九成宫 PAF、寒食帖 PAY、快雪时晴帖 PAF）的 display 档均未能复测；NPM 详情页的英文名与年代也未能核对。
- [站点] Commons：commons.wikimedia.org API 期间多次 429（重试后偶有成功，取到了 imageinfo 与文件模板）；upload.wikimedia.org 取图首次 429（Retry-After 120），等待后重试仍 429，停止访问整个 wikimedia.org。所有 Commons 图源均未能取图、量尺寸、看图定坐标，未入库。

## 未入库的登记表作品（owner = 2.7）

- [作品] gutenberg-b42-genesis-1455（四十二行圣经）：Commons 429，未入库。精讲、改一处、任务示例改用新增 colonna-hypnerotomachia-1499。
- [作品] anon-zhuangzi-c13（宋刻本南华真经注疏）：Commons 429，未入库。
- [作品] anon-diamond-sutra-868（金刚经咸通九年刻本）：Commons 429，未入库。
- [作品] caslon-specimen-1734（卡斯隆字体样张）：Commons 429，未入库；字体分类改由自绘 c27-type-classes 承担。
- [作品] anon-trajan-inscription-113（图拉真纪功柱铭文）：Commons 429，未入库。年代已定案备用：113 年 5 月落成，铭文 TRIBUNICIA POTESTATE XVII 对应 112 年 12 月—113 年 12 月，依据 https://penelope.uchicago.edu/encyclopaedia_romana/imperialfora/trajan/column.html 。建筑上的字改由新增 anon-pantheon-portico-118 承担。
- [作品] atget-shop-front-1901（阿杰《商店门面》）：Commons 429；Getty 藏品页未能定位（Google Arts & Culture 显示 Getty 编号 90.XM.64.46，未核）；Met 的阿杰照片标 isPublicDomain = false。未入库，摄影改由新增 anon-bastet-shopfront-1880 承担。
- [作品] apollinaire-calligrammes-1918（图画诗）：Commons 429，未入库；「字变成图」改由新增 jalayir-calligraphy-1855 承担。
- [作品] morris-kelmscott-chaucer-1896（凯尔姆斯科特乔叟）：Commons 429，未入库；改用 Met 藏同社同年的新增 morris-well-worlds-end-1896。
- [作品] wiene-caligari-title-1920：原修复版片名字卡按 M18 不用。找到可替代的 1920 年前后原版海报 Commons「1919 Erich Ludwig Stahl und Otto Arpke Lithographie Filmplakat Das Cabinet des Dr. Caligari, DECLA Film Gesellschaft, Berlin.jpg」（模板 PD-old-70-expired + PD-US-expired，MoMA 定年 1919，2000×1487），但 upload.wikimedia.org 429 未能取图，未入库。若日后录入，作者应为 Stahl-Arpke，id 宜另起（如 stahlarpke-caligari-1919），field 为 graphic_design。本章因此没有电影领域作品。
- [作品] sushi-hanshi-chunjiang-beisong（寒食帖）：台北故宫断连，未入库；Commons 上另有台北故宫 2026 年上传的 CC0 小图（1425×1053），Commons 被停访，未核。本章改用新增 tiebao-tengwang-1811。
- [作品] yanzhenqing-jizhi-tang（祭姪文稿）：台北故宫断连，未入库。**2.3、2.4 的对比练习依赖它**，需总控另派复测或改由别章录入。
- [作品] ouyangxun-jiuchenggong-tang（九成宫醴泉铭）：台北故宫断连，未入库。**2.8 的对比练习依赖它**，需总控另派复测或改由别章录入。本章对比改用 anon-shichen-rubbing-c19。
- [作品] reed-childhoods-country-1896（童年之国）：Met web-large 只有 284 px（display_w < 500 不合规），Commons 镜像被停访，未入库。陌生作品分析改用新增 griekschea-shop-sign-1778；登记表中这条可删除。
- [作品] muellerbrockmann-tonhalle-1950（占位）：已定到单张 V&A E.1306-2004《Musica Viva》（1959），新 id muellerbrockmann-musica-viva-1959；占位条请删除或标 replaces。MoMA works/6257（1953 年 Tonhalle 音乐会海报）经搜索确认存在，但 moma.org 对脚本与 WebFetch 返回 403，未作为来源。

## 本章不写的 patch

- [patch] wangxizhi-kuaixue-jin（owner 2.3）：台北故宫断连，本章看不到图，无法按 pct:7,2,86,88 定标注坐标，没写 patch；正文只在书法入口块里以文字提到。
- [patch] lissitzky-red-wedge-1919（owner 2.4）：Commons Klinom 文件 429，看不到图，没写 patch；原 cmp-2-7-08 改为穆夏与罗特列克的对比。

## 换图源（同一 id，owner 为本章）

- [换图] toulouselautrec-moulin-rouge-1891：Met 333990 web-large 实测 394 px 宽（display_w < 500），改用 Rijksmuseum RP-P-1912-2476（IIIF ilLSo，PDM 1.0，同一版海报的另一印本）。馆方记录该印本顶端一截缺失，note 已写明。
- [换图] mucha-job-1896：Commons 429，改用 Rijksmuseum RP-P-1916-552（IIIF TjrSf，PDM 1.0）。馆方年代字段只给 1860–1916 区间，年代按穆夏基金会藏品页定为 1896（date.source_url 已填）。已核对该印本即 1896 年版构图（女子持烟、三字母、锯齿边框），不是 1898 年版。
- [说明] anon-shichen-rubbing-c19：Met web-large 600 px，只用于精讲、先看再讲、对比（不带 view）与任务示例，未用于取景框与 crop。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] yueshandaozong-calligraphy-1660（悦山道宗行草书，CMA 2003.353）
- [新增] colonna-hypnerotomachia-1499（寻爱绮梦，Met 365313）
- [新增] morris-well-worlds-end-1896（世界尽头的井，Met 354288）
- [新增] muellerbrockmann-musica-viva-1959（Musica Viva 海报，V&A O110243，link_only）
- [新增] anon-bastet-shopfront-1880（巴斯特刀具店门面，Rijksmuseum RP-F-F01181-O）
- [新增] anon-pantheon-portico-118（万神殿门廊，Rijksmuseum BI-B-72-4 照片的 IIIF 区域）：group 与登记表 anon-pantheon 相同；年代 118–128 年取自 Encyclopaedia Romana。2.2/2.4 的万神殿 id 年代段为 125，若总控要统一年代口径请一并处理。
- [新增] tiebao-tengwang-1811（铁保行书滕王阁序卷，CMA 2001.42）
- [新增] jalayir-calligraphy-1855（贾拉伊尔书法画，Met 770740）：Met 给 ca. 1860，起止 1855–1865，按 circa 区间录入，id 年代段取 start。
- [新增] griekschea-shop-sign-1778（代尔夫特陶器店招牌，Rijksmuseum BK-NM-2654）：陌生作品分析专用，全站不得再用。

## 术语

- [术语] data/_parts/_terms.json 尚不存在。本章 glossary.json 先写了 9 条拟由本章持有的术语（serif、sans-serif、tracking、leading、justification、grid-system、baseline、x-height、em-box），请总控登记；若与别章冲突，以登记结果为准改正文中的 {{term}}。

## 其他

- [视频] vid-atypi-why-so-square：全长 56 分钟，YouTube 自动字幕对脚本返回空，未能按内容定位片段；按总控指示从 0 开始，end 取 900（片段上限），note 里如实写明未逐段核对。若总控按指南第 23 条从严，应撤下嵌入、只留延伸链接。
- [视频] 三条视频均未找到 B 站官方或作者本人上传，bilibili 为 null。
- [年代] Little Nemo、纳尔敦布手卷不属本章，未处理。
- [临时文件] 本章所有取图都在仓库外临时目录，量完已删除。
