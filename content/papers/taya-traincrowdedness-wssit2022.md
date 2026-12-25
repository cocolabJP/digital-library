---
title: BLE信号を用いた電車車両における混雑度推定手法の検討
date: 2022-03 # 教員のサイトの年月
type: domestic
authors: 田谷瑛悟, 金光勇慈, 立花巧樹, 中村優吾, 松田裕貴, 諏訪博彦, 安本慶一
venue: 電子情報通信学会技術研究報告（AI2021-30）/ 社会システムと情報技術研究ウィーク（WSSIT '22）
detail: Vol.121, No.439, pp.25-30
location: 北海道虻田郡
conferences:
  - WSSIT2022
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Train_c_202203_taya_SIGAI.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20230313070659/https://www.ai.comp.ae.keio.ac.jp/wssit2022/
  - label: 技報閲覧サービス
    url: https://ken.ieice.org/ken/paper/20220312jCjT/
image: ../images/taya-traincrowdedness-wssit2022.webp # 論文 3 ページ・図2 センシングプロセスの概要
bibtex: |
  @inproceedings{bib:taya_trainCrowdedness_wssit2022,
    author={田谷 瑛悟 and 金光 勇慈 and 立花 巧樹 and 中村 優吾 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLE信号を用いた電車車両における混雑度推定手法の検討},
    booktitle={電子情報通信学会技術研究報告（AI2021-30）},
    volume={121},
    number={439},
    year={2022},
    pages={25--30}
  }
---

## Abstract

電車は人々の移動手段としての役割を果たす重要な移動手段である．近年では，COVID-19のパンデミックの防止や利用の快適性向上を目的に，車両ごとの混雑度を推定することが求められている．しかしながら乗客のプライバシーを侵害することなく，混雑度を推定することは難しい．これまでに，我々はBLE信号を用いることでプライバシを保護しつつ，バスの混雑度を推定するシステムを構築，評価してきた．本研究では，近畿日本鉄道株式会社協力のもと，上記のシステムを用いて電車でBLE信号を収集した．そして，機械学習の回帰モデルを構築して電車の車両ごとの混雑度を推定した結果，MAEが0.56，MAPEが0.27の精度で推定できることが示された．
