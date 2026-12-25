---
title: 珠算学習支援システムのための映像分析に基づく操作完了検知手法の提案
date: 2026-05 # 引用文の年月
type: domestic
authors: 𠮷村太斗, 松田裕貴
venue: 研究報告モバイルコンピューティングと新社会システム（MBL）
detail: Vol.2026-MBL-119, No.42, pp.1-7
location: 沖縄県宮古島市
conferences:
  - MBL119
keywords:
  - Abacus
  - Image Processing
  - Image Recognition
  - Hand Tracking
  - AR Marker
  - Learning Support Systems
  - Education
  - Gamification
  - IoT
  - Mobile Computing
projects:
  - abacaas-calcquest
pdf: https://cocolab.jp/publication/files/202605_MBL119_Yoshimura.pdf
links:
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/2009322
awards:
  - name: 奨励発表賞
    date: 2026-05-15
    event: DPS・MBL・ITS・SeMI合同研究発表会
    recipients: 𠮷村太斗
    url: https://mbl.ipsj.or.jp/excellent/2026/
  - name: 優秀ポスター賞
    date: 2026-05-15
    event: DPS・MBL・ITS・SeMI合同研究発表会
    recipients: 𠮷村太斗, 松田裕貴
    url: https://web.archive.org/web/20260513002429/https://www.ipsjdps.org/node/277
image: ../images/taito-abacaasmini-mbl119.webp
bibtex: |
  @article{bib:taito_abacaasmini_mbl119,
    author={吉村太斗 and 松田裕貴},
    title={{珠算学習支援システムのための映像分析に基づく操作完了検知手法の提案}},
    booktitle={研究報告モバイルコンピューティングと新社会システム（MBL）},
    volume={2026-MBL-119},
    number={42},
    year={2026},
    pages={1--7},
    url={https://ipsj.ixsq.nii.ac.jp/records/2009322}
  }
---

## Abstract

珠算学習者が珠算能力を向上させるためには，学習者の苦手操作や計算ミスの傾向を把握し，それに応じた指導を行うことが重要である．しかし，このような支援は指導者に依存する部分が大きく，学習者一人ひとりの状況に応じた継続的な支援を行うことには限界がある．この課題に対し，学習者の算盤操作をセンシングし，個々の状況に応じた学習支援を提供することで，珠算学習の効率向上が期待できる．そのためには，計算過程における入力値の把握に加え，学習者が算盤への入力を完了したタイミングを適切に検知することが必要となる．筆者らはこれまでに，市販のARマーカを算盤に貼り付け，モバイルデバイスのインカメラおよび反射鏡を用いて手元を撮影・分析することで，算盤の入力値を推定するシステムAbaCaaS-miniを提案している．しかし，既存システムでは，学習者が算盤への入力を完了したタイミングを自動的に判定することができず，正誤判定のために明示的な操作を必要としていた．そこで本研究では，AbaCaaS-miniを対象として，学習者が算盤への入力を完了したタイミングを映像から検知する手法を提案する．提案手法では，算盤上に設定した領域内における手の有無に着目し，手が一定時間連続して検出されなくなった場合に操作完了と判定する．さらに，本手法を応用したゲーミフィケーションを用いた珠算学習教材を設計し，算盤操作のみで解答確定まで行える自然なインタラクションへの応用可能性を検討する．
