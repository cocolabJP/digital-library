---
title: エッジデバイスによるリアルタイム路上駐停車判定システム
date: 2020-11-11 # researchmap の年月日
type: domestic
authors: 松田明大, 松井智一, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）
detail: pp.180-185
location: 静岡県伊東市
conferences:
  - DPSWS2020
keywords:
  - Image Recognition
  - Edge AI
  - Urban Environment Sensing
pdf: https://yukimat.jp/data/pdf/paper/DriveRecorder_c_202011_matsuda_DPSWS_demo.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20201110121739/https://www.dpsws.org/2020/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00207525/
image: ../images/matsuda-driverecorder-dpsws2020-demo.webp # 論文 2 ページ・図1 提案システムの全体構成
bibtex: |
  @inproceedings{bib:matsuda_driveRecorder_dpsws2020_demo,
    author={松田 明大 and 松井 智一 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={エッジデバイスによるリアルタイム路上駐停車判定システム},
    booktitle={第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）},
    year={2020},
    pages={180--185}
  }
---

## Abstract

近年，禁止区域での路上駐停車が社会問題の一つになっている．特に大都市圏や観光地では，多くの路上駐停車が存在する．また，路上駐停車は渋滞や事故を引き起こす要因にもなり得るため，リアルタイムな検出による迅速な対応が求められる．先行研究では，主に定点カメラが用いられていたが，検出エリアが限定されていることが大きな問題としてある．そこで本研究では，幅広く普及しているドライブレコーダ動画を用いて学習モデルを作成し，リアルタイムに路上駐停車の認識を行うシステムを提案する．エッジデバイスとして車両に搭載可能なデバイスであるJetson TX2を用いて，車両の認識・処理を行い，路上駐停車の判定を行う．認識・処理速度を確認したところ，YOLOv3-tinyモデルにおいて平均約7\[fps\]であった．この結果からエッジデバイスにおいて，リアルタイムな路上駐停車判定が可能であると確認された．
