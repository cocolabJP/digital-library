---
title: サイクリストPoIを自動検出／評価をするための走行ログデータ解析手法の提案
date: 2024-09 # 引用文の年月
type: domestic
authors: 長山和樹, 諏訪博彦, 松田裕貴, 安本慶一
venue: 2024年度 情報処理学会関西支部 支部大会
detail: G-37, pp.1-7
location: オンライン
conferences:
  - 2024年度情報処理学会関西支部支部大会
keywords:
  - Cycle Sensing
  - Points of Interest
  - Tourism
  - Clustering
  - Crowdsourcing
organizations:
  - naist
pdf: https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Nagayama.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240914162120/https://kansai.ipsj.or.jp/guide/2024shibutaikai-kaisai.html
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00238734/
awards:
  - name: 支部大会奨励賞
    date: 2024-09-29
    event: 2024年度情報処理学会関西支部支部大会
    recipients: 長山和樹
image: ../images/nagayama-cyclistpoi-ipsjkansai2024.webp # 図1 提案手法の流れ
bibtex: |
  @inproceedings{bib:nagayama_CyclistPoI_IPSJKansai2024,
    author={長山和樹 and 諏訪博彦 and 松田裕貴 and 安本慶一},
    title={{サイクリストPoIを自動検出／評価をするための走行ログデータ解析手法の提案}},
    booktitle={2024年度 情報処理学会関西支部 支部大会},
    pages={1--7},
    year={2024},
    note={G-37},
    url={https://cocolab.jp/publication/files/202409_IPSJ-Kansai_Nagayama.pdf}
  }
---

## Abstract

サイクリストが休憩や観光のために立ち寄る場所を走行ログから抽出する．前輪の回転速度から停車を検出し，地理的に近い場所を階層的クラスタリングでまとめることで，896件の候補を125地点に絞り込んだ．各地点が立ち寄り先として適しているかをクラウドソーシングで評価し，著者による評価との間に正の相関を確認した．
