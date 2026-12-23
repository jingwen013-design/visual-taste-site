# 数据遗留事项（只列仍未解决的）

- 更新：2026-11-25 全站数据协调（DECISIONS D-66–D-75）之后重写。已解决的条目（术语缺词条、广重重量、2.6 三条 verified 的去向、id 年代段改名、万神殿年代统一、group 补齐、登记表并入 additions、退役条目、5.x 悬空引用、camera-angle 重复等）已删去，处理经过见 DECISIONS。 2026-12-19 Commons 串行复测完成后再删 4 条（D-76）：Commons 157 个 URL 待复测、室内照片删除模板复查、4.3 红楔子重量、4.5 万神殿与萨尔克坐标复核。
- 本文件不进数据、不在"待核"字样扫描范围（`docs/` 不扫描）。各章分片目录的 `_todo.md` 是写作时的历史记录，不再逐条维护。
- 2026-12-23 阶段 4 核验后修复（D-77–D-80）再删 2 条：Commons large 档位不规范（11 条已改合规）、3.7 两条 PDM 依据（kruysveldt 改 link_only，stapelveld 退役）。
- 现状（2026-12-23）：严格合并、构建、校验均通过（失败 0，警告 5 条均为第二部分字数超 6000）；全量图片体检 804/804、尺寸不符 0；外链 ok 1125 · dead 0 · blocked 20 · 台北故宫 8 条未检查。

## 全站

- [外链 · blocked] 20 条来源站拒绝脚本访问，需在真实浏览器点一遍（清单 `docs/LINKCHECK-REPORT.md`；MoMA 7 条优先）。
- [2.7] `mucha-job-1896` 年代依据页已下线，现链网页存档（D-81），找到其他机构页时替换。
- [B 站] 全部视频 bilibili 为 null；页面改给"在 B 站搜索（未核实官方上传）"链接（D-78）。48 条都未在 B 站人工核查官方上传，4.6 CHANEL 一条尤其值得人工确认。
- [视频] 3.6、4.7 的新视频只做了 oEmbed 与 playableInEmbed 检查，未在浏览器里逐段看；note 依据标题与清单写成。
- [正文字数] 2.1、2.2、2.3、2.5、2.8 超过 6000 字（6547–7183，构建只警告，D-62）。
- [生卒] 约 60 条记录有 `creators.life` 为 null（如高迪、伦勃朗、路易斯·康、毕加索、沃霍尔、波洛克、卡雷、拜耶等），来源页未载或对脚本 403，阶段 4 补。

- [真图率] 3.4、3.5 都是 11/15（73.3%），已到 15 件上限：任一件真图撤下就会跌破 70%（10/15）。
- [3.4] 约斯特·施密特 1923 年包豪斯展览海报（作者卒于 1948 年）若出现宽 ≥ 500 px 的开放图，可替换 `bayer-bauhaus-ausstellung-1923`；Commons 现有两个文件都只有 409 px。

## 坐标需重量

- [3.3] `cartierbresson-saint-lazare-1932` 的 patch 坐标相对 2.8 的 `w-cartierbresson-saint-lazare-1932.svg`，页面上复核一次。

## 年代与归属（阶段 4 抽查）

- [3.5] `brown-flesh-devil-garbo-1926`：公映日与摄影指导据英文维基百科，找到 AFI 等机构页时替换。

- [2.2] `ando-church-of-light-1989`：年代依据是 Google Arts & Culture 上安藤事务所发布的图文，有官方或机构页时替换。
- [2.2] `dou-night-school-1665`：Rijksmuseum 只给「before 1665」，现录 circa 1665，display「1665 年以前」。
- [2.6] `zumthor-vals-wall-1990`：官方站 403，现按 decade 录 1990 年代；取到官方或州文物登录页后改确切年份并改 id。
- [2.8] `songguangzong-hanyu-couplet-nansong`（Met 只写 Song）、`nardunbu-horsemanship-shunzhi-1662`（Met period 与题记矛盾）、`wubin-greeting-spring-1600`（中文名为英文直译）。
- [3.2] Met 作品中文名为按馆方英文名直译（竹禽图、紫荔图、晋唐小楷八种、篆书对联）；`anon-purple-lychees-song` 按"宋"录入。
- [3.3] `daguerre-boulevard-du-temple-1838`：年代出处为英文维基百科条目（无可达机构页）；`rothstein-dust-storm-1936`、`prokudingorsky-alim-khan-1911` 的 medium / dimensions / accession 为 null。
- [3.4] `hirt-national-parks-wildlife-1936`：作者与年代合并自 LoC 目录（未直接访问）与国会大厦游客中心页；`klimt-secession-poster-1898` 未确认是否审查版。
- [3.7] `anon-qing-jifu-1796`：CMA creation_date 1775–1799 与 culture「嘉庆」只在 1796–1799 重叠，现按重叠区间录入。`joles-crepe-dress-1930`、`kruysveldtdemare-dress-jacket-1952` 已改 link_only（D-77）；`pichenot-robe-charmeuse-1913` 作者卒年查不到，法国一侧公有领域无法确认（美国已过期），仍嵌入。
- [4.3] `bradley-chapbook-blue-lady-1894` 公有领域依据与 Met 不同（收藏机构已改记库珀·休伊特，D-79）；`nightingale-causes-of-mortality-1858` 扫描来源另有 CC BY-NC-SA 声明（D-74）。
- [4.4] 火车大劫案两条只知 Commons 标 Public domain，未读到具体 PD 模板名。
- [4.6] `anon-noh-costume-1675`：CMA 记录内 1675–99 与"first half of the 1700s"两说并存，正文未写具体年份。
- [4.7] 范宽、郭熙《早春图》、李唐、倪瓒四件立轴用 Commons 上台北故宫藏品的 PD 副本，年代、尺寸、题跋取自 phase0 清单所记台北故宫详情页（本轮未重访）；台北故宫恢复后建议换回馆方 IIIF 图（CC BY 4.0），标注坐标需复核。

## 退役作品（登记表 `retired`，77 条）

- 恢复办法：把条目从 `retired` 移回 `works`、指定 owner、写完整记录；`retired_reason` 与 `restore_info` 写明原因和原始来源。
- 本轮新退役 26 条（D-70）：台北故宫 10 件（百骏图、双喜图、邓石如隶书联、自叙帖、宋徽宗诗帖、九成宫、寒食帖局部、王铎拟古帖、吴昌硕篆书联、祭侄文稿）；Commons 三档未齐 4 件（雅典学院、康定斯基《构成第七号》、马列维奇《黑色方块》、达·芬奇《三王来拜》）；Met web-large 不足 500 px 7 件（杜乔、萨达节、卡梅伦 Met 版、法式长袍 1760、沃斯晚礼服 1892、梅树纹和服、X 夫人）；奥沙利文、海因 Addie Card、诺斯费拉图 seek=600、文徵明行书、加尔桥各 1 件。
- 此前退役的 50 条见 DECISIONS D-52 与登记表。
- 2026-12-23 退役 1 条：`stapelveld-ensemble-1948`（1948 年，超出本站公有领域线，D-77）。
