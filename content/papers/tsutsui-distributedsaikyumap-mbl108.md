---
title: 災害時におけるインフラレス避難支援マップ構築手法の検討
date: 2023-09 # 教員のサイトの年月
type: domestic
authors: 筒井巽水, 松田裕貴, 秦恭史, 諏訪博彦, 安本慶一
venue: 研究報告モバイルコンピューティングと新社会システム（MBL）
detail: Vol.2023-MBL-108, No.35, pp.1-7
location: 長崎県長崎市
conferences:
  - MBL108
keywords:
  - Disaster
  - Disaster Response
  - Opportunistic Networks
projects:
  - disaster-evacuation
pdf: https://yukimat.jp/data/pdf/paper/DistributedSaikyuMap_c_202309_tsutsui_mbl108.pdf
links:
  - label: Conference
    url: https://mbl.ipsj.or.jp/program/2023/108/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00227855/
image: ../images/tsutsui-distributedsaikyumap-mbl108.webp # 論文 3 ページ・図1 災救マップ画面
bibtex: |
  @inproceedings{bib:tsutsui_distributedSaikyuMap_mbl108,
    author={筒井 巽水 and 松田 裕貴 and 秦 恭史 and 諏訪 博彦 and 安本 慶一},
    title={災害時におけるインフラレス避難支援マップ構築手法の検討},
    booktitle={研究報告モバイルコンピューティングと新社会システム（MBL）},
    volume={2023-MBL-108},
    number={35},
    year={2023},
    pages={1--7}
  }
---

## Abstract

近年，地方自治体では自然災害への備えとして，Web ベースの避難所共有サービスである災救マップなどの利用が広がっているが，通信インフラが断絶すると利用できないという問題がある．本研究では，自然災害により通信インフラが断絶された場合でも災救マップの利用を可能とするための，インフラレス避難支援マップの構築を検討する．提案手法では，既存の災救マップのエッジ化を行うことで，避難所内でローカル環境を構築し，通信インフラが断絶しても災救マップの提供を可能とする．さらに，避難所間での情報共有を効率的に行うために，遅延耐性ネットワーク（DTN）の手法を採用する．検証実験では，Raspberry Pi 4 を用いた簡易エッジサーバを構築し，提案手法の実現可能性を確認した．この実験により，通信インフラが断絶した状況でも，避難所間での情報共有が可能であることが示された．今後の展望として，各避難所にエッジ版の災救マップを導入したエッジサーバを設置し，実証実験を進める．さらに，参加型センシングによる街全体の災害情報収集を行うためのシステム検討も行う予定である．
