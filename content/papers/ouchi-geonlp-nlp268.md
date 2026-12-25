---
title: その場所らしい経験は書けているか？移動軌跡に基づく文章生成のための場所弁別性評価
date: 2026-06 # 引用文の年月
type: domestic
authors: 大内啓樹, 谷端真瑠, 坪内孝太, 松田裕貴, 諏訪博彦
venue: 研究報告自然言語処理（NL）
detail: Vol.2026-NL-268, No.3, pp.1-13
location: 東京都国立市
conferences:
  - NL268
keywords:
  - Tourism
  - Large Language Models
  - Geographic Information
projects:
  - travelogue-nlp
organizations:
  - naist
  - ly-corp
collaborative: true
links:
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/2010090
bibtex: |
  @inproceedings{bib:ouchi_geonlp_nlp268,
    author={大内啓樹 and 谷端真瑠 and 坪内孝太 and 松田裕貴 and 諏訪博彦},
    title={{その場所らしい経験は書けているか？移動軌跡に基づく文章生成のための場所弁別性評価}},
    booktitle={研究報告自然言語処理（NL）},
    volume={2026-NL-268},
    number={3},
    pages={1--13},
    year={2026}
  }
---

## Abstract

移動軌跡に基づく文章生成では，訪問先を列挙するだけでなく，その場所での行動，知覚，印象といった多様な経験を記述することが求められる．しかし，大規模言語モデルが生成した文章は，流暢で自然であっても，対象の場所・施設のカテゴリから容易に想定できる一般的な行動や印象を述べるにとどまり，その場所特有の記述に乏しい場合がある．例えば，ある美術館について「展示をじっくり見て過ごした」「館内は静かだった」とだけ書かれている場合，その記述は「美術館」カテゴリに属する別の美術館にも当てはまる．本稿では，このような施設カテゴリに依存した一般的な記述を「カテゴリ文」と呼ぶ．カテゴリ文にとどまる生成文の問題を背景として，場所経験記述の弁別可能性を評価するため，Place Discriminability Score（PDS）に基づく評価枠組みを提案する．本枠組みでは，場所特定モデルが入力生成文を手がかりに，候補集合の中から正解の場所を識別する過程を利用し，生成文の場所弁別性を評価する．実験では，場所特有の手がかりを増減させた条件に対して，PDSが概ね期待通りに変化することを確認した．さらに，人手判定との比較により，PDSが人間にとっての識別しやすさとも整合することを示した．
