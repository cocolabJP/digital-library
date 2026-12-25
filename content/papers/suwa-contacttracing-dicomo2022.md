---
title: BLEを用いた濃厚接触判定アプリによるデータ収集実験と評価
date: 2022-07 # 教員のサイトの年月
type: domestic
authors: 諏訪博彦, 松田裕貴, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2022）シンポジウム論文集
detail: pp.133-139
location: オンライン
conferences:
  - DICOMO2022
keywords:
  - Bluetooth Low Energy
  - Smartphone Application
pdf: https://yukimat.jp/data/pdf/paper/ContactTracing_c_202207_suwa_DICOMO.pdf
links:
  - label: Conference
    url: https://dicomo.org/2022/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00219484/
image: ../images/suwa-contacttracing-dicomo2022.webp # 論文 2 ページ・図1 リスクマップの活用イメージ[3]
bibtex: |
  @inproceedings{bib:suwa_contactTracing_DICOMO2022,
    author={諏訪 博彦 and 松田 裕貴 and 安本 慶一},
    title={BLEを用いた濃厚接触判定アプリによるデータ収集実験と評価},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2022）シンポジウム論文集},
    year={2022},
    pages={133-139}
  }
---

## Abstract

COVID-19などの感染症対策のために，濃厚接触を軽減するための経路案内システムの開発を目指し，接触確認モジュールを用いた濃厚接触判定アプリを開発している．本稿では，開発中のアプリの紹介と活用方法，評価実験デザインおよびプレ実験結果についてについて述べる．開発するアプリは，位置情報，BLE受信情報，加速度，地磁気，照度，角速度を日時情報と共に収集する．収集されたデータにより，いつ，どこで，どの程度他者と接触したか把握できるようになる．これらの情報を可視化することで，濃厚接触を避けるような行動変容をユーザに促すことができると考える．先行研究(DICOMO2021)においては，BLE受信情報の取得に失敗している．本研究では，BLE受信情報の取得について改良したアプリについて紹介するとともに，その性能を評価する．プレ実験の結果，BLE受信数からすれ違いの程度を推定できる可能性があることを示している．
