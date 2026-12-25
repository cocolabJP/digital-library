---
title: PoI別時系列混雑度情報用いたメッシュにおける混雑度予測の検証
date: 2021-10-25 # researchmap の年月日
type: domestic
authors: 山田理, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第29回マルチメディア通信と分散処理ワークショップ論文集（DPSWS '21）
detail: pp.41-49
location: 鹿児島県霧島市
conferences:
  - DPSWS2021
keywords:
  - Points of Interest
  - Crowdedness Estimation
  - Human Mobility Analysis
pdf: https://yukimat.jp/data/pdf/paper/PeopleFlow_c_202110_yamada_DPSWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20211027235029/https://www.dpsws.org/2021/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00213251/
image: ../images/yamada-peopleflow-dpsws2021.webp # 論文 5 ページ・図2 本研究で解決したい課題の概略図
bibtex: |
  @inproceedings{bib:yamada_PeopleFlow_dpsws2021,
    author={山田 理 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={PoI別時系列混雑度情報用いたメッシュにおける混雑度予測の検証},
    booktitle={第29回マルチメディア通信と分散処理ワークショップ論文集（DPSWS '21）},
    year={2021},
    pages={41--49}
  }
---

## Abstract

近年流行しているCOVID-19は世界中で感染者を増やし，深刻な問題を引き起こしている．感染拡大を防ぐ手段として，混雑を避け，人との接触を抑えることが挙げられる．混雑を避けるためには，人（群衆）における行動を予測し，事前に混雑を把握する必要がある．行動予測は空間的特徴と時間的特徴の2つの要素からなり，これらの特徴を組み合わせ，より精度の高い予測モデルが構築されてきた．その中でも空間的特徴として，人の行動と密接に関連し，場所の特徴を表現するPoI (Point of Interest）情報を用いた手法が提案されている．しかし，PoIは空間的特徴だけではなく，時間的特徴も持つ．本論文においては，PoIが持つ時間的特徴に着目し，PoI別時系列混雑度データを用いてメッシュ領域混雑度予測手法を提案する．評価の結果，PoI別混雑度情報を用いることで，人数データのみで学習し予測した場合と比べて，3時間後におけるメッシュ領域の混雑度（存在人数）の予測に関して，最大50%予測誤差が減少し，最小誤差率約5%で予測可能であることを示した．また，PoI別時系列混雑度情報を用いることで時系列を考慮しない場合と比べ，精度の向上がみられた．
