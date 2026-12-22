# 2.8 时间与运动 · 待处理事项（2026-11-25）

## 来源站访问中止

- [限流] Commons API：2026-11-25 先后两次 429（Retry-After 23、14 秒），按规则停用；upload.wikimedia.org 缩略图随后也连续 429（Retry-After 120），停 130 秒后重试仍 429，按规则停止访问整个 wikimedia.org。注意：首次 429 后脚本未立即中断，共多发了约 13 个请求（已修正脚本）。
- [断连] 台北故宫 iiifod.npm.gov.tw / digitalarchive.npm.gov.tw：连接被重置；停 65 秒后重试 info.json 仍被重置，按规则停止访问。首次重置后脚本多发了 3 个请求（已修正）。
- [限流] Smithsonian api.si.edu DEMO_KEY：429（Retry-After 10348 秒），停止访问。

## 因此未入库的清单作品（登记表 owner 为 2.8，本章未写记录，正文与练习均未引用）

- [作品] daguerre-boulevard-du-temple-1838：Commons 限流，三档未实测。由 talbot-boulevards-paris-1843（Met）顶替长曝光例子。
- [作品] muybridge-horse-in-motion-1878：display 档 1280 当天 200，其余两档未测。由 muybridge-horse-galloping-1887（Met）顶替。原 edit-2-8-01 取景框问题随之消失（改用 CMA 飞鹭，size 0.2 × large_w 3400 = 680）。
- [作品] gericault-epsom-derby-1821：Commons 限流。由 toulouselautrec-jockey-1899（CMA）顶替 cmp-2-8-01。
- [作品] mccay-little-nemo-1905：Commons 限流。本章不再有平面设计领域（领域 4 个：摄影、绘画、中国书画、电影）。
- [作品] lumiere-train-la-ciotat-1895：原片 464 宽、帧 330px，低于 display_w ≥ 500，不入库。备选：Commons `L'Arrivée d'un train en gare de La Ciotat (1897).webm`（API 列表显示 1364×1022；许可与说明未及读取）。注意不要用同类目里 3840×2160 的版本（疑似 AI 放大）。
- [作品] eisenstein-potemkin-mother-1925、eisenstein-potemkin-steps-high-1925：seek 3150 的 960 档当天 200（已看过：俯拍台阶、站立的妇人、路灯），seek 3050 与其余档 429。改为 link_only 新记录 eisenstein-potemkin-1925（ACMI 藏品页 200）。公版依据已于当天从 Commons 文件页读到：PD-Russia-expired + PD-in（cinema，1925）；片源为 2005 年 Patalas 修复版（Kino Lorber 蓝光），字卡"从拷贝恢复"。将来恢复帧时只取正片画面，不用字卡。
- [作品] murnau-sunrise-1927（Commons：PD-US-expired，Masters of Cinema 蓝光片源）、vertov-man-movie-camera-1929（PD-old-auto-expired，YouTube 片源）：帧 429，未入库。镜头运动改由 SVG c28-camera-moves 与视频承担。
- [作品] anon-summer-palace-corridor-1750：Commons 限流；建造年代权威页也未取。本章不再有建筑领域。
- [作品] marey-bird-in-flight-1886（Met 598×113）：已核 200，但改用分辨率更高、可做取景框的 CMA 同类作品 marey-heron-1883，故未入库。

## 新增作品（已在 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] anschuetz-horse-1884（安许茨《马》）：先看再讲第三件，替代 Commons 的波将金号母亲帧。
- [新增] talbot-boulevards-paris-1843、muybridge-horse-galloping-1887、marey-heron-1883、demeny-fencer-1906、toulouselautrec-jockey-1899、huangtingjian-lianpo-1095、wubin-greeting-spring-1600：精讲。
- [新增] songguangzong-hanyu-couplet-nansong：cmp-2-8-07 的慢写对照；Met 只给生卒 1147–1200 与 "Song dynasty"，按生卒定为南宋（dynasty，1127–1279），请总控确认是否按 Met 写"宋"。
- [新增] eisenstein-potemkin-1925：link_only，group eisenstein-potemkin。
- [新增] wubin-greeting-spring-1600 中文名"迎春图"是按 CMA 英文名 Greeting the Spring 的直译，未找到中文通行名的依据。

## 别章 owner 的作品

- [依赖] hokusai-great-wave-1830（owner 2.5）：本章 patch 坐标按 Met 45434 web-large（600×403）定。若 2.5 改用 Commons 镜像且裁切不同，需换算。cmp-2-8-03 的 view.crop 宽 1.0。
- [依赖] hiroshige-sudden-shower-1857（owner 2.1，登记为 Met 55433）：该图 web-large 实测只有 429×625，低于 display_w ≥ 500，owner 需换图（CMA 1921.318 web 605 宽、print 2285 宽，CC0；Met 36461 也只有 437 宽）。本章 patch 坐标按 Met 55433 定；若换成 CMA 1921.318，画心位置略有不同，需复核坐标。本章 edit-2-8-03 只用对比度，不涉取景框。已在 _registry-additions.json 申请把 2.8 加进 used_by。
- [放弃] qingcourt-qingming-hongqiao-1736（owner 2.4）、huaisu-zixu-777（owner 2.5）、ouyangxun-jiuchenggong-tang（owner 2.7）：NPM 本次断连，看不到图，不写坐标标注；本章已不再使用这三件（不写 patch），登记表的 used_by 可去掉 2.8。清院本作者与英文名因此本次未能从 NPM 详情页核对。

## 视频

- [视频] 三条均 oEmbed 200、watch 页 playableInEmbed:true、时长已取（479 / 457 / 509 秒）。在浏览器直接打开 youtube-nocookie 嵌入页显示 Error 153（顶层打开缺 referrer 所致），未能在 iframe 中实际播放确认。起始时间均为 0，未细定段落（已在 note 注明）。
- [视频] B 站未逐条人工检索；三条均写"暂无官方版本"。Every Frame a Painting 在 B 站多为搬运。
- [视频] 原清单的 vid-efap-kurosawa-composing-movement 改为正文延伸链接；新增 vid-efap-satoshi-kon-editing（剪辑节奏）。

## 术语

- [术语] _terms.json 尚不存在，本章 glossary.json 为空、正文未用 {{term}}。候选：decisive-moment（决定性瞬间）、long-exposure（长曝光）、chronophotography（连续摄影）、camera-movement（镜头运动）、long-take（长镜头）、editing-rhythm（剪辑节奏）、handscroll（手卷）、bi-shi（笔势）。

## 其他

- [数据疑点] nardunbu-horsemanship-shunzhi-1662：Met period 字段写 "Ming dynasty (1368–1644)"，与题记 1662 年（清顺治十八年）矛盾，已按 "dated 1662" 录为 1662 年。
- [备选] 若需恢复电影真图：Commons 恢复访问后，按原清单补 eisenstein-potemkin-steps-high-1925（seek 3150 画面已确认是正片）与 murnau-sunrise-1927，可替换 eisenstein-potemkin-1925 的 link_only 位置。
