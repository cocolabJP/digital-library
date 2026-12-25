---
title: 競技かるたにおける動作の時系列状況認識手法の検討
date: 2026-09 # 引用文の年月
type: domestic
authors: 武市蓮麻, 松田裕貴
venue: 2026年度情報処理学会関西支部支部大会
detail: G-11, pp.1-7
location: オンライン
conferences:
  - 2026年度情報処理学会関西支部支部大会
keywords:
  - Motion Sensing
  - Behavior Sensing
  - Activity Recognition
pdf: https://cocolab.jp/publication/files/202609_IPSJ-Kansai_Takeichi.pdf
awards:
  - name: 支部大会奨励賞
    date: 2026-09-27
    event: 2026年度情報処理学会関西支部支部大会
    recipients: 武市蓮麻
image: ../images/takeichi-karuta-ipsjkansai2026.webp
bibtex: |
  @inproceedings{bib:takeichi_Karuta_IPSJKansai2026,
    author={武市蓮麻 and 松田裕貴},
    title={{競技かるたにおける動作の時系列状況認識手法の検討}},
    booktitle={2026年度 情報処理学会関西支部 支部大会},
    volume={2026},
    pages={1--7},
    year={2026}
  }
---

## 概要（AIによる要約）

競技かるたは、札の記憶、読みへの反応、構え、払いなどが複雑に組み合わされた競技であり、動作の分析や指導は熟練者の観察と経験に大きく依存している。本研究では、競技者の腕、手首、手の甲、太ももに装着した慣性センサから加速度と角速度を取得し、試合中の「待ち」「構え」「反応」「素振り」などの状態・動作を時系列で認識する手法を検討している。競技かるた経験者3名による4試合、約140分のデータから25,148件の時系列サンプルを構築して評価した。その結果、類似した動作とデータ数の偏りにより、すべての動作を一括して分類する方法では十分な性能を得ることが難しいことが明らかとなった。一方、「素振り・反応」とそれ以外を判別した後、素振りと反応を識別する2段階分類では、反応の適合率0.791、素振りの再現率0.768を達成した。今後はデータの規模と多様性を拡充し、選手の得意・不得意や試合中の動作変化を分析できる指導支援システムへの展開を目指す。
