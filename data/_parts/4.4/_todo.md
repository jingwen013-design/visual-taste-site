# 4.4 电影 · 待处理事项（2026-11-25）

## 图片档位

- [档位] 本章 9 条 owner 影片帧：缓存里 status=ok 的只有 500px 档（清单把它列为 thumb，缓存按 display 档登记），已用 Read 看过全部 9 帧，aspect 由该档量得。thumb 即该 URL；display 按指南 5.2 拼为 960px-seek（display_w 960）；large：片源宽可确认 ≥ 1280 的（诺斯费拉图 1440、卡里加里 1440、日出 1294）用 1280px，其余（火车大劫案两条、波将金号两帧、持摄影机的人）拿不准片源宽，large 与 display 同为 960。请串行抓取进程补测 960 / 1280 两档是否 200。
- [画面] wiene-caligari-set-1920（seek 3300）：清单写"彩绘布景与圈入"，实际画面是疗养院大厅里三个男人站在三个尖拱门洞前（琥珀色染色），没有圈入效果；已按实际画面写 alt 与 note。与 2.4 的 wiene-caligari-asylum-1920（seek 3360）是同一场景的另一秒。
- [画面] porter-great-train-robbery-final-1903：2026-12-23 改取 seek=10（原为默认帧，淡入中人脸太暗），文件为 16:9，左右各约 12.5% 黑边；标注坐标按含黑边的整张图定，note 里已说明黑边不属原片。
- [许可] 火车大劫案两条只按清单写"Commons 文件页标 Public domain"，未读到具体 PD 模板名；阶段 4 核验时补模板名。

## 术语

- [术语] 新术语已写进本章 glossary.json，正文暂未用 {{term}} 引用，等总控在 _terms.json 登记（owner 4.4）：aspect-ratio（画幅比）、camera-angle（机位角度）、axis-of-action（轴线）、eyeline-match（视线匹配）、tinting（染色）。
- [术语] shot-scale 的 short 按本章写法微调（列出五级景别），aliases 加"镜头大小"；mise-en-scene aliases 加"调度"。

## 视频

- [视频] 未把 vid-efap-kurosawa-composing-movement（doaQC-S8de8）录入本章：3.5 清单拟用同一视频（vid-efap-kurosawa-movement），避免同 youtube_id 不同 id；本章改用 2.1 已入库的 vid-efap-bad-sleep-well-geometry。5.2 清单里提到的 vid-efap-kurosawa-composing-movement 因此不存在，5.2 需改指向 3.5 的 id 或本章现有视频。
- [视频] 两个新视频只做了 oEmbed（200）与 YouTube 页面 playableInEmbed=true 检查，未在浏览器里实际播放。

## 别章 owner 的作品

- [patch] eisenstein-potemkin-steps-high-1925、keaton-general-cannon-1926（owner 3.5）：本章 patch 的标注坐标按 3.5 记录同一张图（steps 960 档、Keaton 剧照 960 档，aspect 1.266 / 1.268）定。
