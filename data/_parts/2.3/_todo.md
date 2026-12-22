# 2.3 待处理事项（2026-11-25）

## 访问受限（按指南第 11 节停止访问）

- [站点] 台北故宫 iiifod.npm.gov.tw：第一次请求 info.json（C2A000003N…PAA）连接被重置，停 60 s 重试仍被重置；下一件（K2A001292N…PAB）同样被重置。按规则停止访问 npm.gov.tw，本章三件台北故宫作品全部未核、未入库。
- [站点] Commons：commons.wikimedia.org API 第一次 429，停 60 s 后成功；之后一次 API 请求 429，停 60 s 重试仍 429，停止访问 API。随后 upload.wikimedia.org 取《卡里加里》seek 帧，首个请求 429（Retry-After 120），停 120 s 后重试仍 429，停止访问整个 wikimedia.org。本章所有 Commons 图源作品未核、未入库。

## 登记表里 owner 为 2.3、本次未入库的作品（均需总控决定：换 owner 重做，或下次 Commons/台北故宫恢复后补）

- [作品] anon-minghuang-shu-tang（明皇幸蜀图）：台北故宫断连。由 zhaomengfu-river-village-1302（CMA）顶替青绿山水。
- [作品] liangkai-splashed-ink-song（泼墨仙人）：台北故宫断连。由 malin-scholar-clouds-1256（2.1 owner，CMA）顶替墨分五色。
- [作品] wangxizhi-kuaixue-jin（快雪时晴帖）：台北故宫断连。**2.7 在 used_by 里，2.7 的 patch 会找不到 owner 记录**。本章由 songlizong-wangwei-poem-1256（CMA）顶替「朱与墨」。
- [作品] whistler-nocturne-battersea-1870（夜曲）：Commons 429。**2.2 在 used_by 里（对比练习），2.2 的引用会找不到 owner 记录**。本章由 monet-low-tide-pourville-1882 顶替。
- [作品] monet-stacks-snow-sunset-1890、monet-stacks-end-of-summer-1890、monet-stack-of-wheat-snow-1890（AIC 麦垛三件，Commons 镜像）：Commons 429。另：monet-stacks-end-of-summer-1890 的 Commons/Wikidata 年代字段为「1897 / 1891」，与 id 的 1890 不符，日后恢复时须另找年代依据。
- [作品] monet-impression-sunrise-1872（印象·日出）：Commons 429。等明度示范改用 monet-water-lilies-agapanthus-1915。
- [作品] prokudingorsky-alim-khan-1911：Commons 429。
- [作品] lee-pie-town-singing-1940：Commons 429。另：现登记的 Commons 文件来源栏是报社博客转载；Commons 上另有 LoC 来源的同题文件（File:School children singing, Pie Town, New Mexico (LOC).jpg、…LCCN2017877740.tif 等，两个不同底片 1a34151v / 1a34152v），恢复后应改用其一并核对是哪张底片。
- [作品] anon-meridian-gate-1420（午门）：Commons 429；建筑年代：故宫博物院官网 dpm.org.cn/explore/building/ 236400–236560 号段内未找到午门页，未取得权威年代页。
- [作品] anon-sainte-chapelle-1248（圣礼拜堂）：Commons 429。年代依据已找到，可供日后使用：官方站 https://www.sainte-chapelle.fr/decouvrir/histoire-de-la-sainte-chapelle 只写「édifiée au milieu du XIIIe siècle」「réalisée en moins de 7 ans」，未给具体年份，按规则应录为 century（13 世纪）；彩窗页 https://www.sainte-chapelle.fr/en/discover/a-unique-set-of-stained-glass-windows 写明玻璃颜色限于红、蓝、两种绿、两种紫、一种黄，正好可作限制用色例子。
- [作品] wiene-caligari-night-1920（卡里加里夜街帧）：upload.wikimedia.org 429，三档 seek 帧未请求到 200，未入库。片源为 Murnau 基金会 2014 年 4K 修复版（Commons 模板 PD-old-70-expired）；恢复后只取正片画面，license.note 写「PD-old-70-expired；2014 年修复版，画面帧为 1920 年影片的忠实复制」。
- [作品] toulouselautrec-divan-japonais-1892（日本咖啡馆，Met 334197）：Met web-large 实测 473 × 625，display_w < 500 不达标；需 Commons 上 Met Open Access 的同图镜像（Commons 当日不可访问）。本章改用 toulouselautrec-may-milton-1895（CMA）。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] zhaomengfu-river-village-1302（江村渔乐图，CMA 1978.66）
- [新增] monet-gardeners-house-antibes-1888（安提布的园丁小屋，CMA 1916.1044）
- [新增] monet-low-tide-pourville-1882（普尔维尔的退潮，CMA 1947.196）
- [新增] monet-water-lilies-agapanthus-1915（睡莲（百子莲），CMA 1960.81）
- [新增] toulouselautrec-may-milton-1895（梅·米尔顿，CMA 1952.10）
- [新增] anon-workman-red-shirt-1855（穿红法兰绒衬衫的工人，手工上色银版照片，CMA 2024.15）
- [新增] legray-effect-sun-1856（阳光效果，诺曼底，CMA 1987.54）
- [新增] adam-croome-tapestry-room-1763（克鲁姆宫挂毯室，Met 209329）：field 定为 architecture（整间室内）；照片为 Met 自摄，photo_credit 写「照片：大都会艺术博物馆」；date.source_url 填 Met 藏品页。
- [借用] malin-scholar-clouds-1256、songlizong-wangwei-poem-1256：2.1 已建完整记录（CMA），本章只写 works.patch.json；请把 2.3 加进二者 used_by。
- [风险] 以上 CMA 图与其他章并行选图可能撞同一张图（身份键 = CMA 登录号）；合并前请查重。

## 标注坐标依据

- [坐标] vermeer-water-pitcher-1662（owner 2.2）：标注按 Met web-large DP353257（555 × 624）量取。
- [坐标] hokusai-great-wave-1830（owner 2.5）：标注按 Met 45434 web-large DP130155（600 × 403）量取；若 2.5 改用 Commons 镜像且裁边不同，需按新图复核 a1–a4。
- [坐标] malin / songlizong：按 CMA _web（900 × 747 / 900 × 743）量取，与 2.1 记录同一 URL。
- [取色] 全部 swatch 的 hex 是在临时下载的 display 档上取样（小区域均值或中位数），临时图已删除。

## 练习与清单的改动

- [练习] 原 cmp-2-3-08（快雪时晴帖 vs 祭姪文稿 yanzhenqing-jizhi-tang）因台北故宫不可访问取消，本章不再引用 yanzhenqing-jizhi-tang；请从该作品 uses 里删去 2.3。改为「朱印去色」静态对比（songlizong，CC0，view saturation 0）与「冷色用得省」（吉服袍 vs 挂毯室）。
- [练习] edit-2-3-03 仍用 hokusai-great-wave-1830（toggle，不涉取景框，Met 600 px 可用）。

## 视频

- [视频] 起始时间：YouTube 字幕接口对脚本不可用，未能逐段核对内容，两条视频都从 0 开始（Zwirner 14:50、Yale Press 2:59，均不超过 20 分钟，无需 end）。note 里已如实写明。
- [视频] B 站：未检索，按规则 bilibili: null + 「暂无官方版本」。
- [视频] 清单原有三条的处理：Glass Distortion「Wong Kar Wai: Color Obsession」实测时长 2:34，视频说明写明是配乐（《Yumeji's Theme》）加九部王家卫影片片段的剪辑、以「合理使用」声明上传，不是讲解，不切题，删除；The Art Assignment「Better Know the Great Wave」主题是版画的复制史，无法确认与色彩相关的时间点，删除；Creative Arts Workshop「Albers' Color Class」67 分钟，定不出 ≤ 15 分钟的片段，未建记录、未链接。换为 David Zwirner「Josef Albers: The Magic of Color」（l3xpTtn7zo8）与 Yale Press「Teaching Josef Albers Interaction of Color: Anoka Faruqee」（hYn3Ou8L3o0），oEmbed 均 200、playableInEmbed=true。
- [备选] Tate「How did Whistler paint his famous Nocturnes?」（Plo19sUzl4o，4:15，官方章节 0:49 起讲夜曲）主题偏笔刷，若日后恢复惠斯勒夜曲作品可加。

## 术语（_terms.json 尚不存在，本章 glossary.json 为空、正文未用 {{term}}）

- [术语] hue 色相：颜色「是什么色」，红、黄、蓝等。
- [术语] saturation 饱和度：颜色有多纯多鲜，越接近灰越低。
- [术语] color-temperature 色温（冷暖）：颜色偏橙红为暖、偏蓝绿为冷。
- [术语] color-wheel 色相环：按彩虹顺序首尾相接排成的一圈颜色。
- [术语] complementary-colors 互补色：色相环上正对面的两种颜色。
- [术语] analogous-colors 邻近色：色相环上相邻的几种颜色。
- [术语] monochromatic 同类色：同一色相只变深浅与鲜灰的一组颜色。
- [术语] equiluminance 等明度：色相不同而明度相同，并置时交界发软、浮动。
- [术语] simultaneous-contrast 色彩的相互作用（同时对比）：同一颜色放在不同底色上看起来不同。
- [术语] limited-palette 限制用色：主动只用很少几种颜色。
- [术语] qing-lv-shan-shui 青绿山水（blue-and-green landscape）：以石青石绿等矿物色为主的山水画法。
- [术语] mo-fen-wu-se 墨分五色：以焦浓重淡清概括墨色明度层次（可能与 1.3 / 2.2 重复，请总控定 owner）。

## 其他

- [核验] 埃格尔斯顿：MFA Boston 页 403、MoMA / NGA / MFAH 页均拒绝脚本；改用明尼阿波利斯艺术博物馆（Mia）公开 API（search.artsmia.org/id/11225）核对：Untitled, Greenwood, Mississippi，1973，Dye transfer print，88.75.2，In Copyright；Mia 藏品页 collections.artsmia.org/art/11225 实测 200。说明文字引用了艺术家关于「整面红」的话，确认是红天花板这张。
