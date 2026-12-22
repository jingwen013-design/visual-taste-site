# 3.2 中国书画 · 待处理事项（2026-11-25）

## 当日来源站状态

- [站点] 台北故宫（npm.gov.tw）、Wikimedia Commons：按总控指示本章全程未请求；本地缓存 ~/visual-taste-cache/manifest.json 中本章 9 件台北故宫作品均为 pending，无可用图，按「台北故宫不可用」处理。
- [站点] metmuseum.org 网页（作品页）请求一次即 429，已停止访问该站网页；Met 数据全部取自 collectionapi.metmuseum.org（v1 search 已于 2026-10-01 退役，改用 v1.1/search）与 images.metmuseum.org，均正常。Met 中文作品名因此无法从官网页核对，title.zh 为按馆方英文名的直译（竹禽图、紫荔图、晋唐小楷八种、篆书对联）。

## 登记表里本章为 owner、本次未入库的作品（均为台北故宫图源）

- [作品] wuchangshuo-seal-couplet-1927（吴昌硕 篆书七言联）：台北故宫不可用，未入库。篆书代表作改用 zhaozhiqian-couplet-1867（新增）。
- [作品] dengshiru-clerical-couplet-1804（邓石如 隶书五言联）：同上，未入库。隶书代表作改用 2.7 已入库的 anon-shichen-rubbing-c19（只写 patch）。
- [作品] ouyangxun-jiuchenggong-tang（九成宫醴泉铭）：同上，未入库。楷书代表作改用 2.5 已入库的 anon-jinsushan-sutra-1060（patch）；id-3-2-04 的楷书选项改用 anon-jintang-xiaokai-c17（新增）。
- [作品] yanzhenqing-jizhi-tang（祭侄文稿）：同上，未入库。正文只以纯文字链接指向台北故宫开放资料页（未请求）；行书代表作改用 1.3 新增的 mifu-wu-river-1095（只写 patch）。
- [作品] huaisu-zixu-777（自叙帖）：同上，未入库。**1.3（图例）、4.7（备选）在 used_by 里，二者若引用此 id 会因缺 owner 记录而合并失败**；草书在本章改用 2.5 已入库的 huangtingjian-lianpo-1095（patch）。需总控决定：等台北故宫恢复后由本章补录，或通知 1.3/4.7 改用别的作品。
- [作品] cuibai-magpies-hare-1061（崔白 双喜图）：同上，未入库。**4.7 在 used_by 里，会受影响**；工笔花鸟改用 huizong-finches-bamboo-1100（新增），id-3-2-05 改用 anon-purple-lychees-song（新增）。

## 本章在 used_by 里、但本次未使用的作品

- [作品] fankuan-travelers-song（溪山行旅图，owner 4.7，status reassigned 未入库）：不能引用无 owner 记录的 id，正文改为纯文字链接 + 自绘构图示意 c32-monumental-vs-corner；4.7 入库后本章可补 patch 与 `{{work}}`。
- [作品] huanggongwang-fuchun-1350（富春山居图，owner 4.7，未入库）：同上，正文只给纯文字链接。
- [作品] zhaomengfu-autumn-colors-1295（鹊华秋色图，owner 2.4，已入库）：其图为 Commons 镜像，本章按指示不请求 Commons，无法看图定标注，未写 patch；正文以 `{{worklink}}` 行内提及。文人画与题跋单元改用 nizan-wind-trees-1363（patch，标注按 Met DT6291 同一张照片量取，与 2.6 记录的 Commons 镜像同图同框，aspect 均为 0.623）。
- [作品] wenzhengming-running-script-1525（owner 1.3，planned）：CMA 主图 web 档宽 265 px，不足 500；且 owner 非本章，未使用。id-3-2-01 改用 yangyisun-lezhi-1871（新增）。

## 新增作品（已在本章 works.json 建完整记录，见 _registry-additions.json）

- [新增] zhaozhiqian-couplet-1867（赵之谦 篆书对联，Met 55495）：顶替 wuchangshuo-seal-couplet-1927。
- [新增] huizong-finches-bamboo-1100（宋徽宗 竹禽图，Met 39936）：顶替 cuibai-magpies-hare-1061。
- [新增] yangyisun-lezhi-1871（杨沂孙 篆书乐志论，CMA 1999.174.1 局部图 alt1）：id-3-2-01。
- [新增] wangmeng-writing-books-1308（王蒙 松下著书图，CMA 1997.94）：id-3-2-06。CMA 年代写作「c. 1308–85」（即画家生卒），按 circa 1308–1385 录入，id 年代段因此为 1308。
- [新增] anon-purple-lychees-song（佚名 紫荔图，Met 51396）：id-3-2-05。Met 页面只显示「Song dynasty」，objectBegin/EndDate 1082–1135 未作为显示年代，按朝代「宋」录入。
- [新增] anon-jintang-xiaokai-c17（晋唐小楷八种拓本册，Met 41477）：id-3-2-04 选项 B。Met 年代为「17th century (?)」，按 century 录入。

## CMA 图档与 id 年代段（需总控确认）

- [图源] 以下 owner 作品的 CMA 主图不合规（aspect > 6 或 display 宽 < 500），改用同一登录号的馆方 alternate image（URL 形如 `<acc>_altN_web.jpg` / `_altN_print.jpg`，三档同一文件，均实测 200）：dongqichang-qingbian-1617（alt9，画面上半；主图宽 305）、badashanren-fish-rocks-c17（alt11；主图 aspect 7.6）、anon-streams-mountains-1100（alt4，卷首一段；主图 aspect 6.48）、chenjiru-four-poems-c16（alt27；主图 aspect 6.6）、yangyisun-lezhi-1871（alt1）。若合并脚本的 CMA 身份键或 URL 校验只认 `<acc>_web.jpg`，请放宽到 `_altN_` 形式；每个登录号本章只建了一条记录。
- [年代] 登记表 id 的年代段与馆方年代不一致（按指南以馆方年代填 date，id 沿用登记表）：
  - badashanren-fish-rocks-c17：CMA「mid- to late 1600s」→ 录 circa 1650–1699（按规则 id 应为 …-1650）。
  - ligonglin-longmian-c12：CMA「1100s–1200s」→ 录 circa 1100–1299；且馆方作者为「Follower of Li Gonglin」，记录 creators 写「李公麟追随者」，登记表 creator_zh「传 李公麟」请改。
  - chenjiru-four-poems-c16：CMA「1500s–1600s」（earliest 1558, latest 1639）→ 录 circa 1558–1639（按规则 id 应为 …-1558）。
  - shenzhou-tiger-hill-1490：CMA「after 1490」（earliest 1491）→ 录 range 1491–1509（按规则 id 应为 …-1491）。
  - mayuan-moonlight-nansong：CMA「late 1100s–early 1200s」，按朝代「南宋」录入以与 id 一致；馆方原名「舉杯邀月圖」，title.zh 写「举杯邀月图」（登记表 title_zh「月下把杯图」请改）。

## 术语

- [术语] 新增 3 条，已写入本章 glossary.json，待总控登记到 _terms.json：bo-zhe（波磔）、shi-shu-hua-yin（诗书画印）、nan-bei-zong（南北宗）。正文暂未用 `{{term}}` 引用这三条。
- [术语] colophon（题跋，owner 4.7）本章未引用，因 4.7 的 glossary 尚未写出。

## 视频

- [视频] 新建 vid-portland-chinese-album-formats（Portland Art Museum 官方频道讲座，全长 70:32），按 YouTube 章节「Formats of Chinese Painting」定 start 568 / end 891（5 分 23 秒）。oEmbed 200、playableInEmbed=true。
- [视频] 复用 2.8 的 vid-met-chinese-handscroll-1、2.5 的 vid-asian-art-appreciating-calligraphy，未新建记录。
- [视频] 清单备选 DLnenMYLJgY（The Met「Impact and Articulation」，56:36）无章节、内容偏当代抽象，定不出合适片段，未录入。

## 与并行章节的协调

- [依赖] 本章行书代表作原拟新建 mifu-wujiang-1095（Met 39919，DP118649_CRD），自检时发现 1.3 已用同一张图新建 mifu-wu-river-1095（见 1.3 的 _registry-additions.json）。为免「不同 id 同一张图」合并失败，本章撤回自建记录，改在 works.patch.json 为 mifu-wu-river-1095 写本章 note（标注按同一张 598 px 图量取）。**此 patch 依赖 1.3 的 owner 记录入库**；总控登记时请把 3.2 加进该条的 used_by。
