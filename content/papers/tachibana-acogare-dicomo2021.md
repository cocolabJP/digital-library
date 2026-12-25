---
title: スマートウォッチの音響センサを用いたポイ捨てごみの種別認識手法の提案と評価
date: 2021-07 # 教員のサイトの年月
type: domestic
authors: 立花巧樹, 中村優吾, 松田裕貴, 諏訪博彦, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集
detail: pp.325-332
location: オンライン
conferences:
  - DICOMO2021
keywords:
  - Acoustic Signal Processing
  - Wearable Computing
  - Garbage
  - Littering Garbage
  - Garbage Content Estimation
projects:
  - tongar
pdf: https://yukimat.jp/data/pdf/paper/ACOGARE_c_202107_tachibana_dicomo.pdf
links:
  - label: Conference
    url: https://www.dicomo.org/2021/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00212836/
awards:
  - name: ヤングリサーチャ賞
    date: 2021-07
    event: DICOMO2021
    recipients: 立花巧樹, 中村優吾, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/tachibana-acogare-dicomo2021.webp # 論文 2 ページ・図1 提案システムの概念図
bibtex: |
  @inproceedings{bib:tachibana_ACOGARE_dicomo2021,
    author={立花 巧樹 and 中村 優吾 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={スマートウォッチの音響センサを用いたポイ捨てごみの種別認識手法の提案と評価},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集},
    year={2021},
    pages={325--332}
  }
---

## Abstract

ごみのポイ捨ては社会問題に発展している．ポイ捨てを防止する方法として，ごみ箱やポイ捨て禁止の旨が書かれた看板をポイ捨てされる場所に設置して，未然にポイ捨てを防止する都市デザイン的アプローチが考えられる．しかし，ごみ箱やポイ捨て禁止の旨が書かれた看板を，ポイ捨てが起こりうる場所全てに配置することは，現実的ではない．したがって，ポイ捨てが多くされる場所に対して効率的に配置することが求められる．そのためには，ごみの種別・位置を網羅的に事前に把握することが必要である．しかし，既存手法では，本問題を解決することは困難である．本研究では，ユーザが装着しているスマートウォッチから得られるセンサデータのみを用いて，ごみの種別および位置を推定するシステムを提案してきた．本システムは，ユーザがごみを叩きながらごみ拾いをするのみで，ごみの種別・位置を記録することが可能である．本稿では，スマートウォッチの音響センサから得られるデータを用いてモデルの構築を行い，評価実験を行った．実験結果より，LightGBMを用いた際におけるモデルの精度が最も高くなった．
