# 2.6 待总控处理事项（2026-11-25）

## 未入库 / 换掉的作品

- [作品] nizan-rongxi-1372（容膝斋图）：台北故宫 IIIF（iiifod.npm.gov.tw）当日连续 3 次连接被重置，停 65 秒后重试 1 次仍被重置，按速率规则停止访问该站。未写 verified，未入库。按清单退路，干笔角色改由 Met 倪瓒《江渚风林图》（nizan-wind-trees-1363）承担。登记表里该 id 的 owner 仍是 2.6，请总控决定删除登记或留待复测（复测时按画上 1372 年纪年录入，date.source_url 填依据页）。
- [作品] huanggongwang-fuchun-yuan（富春山居图·无用师卷）：同上，台北故宫断连，未入库；改用 Met 王蒙《素庵图》（wangmeng-simple-retreat-1370）承担"同一种笔触叠成面"的角色。
- [作品] guoxi-early-spring-1072（早春图，owner 2.2）：本章原打算写 patch note 并用于 cmp-2-6-01；因台北故宫断连，本章看不到图、无法定标注坐标，未写 patch，也不在本章任何段落和练习中引用。绢本湿墨的角色改由 Met 传屈鼎《夏山图》（quding-summer-mountains-1050）承担。请把 2.6 从该条 used_by 中移除。
- [作品] balenciaga-evening-dress-1964（巴黎世家晚礼服，link_only）：Met API 无图（isPublicDomain=false），Met 网页对脚本与抓取工具都返回 429，本次无法看到原物，示意图和讲解都无法核对，未入库。请把它从登记表删除或留给 4.6。
- [退路未用] 清单的退路是"换 Met 的龚贤"。龚贤《寒山图》已是本章陌生作品分析的专用作品（全站只能出现一次），再用龚贤别的作品做精讲会削弱"陌生"，所以改用 Met 的倪瓒、王蒙、传屈鼎（均 CC0，用 Commons 上 Met OA 的高分辨率镜像）。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] nizan-wind-trees-1363（江渚风林图，倪瓒）：Met 41154，画上纪年 1363（Met 记录同）。
- [新增] quding-summer-mountains-1050（夏山图，传屈鼎）：Met 39915，约 1050。
- [新增] wangmeng-simple-retreat-1370（素庵图，王蒙）：Met 39550，约 1370。图包含装裱（Commons 文件不可做区域裁切），标注坐标相对整张图。
- [新增] huangtingjian-lianpo-1095（草书廉颇蔺相如传，黄庭坚，局部）：Met 39918，约 1095；用作"飞白"的书法入口，进先看再讲与精讲。

## 图源改动（同一作品，图改为 Commons 上 Met Open Access 的同图镜像）

Met web-large 只有约 600 px，以下作品要么宽度不足 500（违反 display_w ≥ 500），要么讲解依赖纸纹、笔触细节，已改用 Commons 镜像（许可按 Commons 文件页：CC0）：

- seurat-aman-jean-1882 → File:Aman-Jean (Portrait of Edmond François Aman-Jean) MET DP158522.jpg（2975 px）。cmp-2-6-03、cmp-2-6-08 因此不再压在 600 px 图上；cmp-2-6-08 的 crop 宽 0.32 × large_w 1920 = 614 ≥ 600。
- vangogh-wheat-cypresses-1889 → File:Wheat Field with Cypresses MET DT1567.jpg（3811 px，Met 早期拍摄，与 Met 当前主图 DP-42549-001 不是同一张照片）。
- talbot-fruit-sellers-1845 → File:The Fruit Sellers MET DP148630.jpg。
- worth-fancy-dress-1870（Met web-large 宽 372）、anon-wool-cloak-1825（宽 338）、anon-linen-shirt-1780（宽 455）、gongxian-wintry-mountains-1679（宽 265）→ 对应 Commons 镜像。
- anon-kosode-cherry-fence-1650 仍用 Met（web-large 599 px，Commons 镜像只有 578 px）。

## 给 owner 2.5 的提示（本章不改别章）

- delamotte-upper-gallery-1854：本章 patch 标注是在 Met web-large（523 × 625）上定的；Commons 有同图镜像 File:The Upper Gallery MET DT247693.jpg（3107 × 3710，CC0，宽高比相同），2.5 若换镜像，本章坐标仍然有效。
- ingres-madame-ingres-1814：cmp-2-6-03 只需要看出 B"大片纸面空着"，600 px 足够；如 2.5 想换高清，Commons 有 File:Madame Jean-Auguste-Dominique Ingres, née Madeleine Chapelle MET DP806755.jpg（2551 px，CC0）。

## 被限流、未能实测 200 的 URL（三档里的个别档，文件在 Commons API 中存在且尺寸已知）

Commons 对"原图"直链（非缩略图）连续返回 429，Retry-After 600；隔 10 分钟以上重试 2 次仍 429，按规则停止。以下三条按 schema 档位规则必须用原图 URL，需在阶段 3 体检页（/about/check/）以浏览器加载确认：

- anon-wool-cloak-1825 的 large（原图 1349 px）：https://upload.wikimedia.org/wikipedia/commons/7/7b/Cloak_MET_1972.78.2_F.jpg
- zumthor-vals-wall-1996 的 large（原图 1600 px）：https://upload.wikimedia.org/wikipedia/commons/d/d9/Therme_Vals_wall_structure%2C_Vals%2C_Graub%C3%BCnden%2C_Switzerland_-_20040530.jpg
- gongxian-wintry-mountains-1679 的 display 与 large（原图 595 px）：https://upload.wikimedia.org/wikipedia/commons/e/e3/%E6%B8%85_%E9%BE%94%E8%B3%A2_%E5%86%AC%E6%99%AF%E5%B1%B1%E6%B0%B4%E5%9C%96_%E8%BB%B8_%E7%B4%99%E6%9C%AC-Wintry_Mountains_MET_DT6306.jpg（thumb 500px 档已 200）。陌生作品分析的参考分析是对照 500 px 档看图写的。
- 这三件的 verified 写了 2026-11-25（许可、作者、年代、其余档位已核），请总控决定是否在体检通过前暂缓。

## 年代

- zumthor-vals-wall-1996：官方网站 7132.com 对脚本返回 403；常见来源互相矛盾（多数写 1996 年落成，Britannica 名单页写 1998 年完工）。为不凭记忆取一个年份，date 按 decade 录为"1990 年代"（1990–1999），date.source_url 填 Britannica 名单页。若总控能取到官方或州文物登录页，请改为确切年份。
- 室内照片风险（M18）：Commons 2024 年已按"瑞士全景自由不含室内"删除"Category:Therme Vals"下 5 张室内照片（Commons:Deletion requests/Files in Category:Therme Vals）。本章所用文件看图确认是**外立面**，文件页未见删除模板，part_label 因此写"外立面：石墙"（登记表提示为"室内：石墙"，与图不符）。
- [备选] 如该文件被删，先看再讲的位置用 kahn-salk-court-1965 顶替，cmp-2-6-06 需换题。
- kahn-salk-court-1965：1965 年启用，依据 salk.edu 虚拟建筑导览页。
- anon-foguang-dougong-857：857 年，依据 UNESCO 世界遗产咨询机构评估报告（whc.unesco.org/archive/advisory_body_evaluation/1279.pdf，原文"built in 857AD"）。
- 伦勃朗、路易斯·康、卡尔弗特·琼斯的生卒年：来源页未直接给出，按"不凭记忆"写 null。

## 术语

- _terms.json 尚不存在。本章 glossary.json 按本章为 owner 提交了 6 条候选，请总控登记：actual-texture（真实质感）、visual-texture（视觉质感）、impasto（厚涂）、fei-bai（飞白）、raking-light（掠射光）、truth-to-materials（材料诚实）。注意 1.2 清单草案也用了 actual-texture / visual-texture 两个 id，owner 请总控定；fei-bai 也可能被 2.5 / 2.8 使用。

## 视频

- vid-met-van-gogh-materials-process：48 分钟讲座，起止 744–1011 秒取自 YouTube 页面自带的章节标记「Painting techniques」，本次未逐段观看。
- 三条视频的 B 站版本本次未人工查找，一律 bilibili: null + "暂无官方版本"。
