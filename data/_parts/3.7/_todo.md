# 3.7 服装 · 待处理事项（2026-11-25）

## 新术语（已写进本章 glossary.json，需总控登记到 _terms.json，owner 3.7）

- [术语] corset（紧身胸衣）
- [术语] pannier（侧裙撑）
- [术语] leg-of-mutton-sleeve（羊腿袖）
- [术语] bias-cut（斜裁）
- [术语] empire-waist（帝政高腰）
- bustle、new-look 为已登记的本章 owner 术语，同在 glossary.json。silhouette（2.4）、flat-pattern-cutting（4.6）只在正文引用。

## 视频

- [视频] 清单里的 vid-met-sleeping-beauties-tour（q2bOFdvcLEc，The Met，19:24，可嵌入）未用：内容以展览的感官与技术手段为主，讲廓形的部分少。换成 V&A「Fashion Unpicked」三段（均 oEmbed 200、playableInEmbed=true、频道 Victoria and Albert Museum）：K8ch2Ixxf2M（迪奥 Bar，4:32）、MOxD8Zborw0（1890 年代鲸骨胸衣与羊腿袖，12:26，从 1:29 起）、E3sKPyLQaGc（龙袍料改制的欧洲晨袍，10:35）。均无官方中文字幕；B 站未找到 V&A 官方上传，写"暂无官方版本"。

## 年代与归属

- [年代] anon-qing-jifu-1796：CMA API 的 creation_date 为 "late 1700s"（earliest 1775、latest 1799），culture 却写 "Jiaqing period (1796–1820)"，两者只在 1796–1799 重叠。按重叠区间录为"约 1796–1799 年"（circa），id 不变。若总控倾向以 creation_date 为准（1775–1799），id 年代段需改为 1775。
- [归属] kruysveldtdemare-dress-jacket-1952：Rijksmuseum 记录为"modeontwerper: naar Christian Dior, Parijs; licentiehouder: Catharina Kruysveldt-de Mare"，即按迪奥设计授权制作。creators 已列两人。迪奥 1957 年去世，设计本身是否仍受保护存疑；本站仅依据馆方 PDM 标注使用，license.note 已如实写明。阶段 4 重点抽查；若需撤下，代表作位置可由 dior-bar-1947（link_only）独自承担，铅笔裙轮廓改在正文用文字说明。
- [归属] stapelveld-ensemble-1948：馆方列出裁缝 mevrouw Stapelveld（coupeuse）及 Liberty & Co.、Joles & Co.（未注明角色，推测为面料商号），creators 如实照录。PDM 依据同为馆方标注。
- [年代] barbier-robe-du-soir-1913：版面签名为"G. BARBIER 1912"，馆方年代为 1913（杂志刊期），按馆方录 1913。
- [标题] vanasch-wedding-dress-1908：馆方荷兰语题名为"Trouwjurk met poffende mouwen"（泡袖婚纱），英语题名为 leg of mutton sleeves。title.zh 用"泡袖婚纱"，与登记表 title_zh"羊腿袖婚纱"略有出入，不影响 id。
- [链接] dior-bar-1947：Met 藏品页对脚本返回 429（Incapsula），以 Met API objects/81460 确认对象存在（"Bar"，House of Dior / Christian Dior，spring/summer 1947，C.I.58.34.30，isPublicDomain=false，objectName Jacket）。

## 图片

- 全部 Rijksmuseum 作品按指南用 500, / 1280, / 2560, 三档（清单写的 1400, / 2400, 不用），三档均实测 200 image/jpeg，2560 档实际宽 2560。CMA 1983.32 的 _web（1223 px）与 _print（3400 px）均 200。
- 清单提到的 hanfu-flat-cut.svg 未单独做：平面裁剪与立体裁剪的对照统一画在 c37-flat-vs-fitted.svg（抽象 T 字形，不特指某一种汉服）。
- [2026-12-23 处理] 阶段 4 核验必须修 1（D-77）：kruysveldtdemare-dress-jacket-1952、joles-crepe-dress-1930 改 link_only + 自绘示意；stapelveld-ensemble-1948 退役；新增 anon-dance-dress-1926（Rijksmuseum BK-1973-370-A，IIIF CkGnz，PDM 1.0，约 1926 年，佚名），放在 1910–1920 年代一节；dior-bar-1947 的对照例子改为 anon-gown-1840。
