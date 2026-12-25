---
title: エッジデバイスによるリアルタイム路上駐停車判定・可視化システム
date: 2020-12-10 # researchmap の年月日
type: domestic
authors: 松田明大, 松井智一, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第18回ITSシンポジウム2020
detail: pp.1-6
location: オンライン
conferences:
  - 第18回ITSシンポジウム2020
keywords:
  - Image Recognition
  - Edge AI
  - Urban Environment Sensing
pdf: https://yukimat.jp/data/pdf/paper/DriveRecorder_c_202012_matsuda_ITSSympo.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20210226231337/https://www.its-jp.org/event/its_symposium/18th2020/
awards:
  - name: ベストポスター賞
    date: 2020-12
    event: 第18回ITSシンポジウム2020
    recipients: 松田明大, 松井智一, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/matsuda-driverecorder-itssympo2020.webp # 論文 2 ページ・図1 提案システムの全体構成
bibtex: |
  @inproceedings{bib:matsuda_driveRecorder_itsSympo2020,
    author={松田 明大 and 松井 智一 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={エッジデバイスによるリアルタイム路上駐停車判定・可視化システム},
    booktitle={第18回ITSシンポジウム2020},
    year={2020},
    pages={1--6}
  }
---

## Abstract

近年，禁止区域での路上駐停車が社会問題の一つになっている．特に大都市圏や観光地では，多くの路上駐停車が存在する．また，路上駐停車は渋滞や事故を引き起こす要因にもなり得るため，リアルタイムな検出による迅速な対応が求められる．関連研究では，主に定点カメラが用いられていたが，検出エリアが限定されていることが大きな問題としてある．そこで本研究では，幅広く普及しているドライブレコーダ動画を用いた，リアルタイムに路上駐停車の認識及び可視化を行うシステムを提案する．路上駐停車を検出する学習モデルを作成し，エッジデバイスを用いて認識を行う．認識した車両の位置情報を取得しマップに表示することで，路上駐停車位置の可視化を行う．

In recent years, street parking in prohibited areas has become a social problem. Especially in metropolitan areas and tourist areas, there are many street parked cars. In addition, because street parking can cause traffic congestion and accidents, real-time detection is required. In related studies, fixed-point cameras have been mainly used, whereas a major problem is the limited detection area. In this paper, we propose a system that detects and visualizes street parking in real-time using dashboard camera videos, which are widely used. We create a learned model for detecting street parking and recognize cars using an edge device. Displaying the location information of cars on a map, we can visualize the position of street parked cars.
