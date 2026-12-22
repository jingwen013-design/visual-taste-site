# 01 远程图片与视频来源：引用方式与许可核实

- 核实日期：2026-11-25（下文的"实测"都指当天的请求结果）
- 适用范围：视觉审美训练站（手机优先的静态站，作品图远程热链，不存进仓库）。媒体方案见 `VISUAL_TASTE_SPEC.md` 第 5 节
- 测试方法：
  1. 用 `curl -I` 或 GET 请求真实图片 URL，看状态码、`Content-Type`、`Access-Control-Allow-Origin`；请求带第三方 `Referer`/`Origin`（`https://x.github.io`）。
  2. 真实浏览器测试：在 `https://example.com` 页面里用 `new Image()` 加载图片，分两种情况：普通加载（对应 `<img>` 与 CSS 滤镜），以及 `crossOrigin="anonymous"` 加载后在 canvas 上调用 `getImageData`（对应"改一处"里的画布裁切）。
  3. 图片只发 HEAD 请求，或临时下载到系统临时目录量尺寸，量完立即删除。仓库里没有存任何图片。
- 标记说明：**实测**＝当天亲自请求验证过；**文档**＝依据官方页面；**未能核实**＝没能验证，建议暂不使用。

> **v1.1 修订（2026-11-25，依据架构评审 M3、M8、M16、M18）**：
> - **入库 URL 的三档写法以 `03-schema.md` 2.2.1 的表为准，全站只有这一种写法**（第 7 节第 3 条已改）。下文各节实测示例中的 800、843、1600、`!800,800`、`,1200` 等宽度只是当天测试用的请求，**不得照抄入库**。
> - 本站不用 canvas、不读像素（D-13）。下文关于 CORS 与 canvas 的实测保留作背景，**对本站没有任何行为差别**；不记录、不使用 `canvasOk` 之类字段。
> - 访问来源站的 UA 与速率规则以 `docs/PRODUCTION-GUIDE.md` 第 11 节为准（通用 UA，不含个人信息，不伪装浏览器）。

> 重要的环境说明：本机出口 IP 访问芝加哥艺术博物馆（artic.edu）、美国国会图书馆（loc.gov / tile.loc.gov）、NGA 网站（nga.gov，不含 api.nga.gov）时，被 Cloudflare 拦截（403 `cf-mitigated: challenge`，浏览器显示 "Sorry, you have been blocked"）。WebFetch 的出口也一样被拦。这很可能只针对数据中心 IP，普通手机用户未必受影响，但我无法证明这一点。所以这三处的图片 URL **没有实测通过**，下文按"慎用"处理，并给出替代路径。

---

## 1. 来源白名单总表

**本站实际规则以 D-13 为准：改一处与带 `view` 的对比只用 PD、CC0，只用 CSS，不用 canvas。** 下表"改一处"一列保留作背景，含义是：许可是否允许演绎，以及技术上能不能用 canvas。CSS 滤镜对任何能显示的图都能用；canvas 裁切或取像素需要服务器返回 `Access-Control-Allow-Origin`，并且 `<img>` 要加 `crossorigin="anonymous"`。

| 来源 | 许可范围 | 可否热链 | 推荐 URL 形式 / 尺寸参数 | CORS | 署名写法 | 改一处 | 依据 | 注意事项 | 结论 |
|---|---|---|---|---|---|---|---|---|---|
| Wikimedia Commons | 逐文件看：PD / CC0 / CC BY / CC BY-SA（站方不收 NC、ND） | 可（官方"不推荐但可行"）；实测 200 | `upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/<W>px-<File>`，**W 只能取标准宽度** 20/40/60/120/250/330/500/960/1280/1920/3840 | 有 `*`（实测，canvas ok） | 作者、标题、许可（附许可链接）、"via Wikimedia Commons"、文件页链接 | PD/CC0/BY/BY-SA 可以，BY-SA 的演绎结果需同许可 | mediawiki.org/wiki/Common_thumbnail_sizes；commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia；Commons:Licensing | 非标准宽度（如 800px）**返回 400**；`Special:FilePath?width=` 经过两次跳转，**没有 CORS**；API 有限流 | **可用（首选）** |
| 大都会 Met | `isPublicDomain=true` 的作品图为 CC0 | 可；实测 200 | `images.metmuseum.org/CRDImages/<dept>/web-large/<file>.jpg`（约 600px 长边）；`.../original/...`（原图，数 MB） | 有 `*`（实测，canvas ok） | 作者、标题、年代、"The Metropolitan Museum of Art"、CC0、对象页链接 | 可以 | metmuseum.github.io；metmuseum.org/policies/image-resources | **v1 search 已于 2026-10-01 下线**，改用 v1.1；非 PD 作品的 `primaryImage` 为空 | **可用** |
| 荷兰国立 Rijksmuseum | 多数作品图为公有领域标记（PDM 1.0），元数据 CC0；少数 CC BY 4.0 或受限 | 可；实测 200 | IIIF：`iiif.micr.io/<id>/full/800,/0/default.jpg`（宽度可任意取） | 有 `*`（实测，canvas ok） | 作者、标题、年代、"Rijksmuseum, Amsterdam"、Public Domain、对象链接 | PDM/CC0 可以 | data.rijksmuseum.nl/docs/search；data.rijksmuseum.nl/policy | 旧 API `rijksmuseum.nl/api/...` 实测 404（已停用）；新 API **不需要 key** | **可用** |
| 芝加哥 AIC | `is_public_domain=true` 的作品图为 CC0 | 官方明确"更希望你热链"（文档） | `www.artic.edu/iiif/2/<image_id>/full/843,/0/default.jpg`（官方推荐 843；大图 1686） | 未能实测 | 作者、标题、年代、"Art Institute of Chicago"、CC0 | 可以（许可层面） | GitHub: art-institute-of-chicago/data-aggregator `docs/.sections/preface.md` | **本环境被 Cloudflare 拦截，图片没有加载成功** | **慎用**（优先找 Commons 镜像） |
| 克利夫兰 CMA | `share_license_status=CC0` 的作品图 | 可；实测 200 | `openaccess-cdn.clevelandart.org/<acc>/<acc>_web.jpg`（长边 900）；`_print.jpg`（长边 3400，约 5MB） | **没有 CORS**（实测：canvas 加载失败） | CC0 不要求署名；建议写作者、标题、年代、"The Cleveland Museum of Art"、CC0 | 许可允许，但**只能用 CSS 滤镜**，不能用 canvas | clevelandart.org/open-access；openaccess-api.clevelandart.org | API 不需要 key | **可用**（改一处仅限 CSS） |
| 美国国家美术馆 NGA | 开放获取图像为 CC0（`openaccess=1`） | 可；实测 200 | `api.nga.gov/iiif/<uuid>/full/!800,800/0/default.jpg` | 有 `*`（实测，canvas ok） | 作者、标题、年代、"Courtesy National Gallery of Art, Washington"、CC0 | 可以 | nga.gov/terms-and-notices；github.com/NationalGalleryOfArt/opendata | 受限图（`openaccess=0`、`maxpixels=900`）大图请求返回 303；nga.gov 网页本身被 Cloudflare 拦截 | **可用** |
| 台北故宫 NPM | 低阶图（约 100 万像素）为 CC0；中阶图（约 600 万像素）与文字为 CC BY 4.0 | 可；实测 200 | IIIF：`iiifod.npm.gov.tw/iiif/2/<dir>%2F<file>/full/800,/0/default.jpg` | 有 `*`（实测，canvas ok） | 「品名。國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw」 | 可以，需署名（按 CC BY 处理） | digitalarchive.npm.gov.tw/opendata（页脚"網站資料開放宣告"） | 官网下载按钮带**验证码**，不要走下载；直接用 IIIF。IIIF 的 full 尺寸约等于中阶图，所以**一律按 CC BY 4.0 署名** | **可用（中国书画首选）** |
| 美国国会图书馆 LoC | FSA/OWI 等多为 "No known restrictions"；逐条看 Rights Advisory | 未能实测 | `tile.loc.gov/storage-services/service/pnp/fsa/8b29000/8b29500/8b29516v.jpg` 之类 | 未能实测 | 摄影师、标题、年代、"Library of Congress, Prints & Photographs Division, [数字 ID]" | 联邦政府作品为 PD，可以 | loc.gov FSA/OWI 集合介绍页（搜索摘要） | **本环境 403（Cloudflare）**；改用 Commons 上的 LoC 镜像（文件页会注明 LoC 数字 ID） | **慎用**（走 Commons） |
| Unsplash | Unsplash License（自有许可，不是 CC）：可商用、可修改，不要求署名；不得原样售卖，不得汇编成竞品 | 可；官方 API 规则**要求**热链 `images.unsplash.com` | `images.unsplash.com/photo-<id>?w=800&q=75&auto=format` | 有 `*`（实测，canvas ok） | 「Photo by 作者 on Unsplash」，附作者页和图片页链接 | 许可允许修改 | unsplash.com/license；help.unsplash.com/en/articles/2511271 | 只用页面标 "Free" 的图，**排除 Unsplash+**；只用于当代示例，不能用作名作的替代 | **可用（当代示例）** |
| Smithsonian Open Access（含 Cooper Hewitt、Freer/Sackler） | `media.usage.access=CC0` 的条目 | 可；实测 200 | `ids.si.edu/ids/deliveryService?id=<id>&max=800`；或 IIIF `ids.si.edu/ids/iiif/<id>/full/800,/0/default.jpg` | 有 `*`（实测，canvas ok） | 作者、标题、年代、所属单位（如 Cooper Hewitt, Smithsonian Design Museum）、CC0 | 可以 | api.si.edu/openaccess（需 api.data.gov key） | API **需要 key**（我只用过公开的 `DEMO_KEY` 做测试，没有注册）；选图可在网页上做 | **可用（平面设计、设计史首选）** |
| Getty Museum Open Content | 公有领域作品图为 CC0（2024 年起），元数据 CC0 | 可；实测 200 | IIIF：`media.getty.edu/iiif/image/<uuid>/full/800,/0/default.jpg` | 有 `*`（实测，canvas ok） | 作者、标题、年代、"J. Paul Getty Museum"、CC0 | 可以 | data.getty.edu（Linked Art JSON）；getty.edu Open Content FAQ；creativecommons.org 2024-03-13 公告 | 早期摄影馆藏很强 | **可用** |
| Internet Archive | 上传者自己声明（常见 PDM），**不可靠** | 缩略图和嵌入实测 200 | `archive.org/services/img/<identifier>`（180px 缩略图）；`archive.org/embed/<identifier>` | 缩略图没有 CORS | 片名、导演、年份、"Internet Archive"、PD 理由 | 只在按年份确认为 PD 时可以 | archive.org advancedsearch（实测） | 许可字段经常缺失；同一部片有多个来源不明的版本 | **慎用**（电影优先用 Commons） |
| Europeana | 逐条看 `rights` 字段 | 图片托管在各提供机构，差异大 | API 返回 `edmIsShownBy`/`edmPreview` | 未测 | 按条目 | 按条目 | api.europeana.eu（实测：无 key 时 401） | API **需要 key**（公开演示 key `api2demo` 能用）；图片 URL 稳定性未核实 | **慎用**（只作检索入口，真正引用回到原机构或 Commons） |
| V&A | 自有条款：只限**非商业**使用，数字用途最大 768px，V&A 内容不超过作品的 25% | — | — | — | — | 不允许 | vam.ac.uk/info/va-websites-terms-conditions | 不在本项目接受的许可列表里 | **不可用**（仅作跳转链接） |
| Paris Musées（含 Galliera 时装馆） | 2020 年起，无版权的二维作品高清图为 CC0 | 未能实测（网页是 JS 渲染） | — | — | — | — | parismusees.paris.fr 开放内容公告；creativecommons.org 2020-01-10 | API 需要 token；Galliera 服装是否在 CC0 范围内未能确认 | **未能核实，暂不用** |
| 纽约公共图书馆 NYPL | 有"公有领域"筛选 | 未能实测（页面空白，可能被拦） | — | — | — | — | — | 时装版画价值高 | **未能核实，暂不用**（改用 Commons 或 Rijksmuseum 的时装版画） |
| ColBase（日本国立文化财机构） | 二手资料称：依政府标准利用规约 2.0，与 CC BY 4.0 兼容，可加工，需注明出处 | 未能实测（JS 页面无法加载） | — | — | — | — | bunka.go.jp 文化财活用センター解说；kyohaku.go.jp PDF（寄托品除外） | 利用规约原文没读到 | **未能核实，暂不用** |
| 日本国立国会图书馆 NDL、耶鲁英国艺术中心 YCBA、LACMA、明尼阿波利斯 Mia | — | 未测 | — | — | — | — | — | 时间有限，没有核实 | **未能核实，暂不用** |

---

## 2. 各来源操作指引

### 2.1 Wikimedia Commons（总兜底来源）

**找作品**：在 commons.wikimedia.org 搜作品名或作者名。博物馆官方批量上传的文件（如 "Google Art Project"、"Met Open Access"、"LOC fsa.xxxx"）元数据最可靠。

**确认许可**（文件页的 "Licensing" 一节；或用 API）：
```
https://commons.wikimedia.org/w/api.php?action=query&titles=File:<文件名>&prop=imageinfo&iiprop=url|extmetadata|size|mime&iiurlwidth=960&format=json&origin=*
```
看 `extmetadata` 里的这几项（实测字段名）：
- `LicenseShortName`：例如 "Public domain"、"CC BY-SA 4.0"
- `LicenseUrl`
- `UsageTerms`
- `AttributionRequired`
- `Artist`：带 HTML，要去掉标签
- `DateTimeOriginal`
- `Credit`：常含收藏机构和原始来源

**处理规则**：
- 遇到 NC、ND、"fair use"、"non-free"、"Copyrighted free use but…"，或文件带"删除讨论（deletion request）"模板，一律不用。
- 公有领域法域规则（文档 Commons:Licensing）：Commons 只收"**在美国并且在来源国**都属于公有领域"的作品。例外是公有领域二维平面作品的忠实复制件：不管哪国的复制者，Commons 都视为 PD（依据美国 Bridgeman 判例）。文件页上的 PD 模板会写明理由，常见的有 `PD-old-100`、`PD-US-expired`、`PD-Art`、`PD-USGov`（联邦政府作品）。把这个理由记进 `works.json` 的许可字段。

**拼 URL**（实测）：
- 缩略图：`https://upload.wikimedia.org/wikipedia/commons/thumb/<a>/<ab>/<File>/<W>px-<File>`。其中 `<a>/<ab>` 是文件名 MD5 的前 1 位和前 2 位，直接从 API 返回的 `thumburl` 复制，不要自己算。
- **W 只能取标准宽度** `20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920, 3840`。实测 800、640、600、400、300、1024、2560 都返回 **HTTP 400**，错误页写着 "Use thumbnail sizes listed on https://w.wiki/GHai"。依据：mediawiki.org/wiki/Common_thumbnail_sizes，这是 2025–2026 年推行的规则（Phabricator T360589）："Direct requests are rejected unless they use a standard size"。
- 入库档位（03-schema 2.2.1）：thumb `500px-`；display `1280px-`（原图宽不足 1280 用 `960px-`，不足 960 用原图 URL）；large `1920px-`（原图宽不足 1920 用原图 URL）。影片帧：`500px-seek%3D<秒>-` / `960px-seek%3D<秒>-` / `1280px-seek%3D<秒>-`。
- API 现在返回的 `thumburl` 主机是 `thumb.wikimedia.org`，还带 `utm_` 参数。`upload.wikimedia.org/.../thumb/...` 同样可用（两者实测都是 200 且有 CORS）。存进 `works.json` 时去掉 `?utm_...`，统一用 `upload.wikimedia.org`。
- `Special:FilePath/<File>?width=N` 会先 302 跳到 `Special:Redirect`，再 301 跳到最近的标准宽度（实测 800 落到 960）。但跳转链里的 commons.wikimedia.org 那一跳没有 CORS，实测 canvas 加载失败。**不要用 FilePath 作 `src`**。
- 原图：API 的 `url` 字段（`upload.wikimedia.org/wikipedia/commons/<a>/<ab>/<File>`）。原图可能有几十 MB，只作为"查看原图"的链接，不要直接嵌入。
- **视频帧（电影剧照替代）**（实测）：`.../thumb/7/78/Nosferatu_%281922%29.webm/960px-seek%3D600-Nosferatu_%281922%29.webm.jpg` 返回第 600 秒那一帧。不带 seek 的 `960px--<File>.webm.jpg` 返回默认帧。宽度同样只能取标准值，实测 800 返回 400。

**限流与 User-Agent**：
- 浏览器端热链不受影响，浏览器自带 UA。
- Wikimedia 的 UA 政策（foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy）建议格式"工具名/版本 (联系 URL 或邮箱)"。**本项目未获用户同意前不附任何联系方式**，统一用 `VisualTasteSite/0.1 (educational static site; link checker)`，因此按"无法识别的客户端"的限额放慢：API 请求每 7 秒不超过 1 次（见 PRODUCTION-GUIDE 第 11 节）。
- 实测：UA 里没有联系方式时，连续约 6 次请求就收到 **429**（"You are making too many requests"）。文档 mediawiki.org/wiki/Wikimedia_APIs/Rate_limits（2026 年新规）规定：无法识别的客户端每分钟 10 次，合规 UA 或浏览器每分钟 200 次。
- 媒体下载并发不超过 2（wikitech.wikimedia.org/wiki/Robot_policy）。
- 用 `titles=A|B|C` 一次查多达 50 个文件。

**热链政策**：Commons:Reusing_content_outside_Wikimedia 原文写 hotlinking "is also possible, but is not recommended"。没有禁止，Referer 也不限制（实测带任意 Referer 都是 200）。

**实测通过的示例**：
- `https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/960px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg`（PD，960×760，canvas ok）
- `https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Lange-MigrantMother02.jpg/960px-Lange-MigrantMother02.jpg`（Dorothea Lange《Migrant Mother》1936，PD，LoC fsa.8b29516）
- `https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Nosferatu_%281922%29.webm/960px-seek%3D600-Nosferatu_%281922%29.webm.jpg`（《诺斯费拉图》1922 片中一帧，PD）

### 2.2 大都会艺术博物馆 Met Open Access

**找作品**：
- 网页上筛选 "Open Access"（图左下角有 OA 图标）。
- 或调 API。**注意 `/public/collection/v1/search` 已于 2026-10-01 下线**（实测返回下线说明），改用：
  ```
  https://collectionapi.metmuseum.org/public/collection/v1.1/search?q=<关键词>&limit=20&offset=0
  ```
  返回 `{"total":…, "objectIDs":[…]}`。实测加 `isPublicDomain=true` 后 total 不变，说明这个参数被忽略，**必须逐件查 object**。

**确认许可**：
- 调 `https://collectionapi.metmuseum.org/public/collection/v1/objects/<id>`，看 `isPublicDomain`。true 就是 CC0。
- false 时 `primaryImage` 为空，`rightsAndReproduction` 给出版权方。实测例子：毕加索《格特鲁德·斯坦因像》1905–06，`isPublicDomain=false`，"© 2026 Estate of Pablo Picasso / ARS"。这说明 Met 按作者卒年判断，而不是只看美国 1930 线。
- 不需要 key；限速 80 次/秒（文档 metmuseum.github.io）。

**拼 URL**：直接用 API 返回的 `primaryImageSmall`（`/web-large/`，实测 599×477，约 270KB）和 `primaryImage`（`/original/`，实测 8MB）。把路径里的 `web-large` 换成 `mobile-large` 可以得到更小的图（实测 445px）。没有 IIIF，也没有中间尺寸。

**实测示例**：`https://images.metmuseum.org/CRDImages/ep/web-large/DP-42549-001.jpg`（梵高《麦田与柏树》1889，对象 436535，CC0）。来源页：`https://www.metmuseum.org/art/collection/search/436535`。

### 2.3 荷兰国立博物馆 Rijksmuseum

**现状**（实测）：旧 API `www.rijksmuseum.nl/api/...` 返回 404，已停用。新数据服务在 data.rijksmuseum.nl，文档写明 "No API key is needed"。

**找作品**：
```
https://data.rijksmuseum.nl/search/collection?objectNumber=SK-C-5
```
可用参数有 `title`、`creator`、`type`、`creationDate=16??`、`imageAvailable=true`。返回 Linked Art 格式，`orderedItems[].id` 形如 `https://id.rijksmuseum.nl/200107928`。

**确认许可与取图**：
- 对 `id.rijksmuseum.nl/<id>` 请求 JSON（`Accept: application/ld+json`），在 JSON 里找 `subject_of[].digitally_carried_by[].access_point[].id`。这是 IIIF 图片地址，形如 `https://iiif.micr.io/PJEZO/full/max/0/default.jpg`。
- 同一节点的 `referred_to_by[].content` 是图片许可。实测为 `https://creativecommons.org/publicdomain/mark/1.0/`（公有领域标记）。
- 元数据许可是 CC0。
- 政策页 data.rijksmuseum.nl/policy：受版权保护的部分标 CC BY 4.0，另有部分受限。**以每件的许可 URL 为准**。

**拼 URL**（IIIF Image API 3，Micrio 提供，实测支持任意宽度）：
- `https://iiif.micr.io/<id>/full/800,/0/default.jpg`（约 70KB）
- 大图：`/full/1600,/0/default.jpg`
- 不要用 `full/max`：实测 5MB，原图有 14645px 宽。

**来源页链接**：`https://id.rijksmuseum.nl/<id>`。浏览器访问时会跳到网站对象页（实测跳到 `rijksmuseum.nl/nl/collectie/object/De-Nachtwacht--…`）。

**实测示例**：`https://iiif.micr.io/PJEZO/full/800,/0/default.jpg`（伦勃朗《夜巡》SK-C-5，PDM，800×664，canvas ok）。

### 2.4 芝加哥艺术博物馆 AIC（慎用）

**文档要点**（来自 GitHub 上的官方文档源 `art-institute-of-chicago/data-aggregator/docs/.sections/preface.md`）：
- 检索：`https://api.artic.edu/api/v1/artworks/search?q=…&query[term][is_public_domain]=true&fields=id,title,image_id,artist_display,date_display,is_public_domain,copyright_notice`
- 图片：`https://www.artic.edu/iiif/2/{image_id}/full/843,/0/default.jpg`。官方推荐 843，因为这个尺寸缓存命中率最高；大图用 1686。
- 原文："Generally, we prefer that you hotlink to our images, rather than scraping them."
- 匿名用户限 60 次/分；请求请带 `AIC-User-Agent: 项目名 (联系方式)` 头。
- 元数据为 CC0。`is_public_domain=true` 的图为 CC0（以 artic.edu/image-licensing 为准）。

**实测**：
- 本环境第一次 API 请求成功：对象 27992，修拉《大碗岛的星期天下午》，`is_public_domain: true`，`image_id: 2d484387-2509-5e8e-2c43-22f9981972eb`。
- 之后 API、IIIF、文档页**全部**返回 Cloudflare 403。浏览器直接打开图片显示 "Sorry, you have been blocked"。

**建议**：许可本身没问题，但无法证明手机用户能稳定加载。同一作品先找 Commons 镜像，Commons 上有大量 AIC CC0 图。如果一定要用 AIC 的 URL，上线前必须在真实手机网络下抽检，并依赖站点的加载失败回退。

### 2.5 克利夫兰艺术博物馆 CMA

**找作品**：
- 调 `https://openaccess-api.clevelandart.org/api/artworks/?q=<关键词>&cc0&has_image=1&limit=20`（不需要 key），或在官网用 Open Access 筛选。
- 单件：`/api/artworks/<登录号>`，例如 `1958.47`。

**确认许可**：`share_license_status == "CC0"`。官方说明 CC0 "do not require attribution or citation"，但给了建议引用格式。

**拼 URL**：用返回的 `images.web.url`（长边 900，约 300KB）和 `images.print.url`（长边 3400，约 5MB）。不要用 `images.full`（TIFF，数百 MB）。

**CORS**：实测 CDN 没有 `Access-Control-Allow-Origin`，浏览器 `crossOrigin` 加载失败。所以 CMA 的图**不能用 canvas 做"改一处"**，只能用 CSS 滤镜或 SVG 叠加。

**实测示例**：`https://openaccess-cdn.clevelandart.org/1958.47/1958.47_web.jpg`（雷诺阿《卖苹果的人》约 1890，CC0，740×900）。来源页：`https://clevelandart.org/art/1958.47`。

### 2.6 美国国家美术馆 NGA

**找作品**：
- nga.gov 网页在本环境被 Cloudflare 拦截。
- 改用 GitHub 开放数据：`NationalGalleryOfArt/opendata/data/published_images.csv`（约 92MB）。列包括 `uuid`、`iiifurl`、`iiifthumburl`、`viewtype`、`openaccess`、`maxpixels`、`depictstmsobjectid`；配合 `objects.csv` 查作品名、作者等。
- 用 `depictstmsobjectid` 关联对象，取 `viewtype=primary` 那一行。

**确认许可**：
- `openaccess=1` 表示 CC0（依据 nga.gov/terms-and-notices；数据集本身为 CC0，见 README）。
- 实测统计：`openaccess=1` 共 69,504 行；`openaccess=0` 中 `maxpixels=900` 的有 54,010 行，这些是受限图，只给小图。
- 署名礼节："Courtesy National Gallery of Art, Washington"。

**拼 URL**：`https://api.nga.gov/iiif/<uuid>/full/!800,800/0/default.jpg`（宽高都不超过 800）；大图用 `full/1600,/0/default.jpg`。受限图请求大尺寸时实测返回 303。

**实测示例**：`https://api.nga.gov/iiif/c948cf32-e6c7-41a0-a053-0ad0562960c4/full/!800,800/0/default.jpg`（维米尔《持天平的女人》，对象 1236，openaccess=1，707×800，canvas ok）。

### 2.7 台北故宫博物院 Open Data

**许可**（原文见 digitalarchive.npm.gov.tw/opendata 页脚的"網站資料開放宣告"，实测读取）：
- 低阶图像（100 万像素）为 CC0，"不須註明出處"。
- 中阶图像（600 万像素）及网站文字为 CC BY 4.0，必须署名。中文格式："○○○○○ 國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw"；英文格式："○○○○○ The National Palace Museum, Taipei, CC BY 4.0 @ www.npm.gov.tw"。
- 不包括专利权和商标权。

**找作品**：
- 在 Open Data 页面按朝代、类别（繪畫 16,697 件、法書 5,763 件等）或关键词检索。
- 详情页 URL：`https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/<id>?dep=<P|U|...>&mode=full`
- 实测：搜"谿山行旅"得到 `Detail/1195?dep=P`。

**取图（推荐 IIIF，不走下载按钮）**：
- 下载按钮要输**验证码**，代理不得操作。
- IIIF manifest：`https://digitalarchive.npm.gov.tw/Integrate/GetJson?cid=<id>&dept=<dep>`（有 CORS）。
- 图片服务：manifest 里的 `https://iiifod.npm.gov.tw/iiif/2/<目录>%2F<文件名>`。
- 尺寸：`/full/800,/0/default.jpg`、`/full/,1200/0/default.jpg`（竖轴画按高度取）、`/full/1600,/0/default.jpg`，实测都能任意取。
- `full/full` 是约 700 万像素的中阶图，所以 IIIF 来的图**一律按 CC BY 4.0 署名**。
- manifest 的 `license` 字段写的是 `https://data.gov.tw/license`（政府资料开放授权条款），与网页宣告不一致。按更严格的 CC BY 署名处理即可，两者都允许署名后再利用。
- 预览图 `opendata/Image/GetImage?imageId=…&randomCode=…`（450×600，有 CORS）也能热链，但参数不稳定，不推荐。

**实测示例**：
- `https://iiifod.npm.gov.tw/iiif/2/K2A%2FK2A000826N000000000PAA/full/,1200/0/default.jpg`（宋 范宽《谿山行旅图》轴，551×1200，canvas ok）
- 来源页：`https://digitalarchive.npm.gov.tw/opendata/Pub/Detail/1195?dep=P&mode=full`
- 署名："宋范寬谿山行旅圖 軸 國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw"

### 2.8 美国国会图书馆 LoC（含 FSA/OWI；慎用，走 Commons）

**文档**（搜索摘要，loc.gov 页面在本环境无法打开）：
- FSA/OWI 黑白底片的条目权利栏一般写 "No known restrictions"。它们是联邦政府作品，属公有领域。
- LoC 声明自己通常不拥有馆藏权利，不能授权或拒绝。
- 权利受限或未评估的条目，馆外只给小缩略图。
- 判读时看条目页的 "Rights Advisory" 和 "Reproduction Number"（如 `LC-USF34-9058-C`、数字 ID `fsa.8b29516`）。

**URL 形式**：
- 原图衍生：`tile.loc.gov/storage-services/service/pnp/fsa/8b29000/8b29500/8b29516v.jpg`（`v` 为中图，`r` 为参考图）
- IIIF：`tile.loc.gov/image-services/iiif/service:pnp:fsa:8b29000:8b29500:8b29516/full/800,/0/default.jpg`
- 这两种**本环境实测都是 Cloudflare 403**，curl 和真实浏览器都一样。

**替代**：
- Commons 上有大量 LoC 镜像，文件页 `Credit` 会写 "available from the United States Library of Congress's Prints and Photographs division under the digital ID fsa.xxxx"。
- 热链 Commons 缩略图，来源链接同时给 Commons 文件页和 LoC 条目页 `https://www.loc.gov/pictures/item/<id>/`。
- 示例见 2.1 的 Migrant Mother。

### 2.9 Unsplash（仅当代示例）

**许可**（unsplash.com/license）：
- 可免费用于商业和非商业用途，可以修改。
- 不要求署名，但官方建议写 "Photo by … on Unsplash"。
- 禁止：不做重大修改就售卖；汇编图片做相似或竞争服务。
- 这是 **Unsplash 自有许可，不是 CC**。在 `works.json` 里按 schema 写：`license.code: "free-embed"`，`license.note: "Unsplash License"`，`license.url: "https://unsplash.com/license"`，`derivable: true`。

**热链**：help.unsplash.com 的指南规定 API 使用者 "must use the hotlinked image URLs returned by the API under the `photo.urls`"。本项目不用 API，但热链本来就是官方推荐做法。尺寸参数走 imgix：`?w=800&q=75&auto=format`（实测 200，有 CORS，canvas ok）。

**找作品**：
- 网页搜索时加 `?license=free` 排除 Unsplash+（付费，不能用）。
- 打开图片页，确认标题含 "Free Photo"、许可链接指向 /license，记下作者页 `unsplash.com/@<user>`。
- unsplash.com 对 curl 有浏览器校验，要在浏览器里看。

**实测示例**：
- `https://images.unsplash.com/photo-1527576539890-dfa815648363?w=800&q=75&auto=format`（Axel Towers, Copenhagen，作者 Joakim Nådell）
- 图片页：`https://unsplash.com/photos/axel-towers-architecture-in-copenhagen-K67sBVqLLuw`

### 2.10 Smithsonian Open Access（含 Cooper Hewitt 设计博物馆、Freer 美术馆）

**找作品**：
- 网页 collections.si.edu 在本环境返回 403。
- API `https://api.si.edu/openaccess/api/v1.0/search?q=...&api_key=<key>` 需要 api.data.gov key，**本项目没有申请**。测试只用了 api.data.gov 公开的 `DEMO_KEY`（限额很低）。
- 选图子代理如果没有 key：同样可以用 `DEMO_KEY` 少量查询，或者向主代理报告需要 key。
- 筛选 Cooper Hewitt 用 `unit_code:CHNDM`。

**确认许可**：条目的 `content.descriptiveNonRepeating.online_media.media[].usage.access == "CC0"`（实测字段），同一节点的 `metadata_usage` 也是 CC0。

**拼 URL**（实测，都有 CORS）：
- `https://ids.si.edu/ids/deliveryService?id=<media id>&max=800`（`max` 是长边像素）
- IIIF：`https://ids.si.edu/ids/iiif/<media id>/full/800,/0/default.jpg`

**实测示例**：
- `https://ids.si.edu/ids/deliveryService?id=FS-F1902.97a-b_001&max=800`（惠斯勒《夜曲：蓝与银——巴特西河段》，Freer F1902.97a-b，CC0）
- `https://ids.si.edu/ids/deliveryService?id=CHSDM-CHP6744&max=800`（《The Chap-Book (Blue Lady)》海报，1890 年代，Cooper Hewitt，CC0）

### 2.11 Getty Museum Open Content

**找作品**：在 getty.edu/art/collection 筛选 "Open Content"。数据接口是 `https://data.getty.edu/museum/collection/object/<uuid>`（Linked Art JSON，实测可读），JSON 里有 IIIF manifest 和图片服务地址。

**许可**：2024 年起公有领域作品图为 CC0（creativecommons.org 2024-03-13 公告；getty.edu 开放内容 FAQ），元数据 CC0（JSON 内实测）。

**拼 URL**：`https://media.getty.edu/iiif/image/<uuid>/full/800,/0/default.jpg`（IIIF 3，实测有 CORS）。

**实测示例**：`https://media.getty.edu/iiif/image/8c255d80-7382-46db-9fa8-892c0d37247e/full/800,/0/default.jpg`（梵高《鸢尾花》90.PA.20）。

### 2.12 Internet Archive / Commons 上的公有领域电影

- **首选 Commons**：Commons 收录的电影文件已按"美国和来源国都是 PD"审核过，又能用 2.1 的 seek 帧缩略图取任意时间点的剧照。
- **只取正片画面**，不取片头片尾字卡与修复方标识：修复版重制的字卡可能是新作品，PD 结论不稳（M18；例：2.7 的《卡里加利》片名字卡取自 2014 年修复版，改用正片画面里带字的一帧，或 Commons 上该片 1920 年原版海报，确认 PD 模板后）。Commons 上有同一画面的独立静帧文件时优先用静帧。
- seek 帧三档都要在录入时请求到 200 再入库（首次生成很慢，2.2 已有超时放弃的记录）。
- **室内建筑照片**逐件看 Commons 文件页有无删除讨论（多数国家的全景自由不覆盖室内，如瑞士）；用了就在 `license.note` 写明"核验日未见删除模板"，并在本章 `_todo.md` 登记一件备选。
- Internet Archive 的 `licenseurl` 是上传者自填的（实测《诺斯费拉图》5 个版本里只有 1 个填了 PDM），不能作为许可依据。只有按出版年份确认 PD 时才用 IA 做跳转链接或嵌入。
- IA 嵌入地址 `https://archive.org/embed/<identifier>` 实测 200，没有 X-Frame-Options。缩略图没有 CORS。

---

## 3. 不可用或需谨慎的来源

| 来源 | 结论 | 原因 |
|---|---|---|
| V&A | 不可用（只给跳转链接） | 自有条款，仅限非商业使用，数字用途最大 768px，V&A 内容不超过 25%，不是 CC |
| AIC | 慎用 | 许可没问题，但本环境被 Cloudflare 拦截，无法证明能稳定热链；优先用 Commons 镜像 |
| LoC（tile.loc.gov） | 慎用 | 同上；改走 Commons 镜像 |
| Internet Archive | 慎用 | 许可由上传者自报，版本混乱 |
| Europeana | 慎用 | 需要 API key；图片散在各提供方；只作检索线索 |
| Commons 的 `Special:FilePath` | 不用作 `src` | 经过两次跳转，没有 CORS，canvas 会失败 |
| Commons 非标准宽度缩略图 | 不可用 | 直接 400 |
| CMA 图片用于 canvas | 不可用 | 没有 CORS；只能用 CSS 滤镜 |
| Unsplash+ 图片 | 不可用 | 付费许可 |
| Paris Musées、NYPL、ColBase、NDL、YCBA、LACMA、Mia | 未能核实，暂不用 | 页面由 JS 渲染、被拦截或没时间核实 |
| Pinterest、Google 图片、品牌官网、影视公司剧照站、Getty Images（商业图库，与 Getty 博物馆无关） | 不可用 | 不是开放许可 |

---

## 4. 美国公有领域年份界线（截至 2026 年）

**依据**：Duke 公有领域中心（cspd.law.duke.edu/publicdomainday/2026/）原文："January 1, 2026 is Public Domain Day: Works from 1930 are open to all, as are sound recordings from 1925!"；Cornell 版权期限表（guides.library.cornell.edu/copyright/publicdomain，"as of 1 January 2026"）。

**规则**：
- 在美国，**1930 年及以前出版**的作品现已进入公有领域（Cornell 表写作 "Before 1931"）。
- 1931–1963 年出版、没有续展登记，或 1931–1977 年出版、没有版权标记的作品，也属 PD，但要逐件证明，Commons 上对应 `PD-US-not renewed` / `PD-US-no notice` 模板。
- 未出版的作品：作者卒于 1956 年以前即为 PD。
- 美国联邦政府雇员的职务作品永远是 PD，例如 FSA/OWI 摄影、WPA 海报、HABS 建筑测绘图、NASA 图片。
- 2027-01-01 起，1931 年的作品也将进入公有领域。

**对本项目的实际意义**：
- **电影**：1930 年及以前上映的影片（Duke 列出的 2026 新入 PD 有《西线无战事》《摩洛哥》《蓝天使》《黄金时代 L'Âge d'Or》等）在美国已是 PD，片中的帧可以用。默片和早期有声片（梅里爱、格里菲斯、穆瑙、爱森斯坦、基顿、卓别林 1931 年前的作品）都能找到可用的帧。1931 年以后的影片基本不能嵌帧，只给跳转链接加自绘分镜或构图 SVG。注意：修复版、上色版、新配乐可能另有版权，取帧时用原版画面。
- **海报**：1930 年及以前出版的海报为 PD（新艺术运动、穆夏、Chap-Book、一战海报、构成主义早期作品）。1931–1963 年的部分美国海报因未续展而属 PD，只有在 Commons 文件页明确给出这类模板时才用。1936–1943 年的 WPA 海报是联邦作品，属 PD。
- **摄影**：1930 年及以前出版的照片为 PD。FSA/OWI（1935–1944）作为联邦作品属 PD，这是 20 世纪纪实摄影唯一大批可用的名作。其他 20 世纪中后期的名作（卡蒂埃-布列松、阿维顿、罗伯特·弗兰克等）不可用。
- **来源国规则更严**：Commons 要求作品在来源国也是 PD（通常为作者卒后 70 年，即作者卒于 1955 年及以前）。博物馆也常按卒年判断，例如 Met 把毕加索 1905–06 年的作品标为受版权保护。所以 **"1930 线"是必要条件，不是充分条件**：以机构或 Commons 给出的 PD 结论为准，不要自行推断。

---

## 5. 各领域可行性摸底

| 领域 | 最好用的来源 | 能覆盖 | 覆盖不到 | 替代办法 |
|---|---|---|---|---|
| 摄影 | Commons（含 LoC FSA/OWI 镜像）、Getty（早期摄影）、Met（摄影部，看 isPublicDomain）、NGA | 1839–1930 年的早期摄影（达盖尔、卡梅隆、阿杰、早期斯蒂格利茨等，以机构 PD 判定为准）；1935–44 年 FSA/OWI 纪实（兰格、埃文斯、罗斯坦）；其他联邦机构摄影 | 1931 年以后的绝大多数名作，包括马格南、时尚摄影、当代艺术摄影 | 跳转到官方或博物馆页面，加自绘构图 SVG（三分法、引导线、负空间示意）；当代概念用 Unsplash 示例 |
| 绘画 | Met、Rijksmuseum、NGA、Getty、Commons（Google Art Project 高清图）；CMA 和 AIC 作补充 | 古代到后印象派、象征主义、早期表现主义，大体是作者卒于 1955 年以前且作品在 1930 年以前出版的 | 毕加索、马蒂斯（部分）、蒙德里安后期、抽象表现主义及以后 | 跳转链接，加自绘构图或色彩结构 SVG；也可以用同一流派中已进入 PD 的先驱作品作替代例子 |
| 平面设计 | Smithsonian 的 Cooper Hewitt（CC0）、Commons（PD 海报）、Met（版画、海报）、Rijksmuseum（海报、书籍装帧） | 1890–1930 年：新艺术运动海报、Chap-Book、一战海报、维也纳分离派、早期构成主义和包豪斯中出版早、作者卒年早的作品；字体样张（1930 年以前） | 瑞士国际主义风格、纽约学派、企业识别、当代品牌（绝大部分）；许多包豪斯作者卒年晚，来源国仍有版权 | 字体、网格、版式概念一律自绘 SVG；大师作品只给跳转链接；WPA 海报（联邦 PD）可作 1930 年代案例 |
| 电影 | Commons（PD 影片加 seek 帧缩略图）、YouTube 官方预告片和视频论文（嵌入）、Internet Archive（仅作链接） | 1930 年及以前的影片画面 | 1931 年以后的影片帧、剧照、海报 | 用 youtube-nocookie 嵌入官方预告片或机构讲解，带起始时间；自绘分镜、景别、轴线、构图 SVG；跳转链接 |
| 建筑 | Commons（大量 CC BY / CC BY-SA 建筑摄影，含当代建筑）、Unsplash（当代建筑）、LoC HABS/HAER（联邦 PD 测绘图，走 Commons 镜像）、Rijksmuseum 和 Met（建筑版画、图纸） | 几乎所有时代的建筑，都有同时代或当代摄影师的开放许可照片 | 少数缺乏全景自由（freedom of panorama）的国家里的近现代建筑照片，Commons 会删除或不收；建筑师原始图纸多数仍有版权 | 选 Commons 上没有删除提示的文件；平面、立面、比例分析用自绘 SVG |
| 服装 | Met（服装学院中 isPublicDomain 的藏品，以 18–19 世纪为主）、Rijksmuseum（服饰、时装版画）、Cooper Hewitt（纺织品）、Commons（历史时装版画、肖像画） | 18 世纪至 1920 年代的服装与时装版画 | 1930 年以后的设计师服装（香奈儿后期、迪奥 New Look、巴伦西亚加等）；V&A 和 Galliera 的图都不能嵌入 | 跳转到博物馆页面；自绘廓形 SVG（A 型、H 型、X 型，腰线位置，比例）；用历史肖像画表现服饰 |
| 中国书画 | 台北故宫（IIIF，CC BY 4.0 或 CC0）、Met（亚洲艺术部）、Smithsonian 的 Freer/Sackler（CC0）、CMA（CC0，canvas 不可用）、Commons | 唐宋元明清书画名迹，台北故宫最全（范宽、郭熙、黄公望等） | 20 世纪书画家（齐白石、徐悲鸿、张大千、傅抱石等）在美国的版权状态复杂；北京故宫没有开放许可 | 跳转到故宫或博物馆页面；自绘笔法、章法、留白示意 SVG |

---

## 6. 视频引用规则

### 6.1 YouTube（嵌入）

- 嵌入 URL：`https://www.youtube-nocookie.com/embed/<VIDEO_ID>?start=<秒>&end=<秒>&rel=0&playsinline=1`
  - `start`/`end` 都是从视频开头算的整数秒（文档 developers.google.com/youtube/player_parameters）。
  - `rel=0` 只把相关推荐限制在同一频道，不能完全关闭（2018 年起的规则）。
  - `playsinline=1` 让 iOS 内联播放。
  - 不要自动播放。
  - youtube-nocookie 域名实测 200，没有 X-Frame-Options。
- iframe 写法：
  ```html
  <iframe src="https://www.youtube-nocookie.com/embed/ID?start=95&rel=0&playsinline=1"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen loading="lazy" title="…"></iframe>
  ```
  **必须让请求带上 Referer**。站点不能设置 `Referrer-Policy: no-referrer` 或 `same-origin`，否则播放器报**错误 153**（IFrame API 文档："The request does not include the HTTP Referer header"）。2025 年末起很多站点因此突然失效。
- **嵌入被禁用时的表现**：播放器内显示"视频不可用 / 在 YouTube 上观看"，IFrame API 的 `onError` 返回 **101 或 150**（文档 developers.google.com/youtube/iframe_api_reference）。100 表示视频已删除或转为私有，2 表示 ID 无效。
- **检测办法**：
  1. 录入时请求 oEmbed：`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=<ID>&format=json`。实测正常视频返回 200，无效 ID 返回 400。一般认为禁止嵌入时返回 401，这一点**本次没有找到禁嵌样本来验证**。
  2. 最终以浏览器里实际播放为准：用 IFrame API（`enablejsapi=1&origin=<站点域名>`）监听 `onError`，出错时把 iframe 换成"在 YouTube 观看"链接和 B 站备选链接。
- 只嵌入官方频道（博物馆、电影公司、发行方）或作者本人上传的版本。记录标题、频道、URL、起始时间戳、核验日期。

### 6.2 Bilibili（备选跳转链接）

- 本项目只做跳转：`https://www.bilibili.com/video/<BV号>/?t=<秒>`，多 P 视频加 `&p=<分P>`。`t=` 和 `p=` 是通行用法，但**没有找到官方文档**。
- 外链播放器 `https://player.bilibili.com/player.html?bvid=<BV号>&page=1` 实测 200，没有 X-Frame-Options，技术上能嵌入。`high_quality`、`danmaku=0`、`autoplay=0`、`t=` 等参数只有社区资料，**未能核实**。按项目规定不嵌入。
- 只链官方账号或作者本人上传的版本。视频页"投稿"处标"自制"、作者认证与原作者一致的才算；"转载"或搬运的不链。核验要人工在页面上看，B 站接口对脚本有校验，实测直接请求接口没有返回 JSON。

---

## 7. 给选图子代理的检查清单

1. **许可只认机构字段**：Met `isPublicDomain=true`；CMA `share_license_status=CC0`；NGA `openaccess=1`；Smithsonian `usage.access=CC0`；Rijksmuseum 图片许可 URL 为 PDM 或 CC0；Getty 标 Open Content；Commons `LicenseShortName` 为 PD、CC0、CC BY 或 CC BY-SA；台北故宫按 CC BY 4.0。字段缺失或模糊的一律不用。
2. **不要只凭年份自判 PD**：1930 线是必要条件，最终以机构或 Commons 的结论为准。1931 年以后的电影、摄影、设计、服装默认不嵌图，只给跳转链接加 SVG 示意。
3. **URL 三档按 `03-schema.md` 2.2.1 的表拼，全站只有这一种写法，不自创宽度**（M3）：

   | 图源 | thumb | display | large |
   | --- | --- | --- | --- |
   | Commons 图片 | `500px-` | `1280px-`（原图不足 1280 用 `960px-`；不足 960 用原图 URL） | `1920px-`（原图不足 1920 用原图 URL） |
   | Commons 影片帧 | `500px-seek%3D<秒>-` | `960px-seek%3D<秒>-` | `1280px-seek%3D<秒>-`（片源不足 1280 时同 display） |
   | Met | `web-large` | `web-large`（与 thumb 同一 URL） | `original` |
   | Rijksmuseum / NGA / Getty（IIIF） | `/<region 或 full>/500,/0/default.jpg` | `…/1280,/…` | `…/2560,/…` |
   | 台北故宫（IIIF） | `…/500,/…` | `…/1280,/…` | `…/2400,/…` |
   | Smithsonian | `&max=500` | `&max=1280` | `&max=2560` |
   | CMA | `_web` | `_web` | `_print` |
   | Unsplash | `?w=500&q=75&auto=format` | `?w=1280&…` | `?w=2400&…` |
   | AIC、LoC 直链 | 不用，只用 Commons 镜像 | | |

   - IIIF 一律用"宽度"写法（`W,`），不用 `,H` 或 `!W,H`；请求宽度不得超过该区域的实际像素宽，不足时取实际宽，`display_w` / `large_w` 如实填。
   - 台北故宫带色卡、装裱的图用 `pct:` 区域裁掉，三档同区域，`region` 记录原文。
   - Met 作品要放大看（取景框 `size < 0.5`、crop 宽 `< 0.5`、讲解依赖纸纹笔触）时，改用 Commons 上的同图镜像；找不到就换作品。
   - **不用** `Special:FilePath`、`thumb.wikimedia.org`、`utm_` 参数、原图 TIFF，也不用带验证码的下载链接。
4. **每条记录先实测**：对三档图片 URL 做 HEAD 或 GET，记录状态码与 `Content-Type`（须为 200 与 `image/*`）。`aspect`、`display_w`、`large_w` 用临时下载到仓库外的图量出来，量完删除。当天不通的不写 `verified`、不入库，记入本章 `_todo.md`。
5. **AIC 和 LoC 的 URL 不用**：只用同一作品的 Commons 镜像；找不到就换作品。
6. **署名字段要齐**：作者、作品名、年代、收藏机构、许可（附许可链接）、来源页 URL、核验日期；建筑、服装实物照片另填 `image.photo_credit`（公有领域照片也填）；CC BY / BY-SA 的 `license.version`、`license.url`、`license.attribution` 都必填。台北故宫用官方格式："品名 國立故宮博物院，臺北，CC BY 4.0 @ www.npm.gov.tw"。Unsplash 写 "Photo by X on Unsplash"，附作者页和图片页链接。
7. **改一处与带 `view` 的对比只用 PD、CC0**（D-13）。CC BY、CC BY-SA、Unsplash License 与台北故宫（按 CC BY）的图都不做。V&A 和未核实来源一律不做演绎，也不嵌入。
8. **API 礼仪**：统一 UA `VisualTasteSite/0.1 (educational static site; link checker)`，不含个人信息，**不为绕过拦截而伪装 UA**；所有请求串行；台北故宫与 Commons 请求间隔 ≥ 3 秒（Commons API 每 7 秒不超过 1 次），每次最多查 50 个标题；遇断连或 429 停 60 秒再试（`Retry-After` 更长时按它），再失败就停止访问该站并记入 `_todo.md`；Met 不超过 80 次/秒；不并发抓图；不注册账号，不申请 key，不绕过验证码。详见 PRODUCTION-GUIDE 第 11 节。
9. **视频**：只嵌入 youtube-nocookie 上官方或作者本人的视频，记录 `start` 秒数；录入时先做 oEmbed 检查，再在浏览器里确认能播放。B 站只给跳转链接，并人工确认上传者是官方或作者本人。
10. **拿不准就不用**：许可、作者、年代任何一项无法从官方页面确认的，该作品不入库，写进本章分片目录的 `_todo.md`，不要凭记忆补全。数据和正文里不得出现"待核"等字样（构建失败）。

---

## 8. 未能核实的事项（建议暂不使用或上线前复核）

- AIC 和 LoC 图片在普通网络下的热链可用性：本环境被 Cloudflare 拦截。
- YouTube 禁止嵌入的视频在 oEmbed 上是否返回 401：没有找到样本。
- Bilibili 外链播放器参数（`t`、`autoplay`、`danmaku`）的官方说明。
- Paris Musées（含 Galliera）、NYPL 数字馆藏、ColBase 利用规约原文、NDL、YCBA、LACMA、Mia：均未实测。
- Met 文档首页和 Open Access 政策页在本次抓取时返回 429，Met 的 CC0 范围依据的是官方页面的检索摘要和 API 字段，没有读到政策页全文。
- 台北故宫 IIIF manifest 的 `license`（data.gov.tw/license）与网页宣告（CC0 / CC BY 4.0）不一致。本文按 CC BY 4.0 署名这一更严格的做法处理，没有向馆方求证。
