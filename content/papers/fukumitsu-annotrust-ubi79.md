---
title: クラウドソーシングを用いたアノテーションにおける不良回答の検出手法
date: 2023-09-18 # researchmap の年月日
type: domestic
authors: 福光嘉伸, 松田裕貴, 諏訪博彦, 安本慶一
venue: 研究報告ユビキタスコンピューティングシステム（UBI）
detail: Vol.2023-UBI-79, No.18, pp.1-6
location: 長崎県長崎市
conferences:
  - UBI79
keywords:
  - Annotation
  - Crowdsourcing
  - Response Quality
  - Quality Assessment
projects:
  - annotrust-surveysense
pdf: https://yukimat.jp/data/pdf/paper/AnnoTrust_c_202309_fukumitsu_ubi79.pdf
links:
  - label: Conference
    url: http://sigubi.ipsj.or.jp/seminar79/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00227889/
image: ../images/fukumitsu-annotrust-ubi79.webp # 論文 3 ページ・図2 ラベル付与の様子．
bibtex: |
  @inproceedings{bib:fukumitsu_AnnoTrust_ubi79,
    author={福光 嘉伸 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={クラウドソーシングを用いたアノテーションにおける不良回答の検出手法},
    booktitle={研究報告ユビキタスコンピューティングシステム（UBI）},
    volume={2023-UBI-79},
    number={18},
    year={2023},
    pages={1--6}
  }
---

## Abstract

アノテーション作業をクラウドソーシングで行うことにより，低コストで機械学習のための学習データを収集できる．しかし，対価として報酬を付与すると可能な限り速く回答を行おうとする行動が起こり，不良回答が発生する問題がある．そこで，本研究ではアノテーションタスクを対象として不良回答をリアルタイムで検出することを目指し，作業中の画面操作から得られるカーソル移動量や操作時間などの特徴量を用いた検出手法を提案する．本稿では，手法実現のための基礎的な分析として，提案する特徴量と不良回答との関係性を調査した結果，および構築した適切回答・不良回答の分類モデルの評価結果について報告する．
