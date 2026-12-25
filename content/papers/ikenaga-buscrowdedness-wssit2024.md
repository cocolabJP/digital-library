---
title: BLE受信状況に基づくバス乗降者数推定手法の提案と評価
date: 2024-03-02 # researchmap の年月日
type: domestic
authors: 池永拓海, 後藤逸兵, 上田健太郎, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）
detail: pp.1-7
location: 北海道虻田郡
conferences:
  - SIG-SAI49
  - WSSIT2024
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Bus_c_202403_ikenaga_sigsai.pdf
links:
  - label: Conference
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2024-03
image: ../images/ikenaga-buscrowdedness-wssit2024.webp # 論文 3 ページ・図2 BLE スキャナの設置位置
bibtex: |
  @inproceedings{bib:ikenaga_busCrowdedness_wssit2024,
    author={池永 拓海 and 後藤 逸兵 and 上田 健太郎 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLE受信状況に基づくバス乗降者数推定手法の提案と評価},
    booktitle={第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）},
    year={2024},
    pages={1--7}
  }
---

## Abstract

バス車内の混雑度や乗降の多い停留所をを把握することは，交通システムの効率化と乗客の快適性の向上に不可欠である．バスの混雑度を推定する既存手法として，乗客の所持する電子機器が発信するBLE信号情報を用いた手法が提案されている．このアプローチでは，乗客のプライバシー保護と導入コスト削減を実現しているが，主に車内人数の推定のみに焦点が当てられている．しかし，交通システムの最適化には，各停留所での乗降者数の情報を把握することも重要である．本研究では，BLE信号情報を利用して，乗客の乗降を表す特徴量を作成し，機械学習モデルを用いて乗降者数推定を行う手法を提案する．本研究の有効性を検証するため，奈良交通株式会社の協力のもと，実際に運行する路線バスにおいてデータ収集実験を行い，機械学習モデルを構築してバス乗客の乗降者数推定を行った結果，平均絶対誤差1.142（乗者数），1.290（降車数）の精度で推定できることを示した．
