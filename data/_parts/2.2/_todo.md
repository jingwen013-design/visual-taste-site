# 2.2 光影 · 待办与说明（2026-11-25）

## 来源站访问情况（本次）

- [站点] upload.wikimedia.org（Commons 媒体）：04:52 起第一次请求即 429，按规则停 120 秒（Retry-After）重试仍 429；05:05 又试 1 次仍 429。按第 11 节停止访问 Commons 媒体。Commons API（commons.wikimedia.org/w/api.php）04:51 查询 1 次成功（许可、尺寸、thumburl 已取到，见下）。
- [站点] iiifod.npm.gov.tw（台北故宫 IIIF）：05:00 info.json 连接被重置，停 60 秒重试仍重置，停止访问。
- [站点] www.metmuseum.org 网页（非 API）对项目 UA 返回 429；正文延伸链接 Met 文章页 caravaggio-darkness-at-noon 只经搜索结果确认存在，未实测 200。
- [站点] nga.gov 网页对项目 UA 返回 403，未用 NGA。

## 登记表里本章为 owner、但本次未能入库的作品（不写 verified、不入库）

- [作品] guoxi-early-spring-1072（早春图）：台北故宫 IIIF 连接重置，未能复测三档、未能看图查色卡装裱。**2.4、2.6 也用它**，owner 记录缺失会使它们的 patch 合并失败。复测通过后需补完整记录（manifest canvas 2011×2876；按指南 large 档取实际宽，先看有无色卡用 pct: 裁）。本章角色已由 gongxian-landscapes-poems-1688 顶替。
- [作品] rothstein-dust-storm-1936（沙尘暴中的农夫与儿子）：只有 Commons 图源（LoC 不直连），Commons 媒体 429，未能测三档、未能看图。**2.4 也用它**。API 已取到：7284×7120，PD-USGov-FSA，带 Retouched picture 模板，DateTimeOriginal 1936-04；display 应为 1280px-、large 1920px-。本章角色由 emerson-schoof-stuff-1886 顶替。
- [作品] wangduo-qingliang-1641（清凉山诗）：Met web-large 只有 189×623（display_w 远低于 500）；立轴原图 1214×4000，aspect 0.303；须改用 Commons 上 Met OA 镜像（960px- 档），但 Commons 媒体 429。**2.1 的对比练习也用它**。本章已看过 Met 原图并定过标注位置（"攜"字一带浓墨约 [0.60,0.26,0.16,0.07]，其后"春已月初"转枯约 [0.62,0.33,0.14,0.16]），可供复测后使用。本章角色由 wangduo-yushinan-fan-1637 顶替。
- [作品] caravaggio-calling-matthew-1599（圣马太蒙召）：Commons 媒体 429，未能看图、未测三档。API：1283×1200，PD-Art/PD-old-100-expired；所在地已核：罗马圣王路易堂康塔雷利礼拜堂（turismoroma.it 法文页）。由 caravaggio-denial-peter-1610 顶替。
- [作品] wright-air-pump-1768（空气泵里的鸟实验）：Commons 媒体 429。API：5639×4226，PD-Art；伦敦国家美术馆 NG725、183 × 244 cm、1768（NG 页已核）。本章不再使用。
- [作品] wiene-caligari-cesare-1920（卡里加里博士剧照）：Commons 媒体 429，画面仍未目测。API：1200×927，PD-old-70-expired，Credit 为 David Robinson 书。本章不再使用。
- [作品] latour-penitent-magdalen-1640：Met web-large 460×624，display_w < 500；需 Commons 镜像，访问不到。由 dou-night-school-1665 顶替角色。
- [作品] cameron-julia-jackson-1867：Met web-large 474×625，display_w < 500；需 Commons 镜像。由 cameron-herschel-1867（Rijksmuseum）顶替。
- [作品] worth-evening-dress-1894：Met API primaryImage 确为 ci/original/26.374.jpg——文件名是该件原布鲁克林博物馆编号 26.374（creditLine：Gift of Edith Gardiner, 1926），与 2009.300.1095a, b 不矛盾。但 web-large 443×624，display_w < 500，需 Commons 镜像。由 wildermann-black-wedding-dress-1885 顶替。
- [作品] 清单要求补的 1–2 帧公版影片帧（拟用 Commons `Nosferatu_(1922).webm`，API 已查：1440×1080、5518.7 秒、PD-old-auto-expired / PD-US-expired）：Commons 媒体 429，seek 帧无法生成、无法看图，**本次未补**。

## 改为 link_only 的作品

- [改动] anon-pantheon-lightspot-125：登记表为 image（Commons Lowagie 照片，CC BY 4.0，2000×3008），Commons 媒体 429 无法看图定坐标，按要求改为 link_only + 自绘 `w-anon-pantheon-lightspot-125`。建造年代按罗马市旅游局页面"tra il 118 ed il 125 d.C."录为 118–125 年（range），**date.start = 118 与 id 年代段 125 不一致**，id 沿用登记表，请总控决定是否改 id。Commons 恢复后可改回 image（照片 2014-08-14，photo_credit "照片：Quentin Lowagie / Klow，2014"）。
- [改动] ando-church-of-light-1989：同上改为 link_only + `w-ando-church-of-light-1989`；license 记为 copyrighted（建筑师在世，不嵌入照片）。1989 年依据：Google Arts & Culture 上由 Tadao Ando Architect & Associates 发布的图文（图注 "Church of the Light (1989)"），教会官网页面未写年份。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] caravaggio-denial-peter-1610（圣彼得不认主，Met 437986）
- [新增] dou-night-school-1665（夜校，Rijksmuseum SK-A-87）：Rijksmuseum 年代为"before 1665"，数据记 display "1665 年以前"、start = end = 1665、precision circa（schema 无"以前"精度）。
- [新增] cameron-herschel-1867（约翰·赫歇尔爵士像，Rijksmuseum RP-F-F80052）
- [新增] emerson-schoof-stuff-1886（划船运回芦苇，Met 286418）
- [新增] gongxian-landscapes-poems-1688（山水诗画册第一开，Met 36131）：Met 原图只有 1000 px，large_w 1000。2.6 陌生作品分析是龚贤另一件（gongxian-wintry-mountains-1679），请总控确认同一画家是否可以。
- [新增] wangduo-yushinan-fan-1637（王铎扇面，Met 49025）
- [新增] wildermann-black-wedding-dress-1885（黑色婚礼服，Rijksmuseum BK-1961-105）：Rijksmuseum 裁缝署名写 "W. Wildermann"，标签文字为 "W. WILDEMANN"，说明文字为 Wilhelmine Wildermann；creators.life 未找到，填 null。

## 登记表 uses 变化（请总控同步）

- rembrandt-night-watch-1642：本章由"只在对比"改为"精讲 + 对比"。
- legray-great-wave-sete-1857：任务示例（task-2-2-03）、对比、先看再讲、概念图例、精讲。
- vermeer-water-pitcher-1662：精讲、对比、改一处、任务示例。
- whistler-nocturne-battersea-1870：本章不再使用（原 cmp-2-2-04 改用自有作品，避免依赖 2.3 的 Commons 记录）。
- coppola-godfather-1972、kubrick-barry-lyndon-1975：来源页由 AFI（403）改为 BFI 片页（项目 UA 200）。creators.life 未查，填 null。

## 术语

- [术语] `data/_parts/_terms.json` 不存在。本章 glossary.json 先按 owner 写了 13 条，请总控登记：chiaroscuro、tenebrism、value-structure、hard-light、soft-light、diffuse-light、backlight、high-contrast、key-light、fill-light、rim-light、low-key、high-key。正文用到了其中全部 13 个 `{{term}}`。

## 视频

- vid-smarthistory-caravaggio-calling、vid-smarthistory-night-watch：全片 5–7 分钟，未能获取字幕逐段核对，start 记 0，note 里如实写了"从头看"。
- vid-studiobinder-cinematic-lighting：起止 115–532 秒依据频道描述里的章节表（01:55 Types of Light，04:49 Lighting Terms，08:52 Lighting Gear）。
- 原清单的 vid-national-gallery-air-pump 已撤：描述显示内容是真空实验的科学讲解，不是讲光；且该画本章未入库。
- 三条均 oEmbed 200、playableInEmbed true；B 站未找到官方或作者本人上传，写"暂无官方版本"。未在浏览器里人工播放确认。

## 备选

- [备选] 若 Commons 恢复：万神殿、光之教会可改回 image；可补 Nosferatu（1922）楼梯影子一帧作电影领域的 image 作品，使电影不只有 link_only。
