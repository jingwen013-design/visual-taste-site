# 4.7 中国书画 · 待处理事项（2026-11-25）

## 当日来源站状态

- [站点] 按总控指令，本章不请求台北故宫（npm.gov.tw）与 Wikimedia（任何 wikimedia.org 域名）。台北故宫 IIIF 按"不可用"处理。
- [站点] Met API、Met 图片（web-large 200；original 用 Range 请求 206，量出原图宽）、CMA 图片、YouTube oEmbed 均正常。Met 藏品网页本身返回 429（机器人校验），未取到网页说明文字，题跋与印章的判读只写画面上可直接读出的字与来源记录。

## Commons 副本（立轴，4 件）

- [作品] fankuan-travelers-song、guoxi-early-spring-1072、litang-whispering-pines-1124、nizan-rongxi-1372：图片为 Commons 上台北故宫藏品的 PD 副本。display 档按本机缓存（~/visual-taste-cache，2026-11-25 抓取，1280 宽）视为已实测，aspect 由缓存图量出；thumb（500px-）与 large（1920px-，倪瓒原图宽不足 1920 取 1280px-）未在本日请求，large_w 按标准宽度填写。Commons 恢复后请复测 thumb、large 两档。
- [作品] 上述 4 件的年代、尺寸、质地、馆藏号、款识与题跋内容取自 phase0 清单里记录的台北故宫详情页（Detail/1195、47、33、610），本日未重访；date.source_url 指向这些详情页。台北故宫恢复后，建议按清单所记 IIIF 基址换回馆方图（CC BY 4.0），标注坐标需相应复核（馆方图可能含装裱与色卡）。
- [作品] fankuan-travelers-song：台北故宫以"宋"标朝代，按登记表 id 的 song 代码录为"宋"（960–1279）。

## 手卷（不嵌 Commons 全卷图）

- [作品] huanggongwang-fuchun-1350、zhaomengfu-autumn-colors-scroll-1295：Commons 全卷图高度只有一两百像素、无法阅读，台北故宫 IIIF 不可用，两件都改为 link_only（license 仍为 PD），source_url 为台北故宫详情页（只写入、本日未请求），配自绘比例示意图 w-huanggongwang-fuchun-1350、w-zhaomengfu-autumn-colors-scroll-1295。C-LinkOnly 的说明文字"此作品仍在版权期"不适用于这两件，请搭站时对 PD 的 link_only 改用"图源暂不可用"之类的说法。台北故宫恢复后可按 IIIF 区域分段另建记录（可另建 group huanggongwang-fuchun）。
- [作品] 3.2 在 huanggongwang-fuchun-1350 的 used_by 里：它现在是 link_only，3.2 若需要嵌图请知悉。

## 新增与 group 变更

- [新增] guoxi-old-trees-start-1080（古木平远图·画心开端与隔水，Met DP167811）：读手卷用的卷首一段，已在本章 works.json 建完整记录，写入 _registry-additions.json。
- [新增] hangan-night-shining-white-colophons-750（照夜白图·画心与右侧题字，Met DP153679）：题跋判读练习用，已建完整记录。
- [group] guoxi-old-trees-1080 的 group 由登记表的 null 改为 guoxi-old-trees；hangan-night-shining-white-750 的 group 改为 hangan-night-shining-white（与新增记录串联）。请总控同步登记表。
- [作品] guoxi-old-trees-1080：Met 记录作者为 Guo Xi（无"传"字），本章按 Met 写"郭熙"，中文名按 Met 英文名意译为"古木平远图"（登记表 title_zh 为"窠石平遠圖"）。
- [作品] mayuan-scholar-waterfall-c13：Met 年代"early 13th century"，按 century 精度录 1200–1299，display"13 世纪初"。

## 未写记录 / 未使用

- [未用] cuibai-magpies-hare-1061（双喜图）：owner 为 3.2，3.2 正在并行生产、记录未落盘，本章不依赖它，未写 patch。
- [未用] huaisu-zixu-777：登记表中 4.7 只作备选，未使用。
- [未用] zhaomengfu-autumn-colors-1295（2.4 的画心图）：本地缓存无此图、不能访问 Commons，未能看图定标注，未写 patch；正文与 link_only 记录的 alternatives 中提及。

## 术语

- [术语] 新增 yin-shou（引首）、tuo-wei（拖尾）、ge-shui（隔水）、kuan-zhi（款识）、jian-cang-yin（鉴藏印）：_terms.json 未登记，已按总控要求写进本章 glossary.json，正文暂未用 {{term}} 引用它们。请总控登记（owner 4.7）。

## 视频

- [视频] vid-met-chinese-handscroll-1 已由 2.8 录入，本章只引用。新录 vid-met-chinese-handscroll-2、vid-npm-fuchun-listen：oEmbed 2026-11-25 均 200，频道为 The Met / 国立故宫博物院官方；duration 取 phase0 清单记录（10:44、6:42），未在浏览器里逐个播放。B 站未找到可确认的官方上传，写"暂无官方版本"。
- [术语] zhong-feng、ti-an、xing-qi（owner 2.5）与 handscroll（owner 2.8）虽在 _terms.json 登记，但 owner 章的 glossary.json 还没写出，合并报"术语不存在"；本章正文暂用纯文字"中锋、提按、行气、手卷"，owner 章补写后可改回 {{term}}。
- [合并] 在副本里试跑 merge + check（lenient）：4.7 只剩上面 5 个新术语未登记（严格模式会失败）和以下警告：两件新增作品不在登记表；wubin-greeting-spring-1600 的登记表 used_by 缺 4.7（本章写了 patch），请总控补上。
