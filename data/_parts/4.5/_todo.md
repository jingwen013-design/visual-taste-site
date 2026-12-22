# 4.5 待总控处理事项（2026-11-25）

## 建议改名（年代段与 date.start 不符，id 未改）

- [改名] anon-katsura-villa-c17 → 建议 anon-katsura-villa-1615：宫内厅官网 https://kyoto-gosho.kunaicho.go.jp/en/katsura-rikyu 记"约 1615 年至 1662 年前后"建成，已按 circa 1615–1662 录入。
- 其余 owner 作品年代与 id 一致：anon-pantheon-exterior-118（118–125，罗马市旅游局，与 2.2/2.4 一致）、anon-chartres-nave-1194（1194 年大火后重建 26 年，UNESCO）、wright-guggenheim-ramp-1959 / wright-guggenheim-skylight-1959（1959 年开馆，古根海姆官网）、kahn-kimbell-galleries-1972（1972 年建成，宾大建筑档案馆 Kahn 收藏页；kimbellart.org 对脚本与浏览器均返回 Cloudflare 校验页，未能取官网原文）。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] bechard-ramesseum-hypostyle-1870（拉美西姆神庙多柱厅，贝沙尔，CMA 2006.118，CC0）：辨认 id-4-5-01。
- [新增] bourne-pearl-mosque-aisle-1863（阿格拉珍珠清真寺廊道，伯恩，CMA 2024.5.42，CC0）：辨认 id-4-5-02。
- [新增] beato-abu-simbel-1860（阿布辛拜勒神庙，贝亚托，CMA 1992.307，CC0）：辨认 id-4-5-05。
- 三件均为 field: photography（作品记录对象是 19 世纪照片本身，作者为摄影师），所以不填建筑年代。

## 用途变化与登记表需更新的 used_by

- [用途] wright-guggenheim-skylight-1959：只用于辨认 id-4-5-04（notes 为 []），不作代表作，避免代表作精讲直接揭晓"怎么拍的"。
- [用途] anon-chartres-nave-1194：只作代表作，不再用于辨认。清单 id-4-5-01 问"拱顶约 37 米"，但这张照片的中殿拱顶在画框之外，无从凭画面判断，且 37 米未取到权威来源；改为拉美西姆多柱厅的"比例尺与深度"题。
- [用途] kahn-kimbell-galleries-1972：只作代表作。清单 id-4-5-05（光从拱顶缝来）与代表作精讲重复会泄题，撤掉；"穿孔铝反射板"未取到权威原文，精讲只写照片上看得见的"缝下吊着弯板"。
- [用途] miesvanderrohe-barcelona-pavilion-1929：只作代表作（patch）。清单 id-4-5-03（十字形钢柱）撤掉：miesbcn.com 页面未写柱子形状，3.6 精讲也已揭晓"屋顶压在柱子上"。
- [used_by] 本章写了 patch 但登记表 used_by 未列 4.5：anon-pantheon-oculus-118（owner 2.4，作"光"维度的嵌入真图代表作）；用于辨认、未写 patch 的 evans-gloucester-cloisters-1900（owner 2.1，id-4-5-03）。请把 4.5 加入两者 used_by。
- [未用] anon-pantheon-lightspot-118（owner 2.2，link_only）：登记表列 4.5 为代表作，本章改用同组的嵌入真图 anon-pantheon-oculus-118，光斑记录只以 {{worklink}} 出现，未写 patch。

## 图片与许可

- [核验] 本章 6 件 owner 的 Commons 照片：display 档取本地缓存（status ok）并看图定标注；thumb 用 500px、large 用 1920px 标准宽度，按本次规则未直接请求 Commons。若串行抓取进程发现某张原图宽不足 1920，请把 large 改为原图 URL 并改 large_w。
- [室内] 室内照片 anon-chartres-nave-1194、wright-guggenheim-ramp-1959、wright-guggenheim-skylight-1959、kahn-kimbell-galleries-1972：许可沿用阶段 0 清单 2026-11-25 对 Commons 文件页的核验；本章按规则不能访问 Commons，未能逐件复查文件页有无删除讨论模板，请抓取进程顺带复查。
- [备选] 室内照片若被删：古根海姆坡道 → 去掉该卡，流线维度由 vid-smarthistory-guggenheim 与巴塞罗那馆、桂离宫、太和殿承担；古根海姆天窗 → 辨认 id-4-5-04 改用缓存里已有的其他仰拍照片或撤题；金贝尔 → 由 anon-pantheon-oculus-118 与 ando-church-of-light-1989 讲光；沙特尔中殿 → bechard-ramesseum-hypostyle-1870 改作尺度代表作，辨认另找。
- [坐标] anon-pantheon-oculus-118、kahn-salk-court-1965 两条 patch 的标注：这两张图不在本地缓存里，本章没有亲眼看图，标注几何直接沿用 owner（2.4、2.6）已有标注的框和点，只改了文字，阶段 3 请在页面上复核。

## 视频

- 三段 Smarthistory 视频均 oEmbed 200、浏览器内 playabilityStatus OK 且可嵌入；B 站本次未查到官方或作者本人上传的版本，按规则写"暂无官方版本"。清单备选的 Fallingwater 官方短片（C3RTgK0zipY）未收。
