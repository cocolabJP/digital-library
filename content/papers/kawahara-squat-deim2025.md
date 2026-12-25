---
title: パワーリフティング競技におけるウェアラブルセンサを用いたスクワット試技判定手法
date: 2025-03 # 引用文の年月
type: domestic
authors: 河原美優, 松田裕貴, 後藤佑介
venue: 第17回データ工学と情報マネジメントに関するフォーラム（DEIM2025）
detail: pp.1-7
location: オンライン
conferences:
  - DEIM2025
keywords:
  - Sports
  - Wearable Computing
  - Motion Sensing
  - Machine Learning
pdf: https://cocolab.jp/publication/files/202501_DEIM_Kawahara.pdf
links:
  - label: Conference
    url: https://pub.confit.atlas.jp/ja/event/deim2025/presentation/9K-02
image: ../images/kawahara-squat-deim2025.webp # 図2 提案手法の構成
bibtex: |
  @inproceedings{bib:kawahara_Squat_DEIM2025,
    author={河原美優 and 松田裕貴 and 後藤佑介},
    title={{パワーリフティング競技におけるウェアラブルセンサを用いたスクワット試技判定手法}},
    booktitle={第17回データ工学と情報マネジメントに関するフォーラム（DEIM2025）},
    pages={1--7},
    year={2025},
    note={9K-02},
    url={https://cocolab.jp/publication/files/202501_DEIM_Kawahara.pdf}
  }
---

## Abstract

近年，多くの国で，スポーツの競技力向上や怪我の予防を目的とした情報科学技術に関する研究が進められている．パワーリフティング競技の一つであるスクワットでは，試技者はバーベルを持ち上げた状態で膝を曲げ，腰の位置を下げて姿勢を低くする．このとき，ヒップジョイント部の大腿部上面が膝の上面より低くなるまでしゃがむことで，成功試技と判定される．パワーリフティング競技の技術向上のため，試技者が試技動作を効率的に習得できる仕組みを構築することは重要である．しかし，パワーリフティング競技における試技の成功判定は，3名の審判による目視に依存しており，試技者のみで試技を判定することは困難である．本研究では，ウェアラブルセンサを用いてスクワット試技の判定を支援する手法を提案する．提案手法では，試技者に装着した加速度センサの測定データを用いて機械学習を行うことで，パワーリフティングにおけるスクワット試技の成功判定を行う．また，スクワット試技の測定データを用いて機械学習モデルを作成し，Leave-One-Out Cross-Validation法による評価を行った．成功試技と失敗試技の2クラス分類に基づく混同行列および評価指標では，F-measureの値が0.643であり，機械学習モデルの精度が良好であることを確認した．提案手法を用いることで，試技者自身が試技を判定でき，実際の競技を想定したスクワット試技の動作を習得できる．
