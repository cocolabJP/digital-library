---
title: BLEのランダムMACアドレスを用いたODデータ推定に向けた初期検討
date: 2024-09 # 引用文の年月
type: domestic
authors: 吉村太斗, 林虎太朗, 新井イスマイル, 松田裕貴
venue: 2024年度 情報処理学会関西支部 支部大会
detail: G-11, pp.1-8
location: オンライン
conferences:
  - 2024年度情報処理学会関西支部支部大会
keywords:
  - Bluetooth Low Energy
  - Randomized MAC Address
  - Origin-Destination Estimation
  - Public Transportation
  - Device Re-identification
projects:
  - blece-breid
organizations:
  - naist
pdf: https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Yoshimura.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240914162120/https://kansai.ipsj.or.jp/guide/2024shibutaikai-kaisai.html
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00238709/
awards:
  - name: 支部大会奨励賞
    date: 2024-09-29
    event: 2024年度情報処理学会関西支部支部大会
    recipients: 吉村太斗
image: ../images/yoshimura-busod-ipsjkansai2024.webp # 図11 提案手法の概要（一部）
bibtex: |
  @inproceedings{bib:yoshimura_BusOD_IPSJKansai2024,
    author={吉村太斗 and 林虎太朗 and 新井イスマイル and 松田裕貴},
    title={{BLEのランダムMACアドレスを用いたODデータ推定に向けた初期検討}},
    booktitle={2024年度 情報処理学会関西支部 支部大会},
    pages={1--8},
    year={2024},
    note={G-11},
    url={https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Yoshimura.pdf}
  }
---

## Abstract

路線バスの乗車停留所と降車停留所を推定するため，乗客の端末が送るBLE信号の観測時刻をバスの運行情報と照合する．乗車中にMACアドレスが変わっても，変化の前後で観測をつなげられるかを路線バスに見立てた環境で調べた．少数の端末のアドレスが別々の時刻に変化する条件では，時刻から対応付けができた．実路線での検証が次の課題となる．
