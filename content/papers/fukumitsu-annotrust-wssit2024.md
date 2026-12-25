---
title: クラウドソーシングでの固有表現アノテーションにおける不良回答の検出
date: 2024-03-02 # researchmap の年月日
type: domestic
authors: 福光嘉伸, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第19回行動変容と社会システム研究会（BCSS）/ 社会システムと情報技術研究ウィーク（WSSIT '24）
detail: pp.1-8
location: 北海道虻田郡
conferences:
  - BCSS19
  - WSSIT2024
keywords:
  - Annotation
  - Crowdsourcing
  - Response Quality
  - Quality Assessment
projects:
  - annotrust-surveysense
pdf: https://yukimat.jp/data/pdf/paper/AnnoTrust_c_202403_fukumitsu_bcss10.pdf
links:
  - label: Conference
    url: https://bcss.ubi-lab.com/history/19th
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00232748/
image: ../images/fukumitsu-annotrust-wssit2024.webp # 論文 3 ページ・図1 提案手法の概要
bibtex: |
  @inproceedings{bib:fukumitsu_AnnoTrust_wssit2024,
    author={福光 嘉伸 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={クラウドソーシングでの固有表現アノテーションにおける不良回答の検出},
    booktitle={第19回行動変容と社会システム研究会（BCSS）/ 社会システムと情報技術研究ウィーク（WSSIT '24）},
    volume={10},
    year={2024},
    pages={1--8}
  }
---

## Abstract

データのアノテーション作業をクラウドソーシングで行うことで，低コストで機械学習のための学習データを収集できる．しかし，コストと引き換えに得られるデータの品質に大きなばらつきがあり，特に対価として報酬を付与すると可能な限り速く回答を行おうとする行動により不良回答が発生する問題がある．そこで，本研究では固有表現アノテーションを対象として不良回答をリアルタイムで検出することを目的とし，作業中の画面操作から得られるカーソル移動量や操作時間などの特徴量を用いた検出手法を提案する．本稿では，クラウドワーカーを対象に検証実験を行うとともに，分類精度の改善を目的に個人差を反映できる特徴量を追加する．機械学習モデルによる分類では，学内学生とクラウドワーカーのデータ両方を用いたデータセットにおいて0.747のAccuracyが得られ，ラベル付与数に関する特徴量が分類において重要であることが分かった．

Annotation tasks can be performed via crowdsourcing to collect training data for machine learning at a low cost. However, the quality of the data obtained can vary, and there is an issue with careless responses due to workers trying to answer as quickly as possible to earn rewards. Therefore, this study proposes a real-time method for detecting careless responses in named entity annotation tasks. This method utilizes features such as cursor movement and response time, obtained from screen operations during the annotation task. The authors obtained an accuracy of 0.747 in the dataset combining data from students and crowdworkers. The authors also found that the number of assigned labels is a crucial feature of this classification.
