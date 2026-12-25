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

Table Generationは，複数の要素を比較する際に有用な技術である．本研究では，観光地（POI）のレビュー情報を基に観光地間の比較表を自動生成する新しい手法を提案する．レビューから属性-レビューペアを抽出し，それを属性ごとに整理した情報をLLMsに入力することで，客観的要素と主観的要素を含む比較表の生成を可能にした．評価実験では，無作為なレビュー入力やレビューを使用しない手法と比較して，提案手法が優れた比較表を生成できることを確認した．本研究は，観光地選定を支援する実用的なアプローチを提示し，Table Generationタスクに新たな視点を提供するものである．
