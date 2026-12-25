---
title: アクティブ音響センシングによるポイ捨てゴミの種別認識手法の提案
date: 2022-07 # 教員のサイトの年月
type: domestic
authors: 立花巧樹, 松田裕貴, 磯部海斗, 真弓大輝, 諏訪博彦, 安本慶一, 村尾和哉
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2022）シンポジウム論文集
detail: pp.258-264
location: オンライン
conferences:
  - DICOMO2022
keywords:
  - Acoustic Signal Processing
  - Garbage
  - Littering Garbage
  - Garbage Content Estimation
projects:
  - tongar
pdf: https://yukimat.jp/data/pdf/paper/Tongaraas_c_202207_tachibana_DICOMO.pdf
links:
  - label: Conference
    url: https://dicomo.org/2022/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00219501/
image: ../images/tachibana-tongaraas-dicomo2022.webp # 論文 3 ページ・図1 Tongaraas のシステム概要
bibtex: |
  @inproceedings{bib:tachibana_Tongaraas_DICOMO2022,
    author={立花 巧樹 and 松田 裕貴 and 磯部 海斗 and 真弓 大輝 and 諏訪 博彦 and 安本 慶一 and 村尾 和哉},
    title={アクティブ音響センシングによるポイ捨てゴミの種別認識手法の提案},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2022）シンポジウム論文集},
    year={2022},
    pages={258--264}
  }
---

## Abstract

ゴミのポイ捨ては野生動物の殺傷に繋がるなど深刻な環境問題に発展している．ポイ捨てを防止する策を講じるために必要な，ポイ捨てゴミの実態やゴミ拾い活動の実績は情報として整理されていないのが実態である．したがって本研究では，ゴミの種別・位置情報を網羅的に収集するシステムの実現を目的としている．本研究の目的を達成するために，これまでに腕に装着しているスマートウォッチの音響センサを用いたポイ捨てゴミの認識手法や，ゴミ拾い用のトングに搭載した小型カメラを用いたポイ捨てゴミの認識手法を提案してきた．しかし，これらの研究では，ゴミの種別推定における範囲の制限，認識精度の精度不足，プライバシーの問題などが存在した．上記問題を解決するために本稿では，ゴミ拾い用トングにアクティブ音響センシングを組み合わせた，ゴミ種別認識システム Tongaraas を提案する．評価実験にて，缶・タバコ・紙類・プラスチック袋・ペットボトル・何も掴んでいない状態の6種類のデータセットを構築し，ゴミ種別認識モデルを構築した結果，F値0.622が得られ，アクティブ音響センシングを用いたゴミ種別認識の実現可能性が示唆された．また，ゴミの形状や大きさによって，トングとゴミの接触の仕方や音響特性が大きく変化することが，認識性能に影響を与える可能性を明らかにした．
