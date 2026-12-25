---
title: レビュー情報を用いたLLMによる観光地比較表生成
date: 2025-03 # 引用文の年月
type: domestic
authors: 辻本陵, 坪内孝太, 山下達雄, 松田裕貴, 諏訪博彦, 大内啓樹
venue: 言語処理学会第31回年次大会 (NLP2025)
detail: pp.1926-1931
location: 長崎県長崎市
conferences:
  - NLP2025
keywords:
  - Tourism Support
  - Points of Interest
  - Large Language Models
  - Information Provisioning
projects:
  - travelogue-nlp
organizations:
  - naist
  - ly-corp
pdf: https://cocolab.jp/publication/files/202503_NLP31_Tsujimoto.pdf
links:
  - label: Program
    url: https://www.anlp.jp/proceedings/annual_meeting/2025/#P5-2
image: ../images/tsujimoto-poitable-nlp2025.webp # 図1 比較表の例
bibtex: |
  @inproceedings{bib:tsujimoto_POITable_NLP2025,
    author={辻本陵 and 坪内孝太 and 山下達雄 and 松田裕貴 and 諏訪博彦 and 大内啓樹},
    title={{レビュー情報を用いたLLMによる観光地比較表生成}},
    booktitle={言語処理学会第31回年次大会 (NLP2025)},
    pages={1926--1931},
    year={2025},
    note={P5-2},
    url={https://www.anlp.jp/proceedings/annual_meeting/2025/#P5-2}
  }
---

## Abstract

観光地の候補を比較するとき，設備などの事実と，訪れた人の感想を同じ観点で見比べられるようにする．各レビューから観光地の属性とそれに対応する記述を取り出し，属性別に整理してから大規模言語モデルに比較表を生成させる．レビューを無作為に与える場合や，レビューを使わない場合と比較し，属性ごとに根拠をそろえる効果を検証した．
