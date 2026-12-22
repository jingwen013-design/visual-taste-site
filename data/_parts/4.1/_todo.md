# 4.1 待总控处理事项（2026-11-25）

## 登记表 owner 为 4.1、本章未写记录

- [作品] cameron-julia-jackson-1867（卡梅伦《茱莉亚·杰克逊》，Met 267426）：Met web-large 实测宽 474 < 500；按本次规则不得请求 Commons 镜像。未入库。"景深与对焦点"的辨认题改用已入库的 cameron-herschel-1867（owner 2.2，只作辨认，不写 patch）；正文不再引用本条。请退役或改指 Commons 镜像后由别章接手。同 group 的 cameron-julia-jackson-cma-1867 归 3.3，本章不引用。
- [作品] osullivan-canyon-de-chelly-1873（奥沙利文《谢伊峡谷源头俯瞰》，Met 700114）：Met web-large 是整张衬卡，照片本身只占约 55% 宽（不足 350 px）；画面实际是从峡谷底部沿谷看去，不是清单写的"俯视 + 远距"。未入库。"俯视"改由 stieglitz-steerage-1907（patch）承担，"远距/高处"由 adams、watkins 承担。请退役。

## 换掉的作品（owner 为别章、本章写作时尚未落盘）

- [替换] rothstein-dust-storm-1936（owner 3.3）→ 新增 breitner-dam-1890（"瞬间"维度）。登记表可去掉 4.1 的 used_by。
- [替换] prokudingorsky-alim-khan-1911（owner 3.3）→ 新增 florinsky-olga-dmitrieff-1907（"黑白与彩色"维度）。清单原 id-4-1-05（三色分色、看色边）随之换题：改为 anon-workman-red-shirt-1855（owner 2.3，已入库）"红色怎么来的"，依据是画面上颜色只落在衬衫、平涂不随衣褶明暗、白背带留白。登记表可去掉 4.1 的 used_by，并给 anon-workman-red-shirt-1855 加 used_by 4.1（uses: identify）。
- [新增引用] cameron-herschel-1867（owner 2.2）：本章 id-4-1-04 用，请加 used_by 4.1（uses: identify）。
- [新增引用] talbot-boulevards-paris-1843（owner 2.8）：本章 id-4-1-02 用，请加 used_by 4.1（uses: identify）。
- [用途] stieglitz-steerage-1907：清单原拟 Met link_only，改用 2.1 已入库的 CMA 真图，写 patch。
- [用途] lange-migrant-mother-8b29525-1936：从"代表作 + 辨认"改为只用于辨认（id-4-1-03 的答案就是它，代表作精讲会泄题），notes 为 []。

## 新增作品（完整记录已在 works.json，申请见 _registry-additions.json）

- [新增] breitner-dam-1890（达姆广场一景，布赖特纳）：Rijksmuseum RP-F-K89497，约 1890–1910（机构记录为 Breitner 底片的现代印相，印制者 Harm Botman，creators 中以 role 区分）。机构记录的尺寸"高 40 × 宽 30.5 cm"与横幅图像不符，dimensions 填 null。
- [新增] florinsky-olga-dmitrieff-1907（奥尔加·德米特里耶娃，弗洛林斯基）：Met 270350（61.564.3），1907，奥托克罗姆；作者生卒 Met 未载，life 为 null。

## 图源与尺寸说明

- lange-migrant-mother-1936：登记表说"owner 选图"。选 Rijksmuseum RP-F-F17668（iiif VzFXe，三档 500/1280/2560 实测 200，aspect 0.793），与 1.1、3.3 清单一致；Commons LoC 扫描不用。3.3 写 patch 时标注坐标请相对这张带白边的印相。
- Commons 图（muybridge、laserlicht、adams、evans、三张兰格同组）：按本次规则 display 1280 档以本地缓存为实测；thumb 500、large 按标准宽度拼写，未逐档请求。原图宽能确定 ≥ 1920 的（laserlicht 为现代数码相机拼图、muybridge 为 high_res 文件）large 用 1920，其余拿不准的 large 用 1280（与 display 同）。阶段 4 Commons 恢复访问后请复测原图宽，必要时把 large 升到 1920。
- Commons 图的许可、作者与年代沿用本章清单 2026-11-25 的核验结果（本次规则禁止请求 Commons）。
- watkins-sentinel-dome-1865：Met 为三联全景（1989.1084.1–.3），primaryImage DT6342 是其中一张，具体是第几张 API 未写，part_label 写"三联全景中的一张"。web-large 600×466 与 original 4000×2975 的裁边略有不同，aspect 按 display 档填 1.288。

## 新术语（已写入本章 glossary.json，请登记到 _terms.json；正文以纯文字中英对照出现，未用 {{term}}）

- [术语] telephoto-compression（长焦压缩）、camera-angle（机位）、autochrome（奥托克罗姆彩色干板）、photobook（摄影书）。

## 视频

- vid-getty-julia-margaret-cameron（Getty，约 42 分钟）：定不出切题片段的起止时间，未建记录，只放在"延伸"链接。
- 两条视频的 B 站均未见官方或作者上传，写"暂无官方版本"。
