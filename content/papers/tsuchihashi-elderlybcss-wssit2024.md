---
title: BLEアドレスの組み合わせと受信強度による位置推定手法の提案
date: 2024-03-02 # researchmap の年月日
type: domestic
authors: 土橋有理, 秦恭史, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）
detail: pp.1-7
location: 北海道虻田郡
conferences:
  - SIG-SAI49
  - WSSIT2024
keywords:
  - Bluetooth Low Energy
  - Location Based Services
  - Elderly people
projects:
  - elderly-support
pdf: https://yukimat.jp/data/pdf/paper/ElderlyBCSS_c_202403_tsuchihashi_sigsai.pdf
links:
  - label: Conference
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2024-03
image: ../images/tsuchihashi-elderlybcss-wssit2024.webp # 論文 3 ページ・図1 提案手法の概要図
bibtex: |
  @inproceedings{bib:tsuchihashi_elderlyBCSS_wssit2024,
    author={土橋 有理 and 秦 恭史 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLEアドレスの組み合わせと受信強度による位置推定手法の提案},
    booktitle={第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）},
    year={2024},
    pages={1--7}
  }
---

## Abstract

ウォーキングは健康維持に有効である上に認知症などにつながるフレイルの発症を予防できる手段として注目されている．高齢者の安全なウォーキングのために様々な見守りサービスが提供されている．その多くはスマートフォンの所持を前提としているが，高齢者の中には，スマートフォンの利用に消極的な人が一定数存在する．また，ウォーキングの際の持ち物は少ない方が望ましい．我々は，高齢者が小型のデバイスのみを持ち歩くだけで，位置やすれ違った相手を判別し，それをデジタルサイネージにより可視化するシステムを提案している．このシステムの実現には，省電力で小型のデバイスのみで，高齢者の位置を推定する必要がある．そこで我々は，省電力であるBLE（Bluetooth Low Energy）に着目し，周辺施設などから発せられているBLE信号のみをスキャンすることで，そのBLE信号のアドレスと受信強度（RSSI）の組み合わせパターンから，高齢者の位置を推定する屋外位置推定手法を提案する．事前実験の結果，施設や住宅の数によって推定精度に違いはあるものの，大まかな位置推定は可能であるということを明らかにしている．
