---
title: 算盤学習支援システムのための深度カメラを用いた珠操作の認識
date: 2023-07-05 # researchmap の年月日
type: domestic
authors: 小嵜泰造, 松田裕貴
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2023）シンポジウム論文集
detail: pp.57-62
location: 富山県富山市
conferences:
  - DICOMO2023
keywords:
  - Abacus
  - Image Processing
  - Image Recognition
  - AR Marker
  - Learning Support Systems
  - Education
projects:
  - abacaas-calcquest
pdf: https://yukimat.jp/data/pdf/paper/AbaCaaS_c_202307_taizo_DICOMO.pdf
links:
  - label: Conference
    url: https://dicomo.org/2023/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00227930/
image: ../images/taizo-abacaas-dicomo2023.webp # 論文 3 ページ・図2 システム構成
bibtex: |
  @inproceedings{bib:taizo_abacaas_dicomo2023,
    author={小嵜 泰造 and 松田 裕貴},
    title={算盤学習支援システムのための深度カメラを用いた珠操作の認識},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2023）シンポジウム論文集},
    year={2023},
    pages={57--62}
  }
---

## Abstract

算盤を用いた数値計算（珠算）は，算盤上の数値の表し方などを理解した上で，正確かつ高速に「珠」を移動させることが求められることから，その能力習得には長期的な繰り返し学習・練習が必要とされる．最も一般的な珠算能力の習得方法である算盤教室における学習では，指導者が学習者に対して実演することで理解を促したり，学習者の珠操作の観察に基づく苦手な操作を発見したりと，誤操作を減らす指導が中心となっており，スムーズに珠操作を行うという観点については重点が置かれていない．そこで本研究では，特に珠操作における「巧緻性」を高めることに着目した算盤学習支援システムを実現することを目指している．本稿では，指導を行うにあたって必要となる算盤学習者の「珠操作」のイベントを取得するために，深度カメラを用いた指の動作の認識手法を提案する．予備実験として，算盤の基本的な操作である「加算」の操作に関するデータセットを作成し，珠操作の認識モデルを構築した．構築したデータセットを用いて提案手法の性能を評価した結果，Leave-one-session-out交差検証では84.4%，Leave-one-person-out交差検証では58.6%の認識精度で算盤の珠操作を認識できることを確認した．
