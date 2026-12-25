---
title: ウェアラブル慣性センサを用いたバレーボール選手のレシーブ得意・不得意コース認識システムの検討
date: 2026-09 # 引用文の年月
type: domestic
authors: 阪本藻太, 松田裕貴
venue: 2026年度情報処理学会関西支部支部大会
detail: G-12, pp.1-8
location: オンライン
conferences:
  - 2026年度情報処理学会関西支部支部大会
keywords:
  - Motion Sensing
  - Behavior Sensing
  - Activity Recognition
  - Sports
  - Wearable Computing
pdf: https://cocolab.jp/publication/files/202609_IPSJ-Kansai_Sakamoto.pdf
image: ../images/sakamoto-volleyball-ipsjkansai2026.webp
bibtex: |
  @inproceedings{bib:sakamoto_Volleyball_IPSJKansai2026,
    author={阪本藻太 and 松田裕貴},
    title={{ウェアラブル慣性センサを用いたバレーボール選手のレシーブ得意・不得意コース認識システムの検討}},
    booktitle={2026年度 情報処理学会関西支部 支部大会},
    volume={2026},
    pages={1--8},
    year={2026}
  }
---

## 概要（AIによる要約）

バレーボールのスパイクレシーブでは、選手ごとに得意・不得意なコースが異なるが、守備位置や守備範囲は指導者や選手の経験に基づいて決められることが多い。本研究では、ウェアラブル慣性センサから取得した身体運動データを用いて、スパイクレシーブの成功・失敗を判定し、選手ごとのレシーブ特性を定量化する手法を検討している。スパイカーの利き腕と、レシーバーの両手首、両足首、腰にセンサを装着し、スパイク前後1.5秒間の加速度・角速度データから特徴量を抽出して機械学習モデルを構築した。Left、Center、Rightの3コースを含む306試行を評価した結果、全コースを対象とした成功・失敗判定では、Accuracy 58.8%、F1-score 60.0%となった。また、レシーバーの手首や足、腰だけでなく、スパイカーの手首の動きも判定に関係する可能性が示された。今後は複数選手のデータを収集して判定性能を向上させ、選手ごとの得意・不得意コースに基づく守備位置や守備隊形を提案するシステムへの展開を目指す。
