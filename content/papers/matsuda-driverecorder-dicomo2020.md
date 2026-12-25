---
title: ドライブレコーダ動画を用いた路上駐停車判定手法の提案
date: 2020-06 # 教員のサイトの年月
type: domestic
authors: 松田明大, 松井智一, 松田裕貴, 諏訪博彦, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2020）シンポジウム論文集
detail: pp.1102-1110
location: オンライン
conferences:
  - DICOMO2020
keywords:
  - Image Processing
  - Image Recognition
  - Urban Environment Sensing
pdf: https://yukimat.jp/data/pdf/paper/DriveRecorder_c_202006_matsuda_DICOMO.pdf
links:
  - label: Conference
    url: http://www.dicomo.org/2020/
awards:
  - name: 最優秀論文賞
    date: 2020-06
    event: DICOMO2020
    recipients: 松田明大, 松井智一, 松田裕貴, 諏訪博彦, 安本慶一
  - name: 優秀プレゼンテーション賞
    event: DICOMO2020
image: ../images/matsuda-driverecorder-dicomo2020.webp # 論文 2 ページ・図1 路上駐停車判定モデルの作成フロー
bibtex: |
  @inproceedings{bib:matsuda_driveRecorder_dicomo2020,
    author={松田 明大 and 松井 智一 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={ドライブレコーダ動画を用いた路上駐停車判定手法の提案},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2020）シンポジウム論文集},
    year={2020},
    pages={1102--1110}
  }
---

## Abstract

近年，禁止区域での路上駐停車が社会問題の一つになっている．特に大都市圏や観光地では，多くの路上駐停車が存在する．また，路上駐停車は渋滞や事故を引き起こす要因ともなりうるため，リアルタイムな検出により迅速な対応が求められる．先行研究では，定点カメラや過去動画との比較により路上駐停車の検出が行われた．しかしながら，定点カメラの設置地点のみでの検出や，過去動画の限定的なエリア，処理速度・精度などが問題としてある．本研究では，これらの問題を解決するために，一般に幅広く普及しているドライブレコーダ動画を用いたリアルタイムな路上駐停車の判定の実現を目指す．そのために，車載デバイスのみを用いた路上駐停車の特徴に基づいた機械学習による判定手法を提案する．物体検出モデルであるYOLOv3を用いて動画を解析し，計1765台分のBounding Boxの座標情報とその時の自車情報をもとに，データセットを作成した．そして，ランダムフォレストとロジスティック回帰を用いてモデルを作成し，ホールドアウト法と層化K-分割検証法により評価を行ったところ，2つのモデルにおいて，それぞれF値が最大93%，90%となった．この結果により，Bounding Boxと自車データを用いた路上駐停車判定手法の有効性が確認された．
