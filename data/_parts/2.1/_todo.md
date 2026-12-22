# 2.1 待处理事项（2026-11-25）

## 访问受限（按指南第 11 节停止访问）

- [站点] Commons：commons.wikimedia.org API 两次 429（Retry-After 29 s、20 s，间隔约 60 s 重试仍 429）后停止访问 API；随后 upload.wikimedia.org 首次取图即 429（Retry-After 120），按 Retry-After 等待 125 s 后重试仍 429，停止访问整个 wikimedia.org。本章所有 Commons 图源作品均未能取图、量尺寸、看图定坐标，未入库。
- [站点] 台北故宫：digitalarchive.npm.gov.tw manifest 请求连接被重置（3 次，脚本当时未在首次失败后停止，记录在此），等待 62 s 后对 iiifod.npm.gov.tw 请求 info.json 仍被重置，停止访问 npm.gov.tw。

## 未入库的 owner 作品（登记表 owner = 2.1）

- [作品] fankuan-travelers-song（谿山行旅图）：台北故宫连接重置，未核、未入库。2.4 也用它，需总控另派 owner 或日后复测。本章先看再讲改用 mayuan-watching-deer-nansong。
- [作品] mayuan-autumn-fishing-song（秋浦归渔图）：台北故宫连接重置，未入库；由新增 mayuan-watching-deer-nansong（CMA）替代。
- [作品] bruegel-hunters-snow-1565（雪中猎人）：Commons 429，未入库；原计划的 cmp-2-1-04、edit-2-1-03 已改用其他作品。
- [作品] raphael-school-athens-1509（雅典学院）：Commons 429，未入库。对称概念改由 anon-taj-mahal-1632 与 ozu-tokyo-story-1953 承担。
- [作品] lange-migrant-mother-1936（移民母亲）：Commons 429，未入库；原 cmp-2-1-08、edit-2-1-02 撤下。
- [作品] bradley-chapbook-blue-lady-1894（Chap-Book 蓝衣女子）：Commons 429，未入库；4.3 也用，需日后复测。本章由新增 bonnard-revue-blanche-1894 替代。
- [作品] caillebotte-paris-street-1877（巴黎街道：雨天）：Commons 429，未入库；原 cmp-2-1-09 撤下。
- [作品] nizan-mount-yu-1372（虞山林壑图）：Met web-large 实测仅 344 × 623 px，display_w < 500 不合规；Commons 镜像无法查（Commons 已停访）。陌生作品分析改用新增 lianzhong-misty-grove-1117（CMA）。登记表中本条可删除或保留待复测。

## 换图源（同一 id，owner 为本章）

- [换图] hiroshige-sudden-shower-1857：登记表 source_hint 为 Met 55433（JP2522），实测 web-large 仅 429 × 625 px（display_w < 500），改用 Rijksmuseum RP-P-1956-752（IIIF NrgzO，PDM 1.0，同一图版的另一印本）。2.5 也用此 id，写 patch 标注时请以 NrgzO 图为准（印本边距与 Met 不同）。
- [换图] anon-taj-mahal-1632：原定 Commons Taj_Mahal,_Agra,_India_edit3.jpg（CC BY-SA）无法访问，改用 CMA 2024.5.40（Samuel Bourne 1863–1870 年蛋白印相，CC0），part_label「从花园看」，group anon-taj-mahal。建造年代 1631–1648 取自 UNESCO https://whc.unesco.org/en/list/252/ ；id 年代段 1632 与 date.start 1631 不一致（登记表定的 id，未改）。
- [说明] degas-dance-class-1874：Met web-large 实测 579 px 宽，只用于精讲、对比（不带 view）与任务示例；原 cmp-2-1-01（view.crop）与 edit-2-1-01（取景框）因 579 × size < 600 撤下，改用 Rijksmuseum 高分辨率图（广重、维米尔）。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] malin-scholar-clouds-1256（坐看云起图，CMA 1961.421.1）：3.2 清单的 ma-lin-scholar-clouds-1256 是同一张图，登记第三部分时请映射到本 id。
- [新增] songlizong-wangwei-poem-1256（王维诗，CMA 1961.421.2）
- [新增] mayuan-watching-deer-nansong（松溪观鹿图，CMA 1997.88）
- [新增] evans-gloucester-cloisters-1900（格洛斯特大教堂回廊，CMA 1975.37）
- [新增] bonnard-revue-blanche-1894（白色评论海报，CMA 2009.556）
- [新增] anon-taj-mahal-river-1632（泰姬陵·从河岸看，CMA 2022.10，group anon-taj-mahal）
- [新增] lianzhong-misty-grove-1117（烟村秋霭图，CMA 1963.588）：陌生作品分析专用，全站唯一。

## 非 owner 作品

- [patch] 只为 hokusai-great-wave-1830 写了本章 note，标注坐标按 Met 45434 web-large（DP130155）实看定出；若 owner 2.5 改用 Commons 镜像，裁边不同需复核。
- [patch] huangtingjian-songfengge-song、lissitzky-red-wedge-1919：本章无法取图看图（台北故宫、Commons 均停访），不写 note，也未在正文出现。
- [引用] wangduo-qingliang-1641：原 cmp-2-1-07 撤下（其 Met 竖轴图 display 宽度很可能不足 500，且本章无法替 2.2 定图源）。
- [引用] cartierbresson-saint-lazare-1932：仅在概念段用 worklink 行内链接，不产生 appearance。

## 术语

- [术语] data/_parts/_terms.json 不存在，本章正文未使用 {{term}}，glossary.json 为空。建议登记（owner 2.1）：composition 构图、visual-weight 视觉重量、balance 平衡、leading-lines 引导线、rule-of-thirds 三分法、golden-ratio 黄金比例、empty-space 留白（与 2.4 negative-space 区分）、frame-within-frame 框中框、bu-bai 布白、zhang-fa 章法。登记后补写 glossary.json 并在正文加 {{term}}。

## 视频

- [视频] vid-efap-bad-sleep-well-geometry：oEmbed 200，观看页 playableInEmbed=true，lengthSeconds=191，全片从 0 看。B 站经网络检索未见 Every Frame a Painting 官方或作者本人账号，写「暂无官方版本」；未在 B 站站内人工搜索。
- [视频] 清单中的 vid-art-assignment-great-wave（2.3 也列）、Kurosawa Composing Movement（2.8 也列）本章不建记录，避免同 youtube_id 重复。
- [备选] Smarthistory 关于《统舱》的视频：smarthistory.org 对本项目 UA 返回 403，未取得 youtube_id，未录入。

## 需总控决定

- [决定] Commons 与台北故宫恢复后，是否把雪中猎人、雅典学院、移民母亲、谿山行旅图补回本章（精讲现为 14 件，补回不超 20 件上限）。
