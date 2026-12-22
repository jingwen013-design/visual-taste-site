# 4.6 待总控处理事项（2026-11-25）

## 未入库 / 换掉的作品（登记表 owner 为 4.6，本章未写记录）

- [作品] anon-robe-a-la-francaise-1760（法式长袍，Met 159498）：Met web-large 实测宽 455 < 500（display_w ≥ 500 不满足），未入库。Commons 镜像按本次规则不访问。Rijksmuseum 的 robe à la française（BK-14581、BK-KOG-13、BK-2011-7、BK-BR-725-2）都只有正面图，承担不了"看背面华托褶"的角色，且 3.7 已用 Rijksmuseum 正面图讲 18 世纪廓形；辨认 id-4-6-04 的"立体裁剪"一项改由 vankerm-evening-gown-1894 承担。请从登记表删除该 id 或留待 Commons 解封后补。
- [作品] worth-evening-dress-1892（沃斯晚礼服，Met 157601）：Met web-large 宽 388 < 500，未入库；由新增 vankerm-evening-gown-1894 顶替（X 廓形）。
- [作品] anon-kimono-plum-1850（梅树纹和服，Met 45385）：Met web-large 宽 468 < 500，未入库；由新增 anon-noh-costume-1675 顶替（T 形平面、纹样跨中缝）。
- [作品] sargent-madame-x-1883（X 夫人，Met 12127）：Met web-large 宽 365 < 500，未入库；"穿着与人台"的角色由新增 breitner-girl-white-kimono-1894 承担；正文"延伸"里给了 Met 藏品页的普通链接。

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] vankerm-evening-gown-1894（晚礼服，范克姆夫人时装屋）：Rijksmuseum BK-1973-342，约 1894–1895。
- [新增] anon-noh-costume-1675（能剧戏服 縫箔）：CMA 1974.36。年代按 CMA 记录的 creation_date / tombstone「1675–99」录入；同页说明文字另有"first half of the 1700s"的说法，二者不一致，本章正文不写具体年份判断。若总控倾向不用有分歧的作品，可换 CMA 1916.10（Noh Costume (Surihaku)，1800–1850）。
- [新增] breitner-girl-white-kimono-1894（穿白色和服的女孩，布赖特纳）：Rijksmuseum SK-A-3584，1894。field = painting。
- [新增] anon-uncut-robe-1890（未裁剪的袍料）：CMA 1976.1088，c. 1890s（earliest 1890 / latest 1900，按 circa 1890–1900 录入）。

## 与登记表 / 清单不一致之处（已按来源页录入）

- anon-gazette-bon-ton-eros-1924：登记表 creator_zh 写"佚名插画家"。Rijksmuseum 记录为：after drawing by George Barbier（版面右下有签名 George Barbier 1924），printmaker anonymous，fashion house Worth，publisher Lucien Vogel。本章 creators 写巴尔比耶（原画）、沃斯时装屋（服装设计）、佚名（印制）。请同步登记表 creator_zh。三档 URL 按指南改为 500 / 1280 / 2560（清单原写 640 / 1400 / 2400）。
- anon-habit-a-la-disposition-1780：清单写"佚名（法国）"，Met API culture 为 Italian，正文按"意大利"写。
- dior-bar-1947（owner 3.7，登记表 status: planned）：本章只写 patch note。3.7 的 diagram_svg 尚未出，本章 note 的 annotations 为 []；3.7 定稿后若需要在示意图上加标注，再补。Met 记录的 objectName 是 Jacket（只登记上衣）。

## 术语

- [术语] draping（立体裁剪）、a-la-disposition（按位刺绣）：_terms.json 未登记；已写入本章 glossary.json（owner 申请 4.6）。正文暂未用 {{term}} 引用它们，登记后可把正文里的"立体裁剪""按位刺绣"改成短代码。

## 视频

- B 站：三条视频均写 bilibili: null。CHANEL 一条在 B 站搜索首条结果为非官方搬运；未能确认 CHANEL 是否有官方账号上传同一视频（第二次检索被 B 站拒绝），待人工复核。
- vid-met-worth-ball-gown-conservation 已由 2.6 录入，本章只在"延伸"里给链接，未建记录。
- 秀场视频属品牌当季内容，日后可能下架，复核周期宜短。
