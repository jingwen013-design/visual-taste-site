# 3.4 待处理事项（2026-11-25）

## 新增作品（已在本章 works.json 建完整记录，申请见 _registry-additions.json）

- [新增] moholynagy-konstruktion-1922（莫霍利-纳吉《构成》，Rijksmuseum RP-P-2023-75，IIIF jkHRS，PDM 1.0）：包豪斯单元原只有拜耶明信片（link_only），加这件 1922–1923 年的公版石版画作真图代表作。三档 500/1280/2560 当天实测 200，display 1280×1705。

## 引用他章已入库作品（本章写 patch，登记表 used_by 需补 3.4）

- [patch] morris-well-worlds-end-1896（owner 2.7）：本章代表作，写了 3.4 note（看的是 Met web-large 600 px 图，坐标相对该图）。

## 需要总控知道的核验情况

- [图源] Commons 三件（guimard-abbesses-entrance-1900、klimt-secession-poster-1898、hirt-national-parks-wildlife-1936）：按指令未访问 wikimedia.org。display 用缓存里已实测的 960px 档（status ok），thumb 用 500px，large 用 1920px；large 档在缓存中为 pending，large_w 填 1920 未实测，原图宽度也未知。若原图宽不足 1920，large 档需改为较小标准宽度。按指南原图 ≥ 1280 时 display 应为 1280px，此处沿用缓存的 960px。
- [许可] 上述三件的 Commons 许可模板（PD-old、CC BY 2.0、PD-USGov-WPA）与吉马尔照片署名「Alexander Baranov from Montpellier, France」、拍摄年 2012 取自阶段 0 清单，本次未能打开 Commons 文件页复核。克里姆特海报另有维也纳博物馆同作品（藏品 39893、224132）标 CC0 可作旁证；作者卒于 1918 年。
- [年代] guimard-abbesses-entrance-1900：建筑年代 1900、原为市政厅站、1974 年迁至阿贝斯广场，依据吉马尔研究会 https://www.lecercleguimard.fr/?p=2281 （RATP 官网对脚本 403）。id 年代段与 date.start 一致，无需改 id。
- [署名/年代] hirt-national-parks-wildlife-1936：美国国会图书馆目录（经检索，按规则未直接访问 loc.gov）只写「WPA Federal Art Project」、年代 1936–1939；美国国会大厦游客中心页面 https://www.visitthecapitol.gov/node/395 写作者 J. Hirt、1939 年。记录按两者合并：creators 列 J. 赫特（设计）与 WPA 联邦艺术计划（纽约，出品机构，海报底部印有此字样），date 取 1936–1939 区间，date.source_url 填国会图书馆 handle（未直接打开）。medium 无权威来源，填 null。
- [维也纳] klimt-secession-poster-1898：维也纳博物馆 39893 号为大幅（97 × 70 cm）版，页面未写明是否审查版，因此 accession、dimensions 填 null，只用其年代 1898 作 date.source_url。
- [link_only] bayer-bauhaus-ausstellung-1923、muellerbrockmann-der-film-1960、kare-mac-icons-1982：moma.org 对脚本与 WebFetch 返回 403，经检索确认条目存在；拜耶条目 MoMA 标题为「Bauhaus Ausstellung Weimar Juli - August - September 1923」、编号 107.2015.3，媒材与尺寸未能确认，填 null；卡雷、拜耶生卒未取权威页，life 填 null。sottsass-carlton-1981 经 Met API 全部核实（制造方 Memphis Milano）。
- [示意图] 四件 link_only 的 w- 示意图画的是该风格的「版面骨架」（中性文字、抽象几何），不是原作构图；note 里已向读者说明。
- [视频] 清单第二个候选 MoMA「Bauhaus Lab」（Shrc6dwjI5I，6 分钟）是展览配套的亲子工作坊记录，无法确认内容切题，未收。Susan Kare 在 YC Startup School 2026 的演讲（YC 官方频道，约 52 分钟）切题，但未能定出 15 分钟以内的起止秒数，也未取得视频 id，未收。

## 新术语（已写进本章 glossary.json，等总控登记到 _terms.json；正文未用 {{term}} 引用）

- [术语] vienna-secession（维也纳分离派）
- [术语] bauhaus（包豪斯）
- [术语] postmodernism（后现代设计）

## 版权受限说明

- 代表作 13 件，嵌入真图 9 件、link_only 4 件，真图率 69%（瑞士风格、后现代、数字时代代表作全在版权期，低于第二部分 70% 的要求属已知情况）。
- [2026-12-23 · D-83] 真图率补齐：引用 4.3 的 behrens-aeg-metallfadenlampe-1907、2.4 的 lissitzky-red-wedge-1919 作代表作，写 3.4 note；登记表已同步。现为 11/15（73.3%）。
