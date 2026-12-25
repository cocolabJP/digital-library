---
title: BLEの時系列RSSIに基づく人流クラスタを使用した移動方向と人数の推定
date: 2023-11-16 # researchmap の年月日
type: domestic
authors: 後藤逸兵, 上田健太郎, 松田裕貴, 諏訪博彦, 安本慶一
venue: コラボレーションとネットワークサービスワークショップ2023（CN Workshop '23）
detail: pp.17-23
location: 群馬県吾妻郡
conferences:
  - CNWS2023
keywords:
  - Bluetooth Low Energy
  - People Flow Estimation
  - Clustering
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Street_c_202311_goto_CNWS.pdf
links:
  - label: Conference
    url: https://www.ipsj.or.jp/sig/cn/cnws/2023/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00229383/
image: ../images/goto-blessmidousuji-cnws2023.webp # 論文 5 ページ・図5 映像の一部
bibtex: |
  @inproceedings{bib:goto_blessMidousuji_cnws2023,
    author={後藤 逸兵 and 上田 健太郎 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLEの時系列RSSIに基づく人流クラスタを使用した移動方向と人数の推定},
    booktitle={コラボレーションとネットワークサービスワークショップ2023（CN Workshop'23）},
    volume={2023},
    year={2023},
    pages={17--23}
  }
---

## Abstract

都市計画や商業施設の最適化に際し，人流解析は不可欠である．現在，カメラベースの人流解析手法が広く採用されているが，これに伴う高いコストやプライバシーの問題が浮き彫りになっている．これらの問題を解決する新たなアプローチとして，BLE（Bluetooth Low Energy）を活用した手法が多数提案されている．しかし，多くの先行研究は空間の混雑度に重点を置いており，移動方向の分析は十分に行われていない．本研究では，移動方向を捉えるために２台のBLEセンサを用いた移動方向（上向き，下向き）を考慮した通行量推定手法を提案する．提案手法では，2台のセンサから得られる時系列データを基に，データ間の差分を作成しクラスタリングを行い，各クラスタに所属するBLEアドレス数を特徴量として通行量を推定する．本手法の有効性を評価するため，大阪府の御堂筋で実験を行い，5分単位の通行量の評価を行なった．その結果，クラスタリングを用いた提案手法では，上向き・下向き・全体の通行量に対してそれぞれ平均絶対誤差20.8，16.3，22.9で推定できることを示した．
