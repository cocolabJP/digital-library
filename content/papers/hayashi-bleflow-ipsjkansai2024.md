---
title: 複数台のBLEスキャナを用いた都市人流推定に向けた基礎検討
date: 2024-09 # 引用文の年月
type: domestic
authors: 林虎太朗, 吉村太斗, 諏訪博彦, 松田裕貴
venue: 2024年度 情報処理学会関西支部 支部大会
detail: G-38, pp.1-8
location: オンライン
conferences:
  - 2024年度情報処理学会関西支部支部大会
keywords:
  - Bluetooth Low Energy
  - Randomized MAC Address
  - Device Re-identification
  - People Flow Estimation
  - Urban Environment Sensing
projects:
  - blece-breid
organizations:
  - naist
pdf: https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Hayashi.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240914162120/https://kansai.ipsj.or.jp/guide/2024shibutaikai-kaisai.html
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00238735/
image: ../images/hayashi-bleflow-ipsjkansai2024.webp # 図13 提案手法の概要
bibtex: |
  @inproceedings{bib:hayashi_BLEFlow_IPSJKansai2024,
    author={林虎太朗 and 吉村太斗 and 諏訪博彦 and 松田裕貴},
    title={{複数台のBLEスキャナを用いた都市人流推定に向けた基礎検討}},
    booktitle={2024年度 情報処理学会関西支部 支部大会},
    pages={1--8},
    year={2024},
    note={G-38},
    url={https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Hayashi.pdf}
  }
---

## Abstract

路上に設置した複数のBLEスキャナが同じ端末をどの順で観測したかを手掛かりに，移動方向を推定する．移動中にアドレスが変わる場合に備え，信号強度の推移，観測が途切れる時刻と始まる時刻，広告データを用いた対応付けを検討した．少人数の予備実験で観測をつなげられることを確かめ，移動方向を集計して都市の人流を推定する方法を提案した．
