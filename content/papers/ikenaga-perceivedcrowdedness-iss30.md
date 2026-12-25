---
title: BLE受信状況に基づくバス乗客の体感混雑度推定手法の検討
date: 2024-02-09 # researchmap の年月日
type: domestic
authors: 池永拓海, 松田裕貴, 後藤逸兵, 上田健太郎, 諏訪博彦, 安本慶一
venue: 第30回社会情報システム学シンポジウム（ISS30）
detail: pp.1-6
location: 東京都調布市
conferences:
  - ISS30
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
  - Subjective Perception
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Bus-IoPT_c_202402_ikenaga_ISS30.pdf
links:
  - label: Conference
    url: https://sig-iss.work/30index.html
image: ../images/ikenaga-perceivedcrowdedness-iss30.webp # 論文 1 ページ・図1 車内人数と体感混雑度の関係
bibtex: |
  @inproceedings{bib:ikenaga_perceivedCrowdedness_iss30,
    author={池永 拓海 and 松田 裕貴 and 後藤 逸兵 and 上田 健太郎 and 諏訪 博彦 and 安本 慶一},
    title={BLE受信状況に基づくバス乗客の体感混雑度推定手法の検討},
    booktitle={第30回社会情報システム学シンポジウム（ISS30）},
    year={2024},
    pages={1--6}
  }
---

## Abstract

バスをはじめとする交通機関の情報を正確に推定することは，交通システムの効率化と乗客の快適性の向上に不可欠である．バス車内の情報を推定する既存手法として，乗客の所持するデバイスが発信するBLE信号情報を用いて，車内人数を推定する手法が提案されている． このアプローチでは，主に車内人数の推定のみに焦点を当てているが，同じ車内人数でも乗客が感じる混雑度はそれぞれ異なるため，各停留所間の体感混雑度を推定することは重要である．本研究では，車内人数の推定で効果が確認されているBLE信号情報を利用して，乗客の体感混雑度を推定可能かどうかをを評価する．実験の結果，正解率による評価で0.653（車内人数），0.513（体感混雑度）となり，BLE信号情報で体感混雑度の大まかな傾向を捉えることができるとわかった．
