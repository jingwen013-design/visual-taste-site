# 3.6 建筑 · 待处理事项（2026-11-25）

## 建议改名（date 定下后与 id 年代段不符；本章数据仍用原 id，请总控统一改名）

- [改名] anon-erechtheion-caryatids-bc421 → anon-erechtheion-caryatids-bc406：权威出处（UNESCO 雅典卫城评估文件 404.pdf）只给"Erechtheion, completed in 406"，未给始建年；按 406 年完工录入（precision year，start = −406）。若总控另找到给出始建年 421 的权威页，可改回区间并保留原 id。
- [改名] anon-sainte-chapelle-upper-1248 → anon-sainte-chapelle-upper-1241：Encyclopaedia Universalis 年表给出始建于 1241 年 9 月至 1244 年 5 月之间、1248 年 4 月 26 日祝圣；按"约 1241–1248 年"（circa）录入。官方站 sainte-chapelle.fr 只写"13 世纪中叶、不到 7 年建成"。
- [改名] anon-horyuji-c7 → anon-horyuji-680：UNESCO 评估文件 660.pdf 写西院四座古建筑"all date from 680-710"，按"约 680–710 年"（circa）录入。
- [改名] anon-taihedian-qing → anon-taihedian-1695：故宫博物院官网太和殿条目写明今日所见为康熙三十四年（1695 年）重建后的形制，始建于 1420 年；按 1695（year）录入。
- [改名] wright-fallingwater-1935 → wright-fallingwater-1936：官方年表 1936 年 4 月动工、1937 年 12 月主屋完工（客房 1939），按 1936–1937（range）录入。
- [改名] gehry-guggenheim-bilbao-1997 → gehry-guggenheim-bilbao-1993：馆方"建造"页写 1993 年 10 月至 1997 年 10 月建造，按 1993–1997（range）录入。
- 其余建筑 id 与年代一致：bramante-tempietto-1502（Turismo Roma：约 1502–1509）、borromini-sant-ivo-1642（Turismo Roma：1642–1660）、gropius-bauhaus-dessau-1925（UNESCO 729.pdf：1925–26）、miesvanderrohe-barcelona-pavilion-1929（miesbcn.com：1929，1986 重建）、anon-foguang-east-hall-857（UNESCO 1279.pdf：857，与 2.6 的 anon-foguang-dougong-857 一致）。

## 选图（owner 3.6 的决定，请转告 4.5）

- [选图] anon-taihedian-qing：未用清单的 Hall_of_Supreme_Harmony_2010.jpg（宽幅全景，960 档只有 189 px 高，看不清台基与屋顶），改用 4.5 清单拟用的 Hall_of_Supreme_Harmony.JPG（Gisling，2008，CC BY 3.0；本地缓存 1280 档 ok）。登记表 source_hint 需随之更新。4.5 若已按 2010 全景写了标注坐标，需按这张图重定。
- [选图] wright-fallingwater-1935：按登记表"优先 Highsmith"的提示，用 4.5 清单那张 Highsmith 全幅照片（Fallingwater,_also_known_as_the_Edgar_J._Kaufmann,_Sr.,_residence,_Pennsylvania,_by_Carol_M._Highsmith.jpg，PD，1280 档缓存 ok），不用 Fallingwater_2007.jpg。登记表 source_hint 需随之更新。
- [选图] miesvanderrohe-barcelona-pavilion-1929：同一 Commons 文件，display 用 1280 档（4.5 缓存 ok）。

## 图片档位

- Commons 图片未直接访问（限流规定）：display 档按本地缓存（status ok）取值，其中 9 件缓存为 960px 档，所以 display 用 960px、display_w 960；巴塞罗那馆、流水别墅、太和殿用 1280px。thumb 用 500px、large 用 1920px（按指令推定，未实测，large_w 写 1920）。阶段 4 复测时如原图宽不足 1920，large 改原图 URL 并改 large_w；如原图宽 ≥ 1280，display 可升到 1280px 档。
- CMA 七件：_web 与 _print 均由 CMA API 给出实际宽高；display_w、large_w、aspect 按 API 数值填写。

## 室内照片与许可复核

- [复核] anon-sainte-chapelle-upper-1248 为室内照片（法国无全景自由，但建筑与室内装饰为 13 世纪原构与 19 世纪修复，无在世作者版权）。本次未访问 Commons 文件页，未能复看删除讨论模板。
- [备选] 若该文件被删，代表作与封面可由 baldus-notre-dame-1852（封面）顶替，"墙变成光"改用 4.5 清单的 taber-chartres-nave-2019（若 4.5 已入库）或 Met / CMA 开放馆藏中的圣礼拜堂 19 世纪版画、照片。
- 全部 Commons 作品的许可、署名照搬本章清单 2026-11-25 的核实结论（license.note 已写明）。

## 新增作品

- [新增] thomson-yuen-fu-monastery-1873（约翰·汤姆森《Yuen Fu Monastery》，CMA 2026.63，CC0，碳素照片）：顶替 anon-horyuji-c7 在辨认题 id-3-6-05 的位置——法隆寺已在代表作精讲里讲明斗拱，作辨认题等于先给了答案。已在本章 works.json 建完整记录，并写入 _registry-additions.json。title.zh 用"闽江畔的 Yuen Fu 寺"，因未查到可靠中文寺名，暂不音译。
- anon-horyuji-c7 的 uses 只剩 representative。

## 他章作品引用

- 正文"在解决什么问题"段用 {{fig anon-foguang-dougong-857}}（2.6 已入库）作斗拱图例，用 {{worklink anon-pantheon-oculus-118}}（2.4 已入库）。登记表的 used_by 未列 3.6，请总控补。
- anon-foguang-east-hall-857 登记 group 为 anon-foguang，2.6 的 anon-foguang-dougong-857 group 为 null；同一建筑两张图，建议总控合并时给后者补 group。

## 术语

- 已写进本章 glossary.json、需总控登记到 _terms.json（owner 3.6）：pointed-arch（尖拱）、rib-vault（肋拱顶）、dome（穹顶）、caryatid（女像柱）、curtain-wall（幕墙）、free-plan（自由平面）、cantilever（悬挑）、kaijian（开间）。正文暂未用 {{term}} 引用它们，登记后可把正文相应首次出现处改成短代码。
- classical-orders、flying-buttress、dougong 为已登记的本章 owner 术语，short 有改写（zh 未改）。

## 视频

- 两条均为 Smarthistory 官方频道上传，oEmbed 200、playableInEmbed=true：G94jFWH8NSM（Gothic architecture explained，4:31）、nrRJkzXl4a4（The classical orders，11:08）。无官方中文字幕；B 站未找到官方上传，写"暂无官方版本"。未在浏览器里逐段观看，note 依据标题与清单描述撰写，阶段 3 请顺带核对。
