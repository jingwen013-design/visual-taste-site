# 3.3 摄影史 · 待办与说明（2026-11-25）

## 新增与替换（_registry-additions.json 已写）

- [新增] hine-sadie-pfeiffer-1908（纺纱女工萨迪·法伊弗，Rijksmuseum RP-F-2011-73，IIIF KnslI，region 裁去衬纸）：顶替 hine-addie-card-1910。原因：Met 2011.553.7 的 API 现为 isPublicDomain=false、primaryImage 为空，克利夫兰艺术博物馆的海因照片也都标 Copyrighted；Commons 上的 Met 镜像许可与机构现状不一致，按权利存疑处理。hine-addie-card-1910（本章 owner）未写记录，请总控从登记表移除或退役。
- [新增] eggleston-tricycle-memphis-1969（三轮车，孟菲斯，V&A PH.246-1981，link_only）：顶替 eggleston-memphis-tricycle-1971。原因：MoMA 藏品页对脚本与抓取工具均返回 403，无法核年代；V&A 页可达，年代 1969–1971，按 id 规则年代段取 date.start。旧 id 已写进 additions 的 replaces。

## 本章 owner 作品的改动

- [作品] strand-wall-street-1915：登记表记 embed image，本章改为 link_only。原因：权利存疑——Getty 标 Open Content，但克利夫兰艺术博物馆（1995.199.48.b）标 Copyrighted，荷兰国立博物馆（RP-F-2017-206-2）标作者继承人版权。来源页改用费城艺术博物馆 61618（标题、底片年代 1915、照相凹版、12.7 × 16.3 cm、1966-205-48(2) 取自该页数据）；自绘示意 w-strand-wall-street-1915.svg。
- [作品] daguerre-boulevard-du-temple-1838：不再写"原版毁于二战"。年代有 1837/1838、1838/1839 等说法，按 circa 1838 录入，date.source_url 用英文维基百科条目（未找到可达的机构页；smarthistory、smithsonianmag 对抓取 403）；institution 填 null。三档按 Commons 标准宽度（500/1280/1920）拼写，display 视为已实测（缓存 960 档 ok），aspect 取缓存 960×690。
- [作品] rothstein-dust-storm-1936、prokudingorsky-alim-khan-1911：Commons 图，按要求不请求 wikimedia.org；许可取自章节清单当日核验（PD-USGov-FSA，另据 2.2 _todo 带 Retouched picture 模板；PD-old-auto-expired），三档按 500/1280/1920 标准宽度拼写，aspect 取缓存实测。medium、dimensions、accession 无可达机构页可核，填 null（prokudin 的 medium 按三色分色合成写明）。
- [核对] talbot-scene-in-york-1845：CMA API 报 web 档 1078 px，实测下载为 750 × 621，按实测填。

## 他章作品

- [作品] lange-migrant-mother-1936、evans-allie-mae-burroughs-1936（owner 4.1，尚未入库）：本章不作代表作，只在正文提到兰格、埃文斯的名字，延伸里给兰格印片的 Rijksmuseum 页面链接。登记表里两件的 used_by 可去掉 3.3。
- [作品] 本章新用到的他章已入库作品：legray-effect-sun-1856（2.3，代表作 patch）、white-old-canal-1896（1.4，辨认 id-3-3-02 选项 A）、weston-pepper-30-1930（2.6，正文 worklink）。请总控在登记表 used_by 里补 3.3。cartierbresson-saint-lazare-1932 的 patch 标注坐标相对 2.8 已有的 w-cartierbresson-saint-lazare-1932.svg。

## 术语

- [术语] 新增并写入本章 glossary.json（_terms.json 未登记）：photogravure 照相凹版、documentary-photography 纪实摄影、street-photography 街头摄影、staged-photography 编排摄影。

## 视频

- [视频] vid-va-how-daguerreotype（V&A 官方，203 秒）、vid-smarthistory-migrant-mother（Smarthistory，413 秒）：oEmbed 200，频道归属确认，playableInEmbed true。B 站未找到官方版本。

## 其他

- [说明] 会话共用的临时目录里有其他章节代理的脚本；本代理两次误运行了一个同名的 gen_works.py（属于 3.6，输出到 data/_parts/3.6/works.json，内容即该脚本本身的产出），请 3.6 或总控复核该文件。
