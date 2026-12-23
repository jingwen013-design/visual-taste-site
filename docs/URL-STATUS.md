# 图片 URL 实测状态

生成：2026-11-25（数据协调）；**更新：2026-12-23（3.4、3.5 真图率补齐，D-83）**；此前 2026-12-19（Commons 串行复测完成，D-76）。

口径：每条嵌图记录的 thumb / display / large 三档分别判定。**已实测（ok）**= 缓存 manifest 记为 ok（串行抓取进程 2026-11-25 当日 200），或串行补测（GET + `Range: bytes=0-0`，统一 UA `VisualTasteSite/0.1 (educational static site; link checker)`）返回 200/206 且 Content-Type 为 image/*；**blocked / dead** = 返回 403、429、超时 / 404、410。台北故宫（npm.gov.tw）图源全站没有记录使用。

最终"图片可达"仍以站内体检页 `/about/check/` 的真实浏览器加载为准（D-48）。

## 2026-12 Commons 复测

- 范围：`docs/commons-urls-to-verify.txt` 原列 157 个 URL（75 条记录）。其中 64 个在 `~/visual-taste-cache/manifest.json` 已有 status=ok（来源"cache 2026-11-25"），不重测；其余 93 个于 2026-12-15 串行实测（一次一个请求，相邻间隔 ≥ 8.5 秒）。另实测 3.4 / 3.6 display 由 960 档升 1280 档的 11 个新 URL。
- 结果：**通过 157 / 157，失败 0**。唯一异常是 `zumthor-vals-wall-1990` 的 large（原图 URL）2026-12-15 连续两次 429（Retry-After 600，已按规则等待后重试），当时标 blocked；2026-12-19 额度恢复后单次复测 206 image/jpeg，改记 ok（该记录 `verified` 写 2026-12-19，其余 74 条写 2026-12-15）。全程未遇连续 3 次 429。
- 原图宽度取自 Commons API（imageinfo，2 次请求）：75 条记录的原图都够现用档位；3.4 / 3.6 的 11 条（`guimard-abbesses-entrance-1900`、`klimt-secession-poster-1898`、`hirt-national-parks-wildlife-1936`、`anon-erechtheion-caryatids-bc406`、`anon-sainte-chapelle-upper-1241`、`bramante-tempietto-1502`、`borromini-sant-ivo-1642`、`gropius-bauhaus-dessau-1925`、`gehry-guggenheim-bilbao-1993`、`anon-foguang-east-hall-857`、`anon-horyuji-680`）原图宽 2048–6000，display 改为 1280 档、`display_w: 1280`，large 仍为已实测的 1920 档。
- 删除模板：同一次 API 查询按模板过滤（Delete、Copyvio、Speedydelete、No license/source/permission since 等），72 个文件页**均未挂**删除或侵权模板（含 4.5 沙特尔中殿、古根海姆坡道与天窗、金贝尔展厅，3.6 圣礼拜堂上堂，2.4 万神殿圆孔等室内照片）。
- 清单 `docs/commons-urls-to-verify.txt` 已清空；`npm run check` 待复测类别为 0 条。

## 2026-12-23 新增（D-83）

- 3.5 新增三条影片帧（`murnau-nosferatu-shadow-1922`、`brown-flesh-devil-garbo-1926`、`ozu-that-nights-wife-floor-1930`），9 个档位、8 个不同 URL（小津一条片源宽 720，large 与 display 同为 960 档），串行整图下载，间隔 ≥ 8.7 秒，全部 200 image/jpeg；实测宽 500 / 960 / 1280，与记录一致。
- 3.4、3.5 新引用的四件（贝伦斯、利西茨基、维尔托夫、《日出》）沿用 owner 章的 URL，当日 display 档再测均为 200。
- 下面两张表同时按现有数据重算（含 D-77 对 3.7 的增删：`anon-dance-dress-1926` 为当日 IIIF 实测 200，见 D-77）。

## 每章汇总


| 章 | 嵌图记录 | URL 档位 | 已实测 ok | 未实测（Commons 待复测） | 未实测（其他） | blocked | dead | 记录全部 ok | 记录待复测 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1.1 | 1 | 3 | 3 | 0 | 0 | 0 | 0 | 1 | 0 |
| 1.2 | 6 | 18 | 18 | 0 | 0 | 0 | 0 | 6 | 0 |
| 1.3 | 4 | 12 | 12 | 0 | 0 | 0 | 0 | 4 | 0 |
| 1.4 | 7 | 21 | 21 | 0 | 0 | 0 | 0 | 7 | 0 |
| 2.1 | 12 | 36 | 36 | 0 | 0 | 0 | 0 | 12 | 0 |
| 2.2 | 12 | 36 | 36 | 0 | 0 | 0 | 0 | 12 | 0 |
| 2.3 | 11 | 33 | 33 | 0 | 0 | 0 | 0 | 11 | 0 |
| 2.4 | 12 | 36 | 36 | 0 | 0 | 0 | 0 | 12 | 0 |
| 2.5 | 16 | 48 | 48 | 0 | 0 | 0 | 0 | 16 | 0 |
| 2.6 | 16 | 48 | 48 | 0 | 0 | 0 | 0 | 16 | 0 |
| 2.7 | 11 | 33 | 33 | 0 | 0 | 0 | 0 | 11 | 0 |
| 2.8 | 12 | 36 | 36 | 0 | 0 | 0 | 0 | 12 | 0 |
| 3.1 | 13 | 39 | 39 | 0 | 0 | 0 | 0 | 13 | 0 |
| 3.2 | 14 | 42 | 42 | 0 | 0 | 0 | 0 | 14 | 0 |
| 3.3 | 10 | 30 | 30 | 0 | 0 | 0 | 0 | 10 | 0 |
| 3.4 | 10 | 30 | 30 | 0 | 0 | 0 | 0 | 10 | 0 |
| 3.5 | 9 | 27 | 27 | 0 | 0 | 0 | 0 | 9 | 0 |
| 3.6 | 18 | 54 | 54 | 0 | 0 | 0 | 0 | 18 | 0 |
| 3.7 | 11 | 33 | 33 | 0 | 0 | 0 | 0 | 11 | 0 |
| 4.1 | 11 | 33 | 33 | 0 | 0 | 0 | 0 | 11 | 0 |
| 4.2 | 13 | 39 | 39 | 0 | 0 | 0 | 0 | 13 | 0 |
| 4.3 | 6 | 18 | 18 | 0 | 0 | 0 | 0 | 6 | 0 |
| 4.4 | 9 | 27 | 27 | 0 | 0 | 0 | 0 | 9 | 0 |
| 4.5 | 9 | 27 | 27 | 0 | 0 | 0 | 0 | 9 | 0 |
| 4.6 | 9 | 27 | 27 | 0 | 0 | 0 | 0 | 9 | 0 |
| 4.7 | 9 | 27 | 27 | 0 | 0 | 0 | 0 | 9 | 0 |
| 5.1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5.2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5.3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5.4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5.5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

合计：271 条嵌图记录，URL 档位 813 个（三档相同的 URL 分别计），已实测 ok 813，待复测 0，blocked 0，dead 0。全部嵌图记录三档 ok。

## 已实测记录（三档全部 ok）

- 1.1（1）：`avercamp-winter-skaters-1608`
- 1.2（6）：`hiroshige-shono-rain-1833`、`vangogh-two-poplars-1889`、`latour-st-peter-repentant-1645`、`canaletto-dolo-1735`、`heda-gilt-cup-1635`、`hokusai-red-fuji-1830`
- 1.3（4）：`mifu-wu-river-1095`、`songlizong-poem-1259`、`whistler-nocturne-1878`、`rembrandt-tobias-1640`
- 1.4（7）：`bouguereau-rest-1879`、`manet-morisot-muff-1871`、`castiglione-qianlong-consorts-1736`、`zhashibiao-after-nizan-1684`、`white-old-canal-1896`、`atget-rue-du-regard-1899`、`cezanne-pigeon-tower-1890`
- 2.1（12）：`malin-scholar-clouds-1256`、`songlizong-wangwei-poem-1256`、`mayuan-watching-deer-nansong`、`hiroshige-sudden-shower-1857`、`degas-dance-class-1874`、`vermeer-little-street-1658`、`stieglitz-steerage-1907`、`evans-gloucester-cloisters-1900`、`bonnard-revue-blanche-1894`、`anon-taj-mahal-1631`、`anon-taj-mahal-river-1631`、`lianzhong-misty-grove-1117`
- 2.2（12）：`caravaggio-denial-peter-1610`、`rembrandt-aristotle-homer-1653`、`vermeer-water-pitcher-1662`、`dou-night-school-1665`、`rembrandt-night-watch-1642`、`legray-great-wave-sete-1857`、`cameron-herschel-1867`、`emerson-schoof-stuff-1886`、`gongxian-landscapes-poems-1688`、`wangduo-yushinan-fan-1637`、`wildermann-black-wedding-dress-1885`、`schalcken-fire-and-light-1690`
- 2.3（11）：`zhaomengfu-river-village-1302`、`monet-gardeners-house-antibes-1888`、`monet-low-tide-pourville-1882`、`monet-water-lilies-agapanthus-1915`、`vangogh-irises-1890`、`toulouselautrec-may-milton-1895`、`anon-festival-robe-qing-1750`、`anon-workman-red-shirt-1855`、`legray-effect-sun-1856`、`adam-croome-tapestry-room-1763`、`hammershoi-moonlight-strandgade-1900`
- 2.4（12）：`cezanne-sainte-victoire-1902`、`anon-dragon-robe-1700`、`saenredam-assendelft-1649`、`hobbema-middelharnis-1689`、`bruegel-harvesters-1565`、`hiroshige-kinryuzan-1856`、`lissitzky-red-wedge-1919`、`anon-pantheon-oculus-118`、`gaudi-casa-batllo-1904`、`zhaomengfu-autumn-colors-1295`、`qingcourt-qingming-hongqiao-1736`、`wiene-caligari-asylum-1920`
- 2.5（16）：`huangtingjian-lianpo-1095`、`zhuyunming-winter-journey-ming`、`anon-jinsushan-sutra-1060`、`ligonglin-filial-piety-1085`、`ingres-bentinck-1815`、`durer-knight-death-devil-1513`、`vangogh-street-saintes-maries-1888`、`hokusai-great-wave-1830`、`muybridge-animal-locomotion-horses-1887`、`delamotte-upper-gallery-1854`、`anon-cordoba-mezquita-786`、`anon-robe-printed-cotton-1775`、`toorop-delftsche-slaolie-1894`、`seurat-circus-sideshow-1887`、`anon-robe-brocade-1765`、`rembrandt-cottage-among-trees-1645`
- 2.6（16）：`rembrandt-jewish-bride-1665`、`kalf-silver-jug-1655`、`anon-kosode-cherry-fence-1650`、`nizan-wind-trees-1363`、`quding-summer-mountains-1050`、`wangmeng-simple-retreat-1370`、`seurat-aman-jean-1882`、`vangogh-wheat-cypresses-1889`、`talbot-fruit-sellers-1845`、`kahn-salk-court-1965`、`zumthor-vals-wall-1990`、`anon-foguang-dougong-857`、`worth-fancy-dress-1870`、`anon-wool-cloak-1825`、`anon-linen-shirt-1780`、`gongxian-wintry-mountains-1679`
- 2.7（11）：`yueshandaozong-calligraphy-1660`、`colonna-hypnerotomachia-1499`、`morris-well-worlds-end-1896`、`toulouselautrec-moulin-rouge-1891`、`mucha-job-1896`、`anon-bastet-shopfront-1880`、`anon-pantheon-portico-118`、`anon-shichen-rubbing-c19`、`tiebao-tengwang-1811`、`jalayir-calligraphy-1855`、`griekschea-shop-sign-1778`
- 2.8（12）：`muybridge-leapfrog-1887`、`degas-race-horses-1885`、`anschuetz-horse-1884`、`talbot-boulevards-paris-1843`、`muybridge-horse-galloping-1887`、`marey-heron-1883`、`demeny-fencer-1906`、`toulouselautrec-jockey-1899`、`wanghui-kangxi-tour-1698`、`wubin-greeting-spring-1600`、`songguangzong-hanyu-couplet-nansong`、`nardunbu-horsemanship-shunzhi-1662`
- 3.1（13）：`cima-virgin-saints-donors-1515`、`caravaggio-crucifixion-andrew-1606`、`david-cupid-psyche-1817`、`turner-burning-parliament-1835`、`cezanne-sainte-victoire-1904`、`vangogh-plane-trees-1889`、`gauguin-in-the-waves-1889`、`kirchner-wrestlers-1909`、`mondrian-red-yellow-blue-1927`、`honthorst-samson-delilah-1616`、`ingres-antiochus-stratonice-1838`、`cezanne-brook-1895`、`kirchner-on-the-street-1914`
- 3.2（14）：`zhaozhiqian-couplet-1867`、`mayuan-moonlight-nansong`、`dongqichang-qingbian-1617`、`huizong-finches-bamboo-1100`、`badashanren-fish-rocks-1650`、`ligonglin-longmian-1100`、`anon-streams-mountains-1100`、`shenzhou-tiger-hill-1491`、`xiaoyuncong-album-leaf-1668`、`chenjiru-four-poems-1558`、`yangyisun-lezhi-1871`、`wangmeng-writing-books-1308`、`anon-purple-lychees-song`、`anon-jintang-xiaokai-c17`
- 3.3（10）：`talbot-scene-in-york-1845`、`cameron-julia-jackson-cma-1867`、`white-edge-of-wood-1900`、`atget-montagne-ste-genevieve-1898`、`hine-sadie-pfeiffer-1908`、`white-at-the-window-1896`、`talbot-articles-of-glass-1844`、`daguerre-boulevard-du-temple-1838`、`rothstein-dust-storm-1936`、`prokudingorsky-alim-khan-1911`
- 3.4（10）：`morris-tulip-1875`、`mucha-lorenzaccio-1896`、`moholynagy-konstruktion-1922`、`morris-peacock-dragon-1878`、`grasset-sculptress-1897`、`vanrysselberghe-lembree-1897`、`mucha-documents-decoratifs-38-1901`、`guimard-abbesses-entrance-1900`、`klimt-secession-poster-1898`、`hirt-national-parks-wildlife-1936`
- 3.5（9）：`stahlarpke-caligari-poster-1920`、`eisenstein-potemkin-steps-high-1925`、`melies-trip-to-the-moon-1902`、`wiene-caligari-cesare-1920`、`keaton-general-cannon-1926`、`bilinsky-metropolis-poster-1927`、`murnau-nosferatu-shadow-1922`、`brown-flesh-devil-garbo-1926`、`ozu-that-nights-wife-floor-1930`
- 3.6（18）：`stillman-parthenon-portico-1882`、`panini-pantheon-interior-1747`、`baldus-notre-dame-1852`、`piranesi-pantheon-1761`、`negre-chartres-portal-1857`、`robert-colonnade-st-peters-1769`、`thomson-yuen-fu-monastery-1873`、`anon-erechtheion-caryatids-bc406`、`anon-sainte-chapelle-upper-1241`、`bramante-tempietto-1502`、`borromini-sant-ivo-1642`、`gropius-bauhaus-dessau-1925`、`miesvanderrohe-barcelona-pavilion-1929`、`wright-fallingwater-1936`、`gehry-guggenheim-bilbao-1993`、`anon-foguang-east-hall-857`、`anon-horyuji-680`、`anon-taihedian-1695`
- 3.7（11）：`anon-empire-gown-1811`、`anon-gown-1840`、`anon-bustle-1880`、`vanasch-wedding-dress-1908`、`barbier-robe-du-soir-1913`、`anon-evening-dress-1920`、`anon-kimono-1905`、`anon-qing-jifu-1796`、`anon-bustle-photo-1872`、`pichenot-robe-charmeuse-1913`、`anon-dance-dress-1926`
- 4.1（11）：`breitner-dam-1890`、`watkins-sentinel-dome-1865`、`lange-migrant-mother-1936`、`florinsky-olga-dmitrieff-1907`、`muybridge-horse-in-motion-1878`、`laserlicht-focal-length-comparison-2025`、`adams-tetons-snake-river-1942`、`evans-allie-mae-burroughs-1936`、`lange-migrant-mother-8b29525-1936`、`lange-migrant-mother-8b29523-1936`、`lange-migrant-mother-8b29527-1936`
- 4.2（13）：`giovannidipaolo-creation-1445`、`vaneyck-crucifixion-last-judgment-1436`、`homer-natural-bridge-1901`、`mirmusavvir-white-div-1522`、`anon-boscoreale-cubiculum-bc50`、`berlinghiero-virgin-saints-1225`、`vangogh-self-portrait-1887`、`durer-salvator-mundi-1505`、`bonheur-horse-fair-1852`、`hilliard-young-man-1588`、`memmi-madonna-child-1350`、`sargent-austrian-tyrol-1911`、`reni-adoration-magi-1642`
- 4.3（6）：`bradley-chapbook-blue-lady-1894`、`dux-see-america-1937`、`behrens-aeg-metallfadenlampe-1907`、`minard-carte-figurative-1869`、`dubois-acres-of-land-1900`、`nightingale-causes-of-mortality-1858`
- 4.4（9）：`porter-great-train-robbery-1903`、`porter-great-train-robbery-final-1903`、`eisenstein-potemkin-mother-1925`、`eisenstein-potemkin-baby-1925`、`murnau-nosferatu-field-1922`、`murnau-nosferatu-window-1922`、`wiene-caligari-set-1920`、`murnau-sunrise-marsh-1927`、`vertov-man-movie-camera-street-1929`
- 4.5（9）：`bechard-ramesseum-hypostyle-1870`、`bourne-pearl-mosque-aisle-1863`、`beato-abu-simbel-1860`、`anon-pantheon-exterior-118`、`anon-chartres-nave-1194`、`wright-guggenheim-ramp-1959`、`wright-guggenheim-skylight-1959`、`kahn-kimbell-galleries-1972`、`anon-katsura-villa-1615`
- 4.6（9）：`vankerm-evening-gown-1894`、`anon-gazette-bon-ton-eros-1924`、`anon-dress-1795`、`grapanche-dinner-dress-1884`、`worcester-corset-1880`、`anon-habit-a-la-disposition-1780`、`anon-uncut-robe-1890`、`anon-noh-costume-1675`、`breitner-girl-white-kimono-1894`
- 4.7（9）：`hangan-night-shining-white-750`、`hangan-night-shining-white-colophons-750`、`guoxi-old-trees-1080`、`guoxi-old-trees-start-1080`、`mayuan-scholar-waterfall-c13`、`fankuan-travelers-song`、`guoxi-early-spring-1072`、`litang-whispering-pines-1124`、`nizan-rongxi-1372`
- 5.1（0）：—
- 5.2（0）：—
- 5.3（0）：—
- 5.4（0）：—
- 5.5（0）：—
