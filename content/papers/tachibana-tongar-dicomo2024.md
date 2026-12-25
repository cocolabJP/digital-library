---
title: 未知ゴミ識別のための判定手法の比較と実用化に向けた検討
date: 2024-06-26 # researchmap の年月日
type: domestic
authors: 立花巧樹, 呉健朗, 松田裕貴, 諏訪博彦, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2024）シンポジウム論文集
detail: pp.33-38
location: 岩手県花巻市
conferences:
  - DICOMO2024
keywords:
  - Garbage
  - Littering Garbage
  - Garbage Content Estimation
  - IoT
projects:
  - tongar
pdf: https://yukimat.jp/data/pdf/paper/Tongar_c_202407_tachibana_DICOMO.pdf
links:
  - label: Conference
    url: https://dicomo.org/2024/
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/240122
awards:
  - name: ヤングリサーチャー賞
    date: 2024-06-28
    event: DICOMO2024
    recipients: 立花巧樹, 呉健朗, 松田裕貴, 諏訪博彦, 安本慶一
  - name: 野口賞（デモ賞）
    date: 2024-06-28
    event: DICOMO2024
    recipients: 立花巧樹, 呉健朗, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/tachibana-tongar-dicomo2024.webp # 論文 4 ページ・図1 オープンデータセットで収集したデータサンプル
bibtex: |
  @inproceedings{bib:tachibana_tongar_dicomo2024,
    author={立花 巧樹 and 呉 健朗 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={未知ゴミ識別のための判定手法の比較と実用化に向けた検討},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2024）シンポジウム論文集},
    year={2024},
    pages={33--38}
  }
---

## Abstract

ゴミのポイ捨ては野生動物の殺傷に繋がるなど深刻な環境問題に発展している．ポイ捨てを防止する策を講じるために必要な，ポイ捨てゴミの実態やゴミ拾い活動の実績は情報として整理されていない．我々は，カメラ装着型トングを用いて，ゴミを拾うだけで，ゴミの種別・位置情報を網羅的に収集するシステムを提案してきた．しかし，現在のシステムは画像認識モデルのため，学習データに含まれていないゴミが拾われた際に，誤認識が不可避である．この問題を解決するため本稿では，未知のゴミをその他として識別する手法を列挙し，比較検討する．実験結果より，多クラス分類モデルを用いることで，F値77%の精度を達成した．
