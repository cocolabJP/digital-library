---
title: 周辺エリアのPoI別時系列混雑情報を用いたメッシュの混雑予測
date: 2021-07 # 教員のサイトの年月
type: domestic
authors: 山田理, 松田裕貴, 諏訪博彦, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集
detail: pp.54-61
location: オンライン
conferences:
  - DICOMO2021
keywords:
  - Points of Interest
  - Crowdedness Estimation
  - Human Mobility Analysis
pdf: https://yukimat.jp/data/pdf/paper/PeopleFlow_c_202107_yamada_dicomo.pdf
links:
  - label: Conference
    url: https://www.dicomo.org/2021/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00212801/
awards:
  - name: 優秀論文賞
    date: 2021-07
    event: DICOMO2021
    recipients: 山田理, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/yamada-peopleflow-dicomo2021.webp # 論文 5 ページ・図2 本研究で解決したい課題の概略図
bibtex: |
  @inproceedings{bib:yamada_PeopleFlow_dicomo2021,
    author={山田 理 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={周辺エリアのPoI別時系列混雑情報を用いたメッシュの混雑予測},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集},
    volume={2021},
    number={1},
    year={2021},
    pages={54--61}
  }
---

## Abstract

近年流行しているCOVID-19は世界中で感染者を増やし，社会的問題へと発展している．感染拡大を防ぐためには，混雑を避け，人との接触を抑えることが重要である．混雑を避けるためには，事前に混雑を把握できる必要があり，混雑度の推定においては群衆における行動の予測が不可欠である．行動予測は空間的特徴と時間的特徴の2つの要素からなり，2つの特徴を組み合わせた予測モデル構築が行われてきた．人の行動は，POI (Point of interest)情報と密接に関連している．PoIは空間的特徴を表し，場所の特徴を表現する．既存のアプローチでは，PoIがもつ空間的特徴に着目し，さまざまな手法で予測モデルに組みこんでいる．しかし，PoIは空間的特徴だけではなく，時間的特徴も持つ，本論文においては，PoIが持つ時間的特徴に着目し，PoI別時系列混雑度データを用いてメッシュ領域混雑度予測手法を提案する．評価の結果，PoI別時系列混雑度情報を用いることで，用いない場合と比べて，メッシュ領域の混雑度（存在人数）の予測に関して，最大23％予測誤差が減少した．また，PoI別人数混雑度情報を用いることで，30分先のメッシュ領域混雑度を最小誤差率1.27%で予測可能であることを示した．
