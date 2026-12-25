---
title: スマートフォンのブラウザ記憶領域を用いた災害情報流通システムの実装
date: 2024-10 # 引用文の年月
type: domestic
authors: 筒井巽水, 松田裕貴, 秦恭史, 諏訪博彦, 峯英一郎, 稲場圭信, 安本慶一
venue: 第32回マルチメディア通信と分散処理ワークショップ（DPSWS '24）
detail: pp.160-167
location: 広島県廿日市市
conferences:
  - DPSWS2024
keywords:
  - Disaster
  - Disaster Response
  - Opportunistic Networks
  - Web Application
  - Mobile Computing
projects:
  - disaster-evacuation
organizations:
  - naist
  - chiiki-joho-kyoso-center
  - osaka-university
pdf: https://cocolab.jp/publication/files/202410_DPSWS_Tsutsui.pdf
links:
  - label: Conference
    url: https://www.dpsws.org/2024/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00239969/
  - label: Award
    url: https://www.dpsws.org/2024/?Award
awards:
  - name: 優秀デモンストレーション賞
    date: 2024-11-01
    event: DPSWS2024
    recipients: 筒井巽水, 松田裕貴, 秦恭史, 諏訪博彦, 峯英一郎, 稲場圭信, 安本慶一
image: ../images/tsutsui-disasterdtn-dpsws2024.webp # 図3 提案手法の概要
bibtex: |
  @inproceedings{bib:tsutsui_DisasterDTN_DPSWS2024,
    author={筒井巽水 and 松田裕貴 and 秦恭史 and 諏訪博彦 and 峯英一郎 and 稲場圭信 and 安本慶一},
    title={{スマートフォンのブラウザ記憶領域を用いた災害情報流通システムの実装}},
    booktitle={第32回マルチメディア通信と分散処理ワークショップ（DPSWS '24）},
    pages={160--167},
    year={2024},
    url={https://cocolab.jp/publication/files/202410_DPSWS_Tsutsui.pdf}
  }
---

## Abstract

災害発生時，避難所への効率的な支援物資供給やボランティア派遣は，被災者支援において極めて重要となる．しかし，既存の支援体制では電話，FAX，インターネットといった通信インフラに依存しており，災害時のインフラ途絶により機能不全に陥る可能性が高い．そのため，本研究では避難所などの人が集まる場所にエッジサーバを設置し，インターネットに接続されていないエッジサーバ間におけるデータ交換を実現するための，Web ブラウザの一時ストレージを活用した DTN（Delay Tolerant Networking）の構築法を提案する．本提案手法は，インターネット接続が断絶された状況下でも，自治体職員，社会福祉協議会職員，防災士，災害ボランティア，一般市民といった人の移動をデータフェリーとして活用することで，低コストかつ距離に依存しない情報伝達を実現する．また，エッジサーバ上に既存の災害支援システムである「未来共生災害救援マップ」を導入することで，避難所内外における円滑な情報共有を可能にする．本稿では，通信断絶時でも利用可能な情報流通システムを提案するとともに，実際の災害現場で利用するための具体的なシステムの実装方法について述べる．
