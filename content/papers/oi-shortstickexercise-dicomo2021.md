---
title: IMUセンサを用いた棒体操トラッキングシステムの検討
date: 2021-07 # 教員のサイトの年月
type: domestic
authors: 大井一輝, 中村優吾, 松田裕貴, 藤本まなと, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集
detail: pp.1520-1526
location: オンライン
conferences:
  - DICOMO2021
keywords:
  - Elderly people
  - Healthcare
  - IMU
  - Activity Recognition
  - Fitness
projects:
  - elderly-support
pdf: https://yukimat.jp/data/pdf/paper/ShortStickExercise_c_202107_oi_dicomo.pdf
links:
  - label: Conference
    url: https://www.dicomo.org/2021/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00213006/
image: ../images/oi-shortstickexercise-dicomo2021.webp # 論文 2 ページ・図1 システムの概要
bibtex: |
  @inproceedings{bib:oi_ShortStickExercise_dicomo2021,
    author={大井 一輝 and 中村 優吾 and 松田 裕貴 and 藤本 まなと and 安本 慶一},
    title={IMUセンサを用いた棒体操トラッキングシステムの検討},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集},
    year={2021},
    pages={1520--1526}
  }
---

## Abstract

高齢者の転倒予防や健康増進の観点から注目を集めている棒体操は，介護施設等でインストラクターや介護職員の指導のもと実施することが一般的である．しかし，不要不急の外出を控えることが推奨されている現在のコロナ禍のような状況においては，各個人が一人で棒体操を実施できることが望ましい．本研究では，高齢者がどの種類の棒体操を，どれくらい実施したのかを自動で記録し，種目毎に正しい動きへ改善するため，リアルタイムでフィードバックを提供できる棒体操支援システムの実現を目指している．本稿では，棒体操支援システムの実現に向けた第一段階として，IMUセンサを用いた棒体操の動作認識手法を提案する．評価実験として，21人の被験者に基本的な8種類の棒体操を3セット（1セット10回）行ってもらい，IMUから得られる線形加速度とクォータニオンのデータを基に，体操動作の分類を行なった．その結果，学習アルゴリズムとしてLightGBMを用いたとき，F値90%の精度を達成することを確認した．
