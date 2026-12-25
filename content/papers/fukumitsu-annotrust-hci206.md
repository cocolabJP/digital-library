---
title: 固有表現アノテーションにおける画面操作記録を用いた不良回答検出
date: 2024-01-16 # researchmap の年月日
type: domestic
authors: 福光嘉伸, 松田裕貴, 諏訪博彦, 安本慶一
venue: 研究報告ヒューマンコンピュータインタラクション（HCI）
detail: Vol.2024-HCI-206, No.40, pp.1-7
location: 沖縄県那覇市
conferences:
  - HCI206
keywords:
  - Annotation
  - Crowdsourcing
  - Response Quality
  - Quality Assessment
projects:
  - annotrust-surveysense
pdf: https://yukimat.jp/data/pdf/paper/AnnoTrust_c_202401_fukumitsu_hci206.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240416184046/http://www.sighci.jp/events/sig/206
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00231531/
image: ../images/fukumitsu-annotrust-hci206.webp # 論文 2 ページ・図1 提案手法の概要
bibtex: |
  @inproceedings{bib:fukumitsu_AnnoTrust_hci206,
    author={福光 嘉伸 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={固有表現アノテーションにおける画面操作記録を用いた不良回答検出},
    booktitle={研究報告ヒューマンコンピュータインタラクション（HCI）},
    volume={2024-HCI-206},
    number={40},
    year={2024},
    pages={1--7}
  }
---

## Abstract

アノテーション作業をクラウドソーシングで行うことにより，低コストで機械学習のための学習データを収集できる．しかし，得られるデータの品質に大きなばらつきがあり，対価として報酬を付与すると可能な限り速く回答を行おうとする行動によって不良回答が発生する問題がある．そこで，本研究ではアノテーションタスクを対象として不良回答をリアルタイムで検出することを目的とし，作業中の画面操作から得られるカーソル移動量や操作時間などの特徴量を用いた検出手法を提案する．本稿では，適切回答・不良回答の分類を行い，精度を評価するとともに分類において重要な特徴量について分析を行う．機械学習モデルによる分類では，0.738のAccuracyが得られ，ラベル付与数と，ラベル付与毎の平均カーソル移動量・クリック回数が，分類において重要であることが分かった．
