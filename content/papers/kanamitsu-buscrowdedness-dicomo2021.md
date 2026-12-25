---
title: BLEを用いた路線バスの混雑度推定
date: 2021-07 # 教員のサイトの年月
type: domestic
authors: 金光勇慈, 田谷瑛悟, 立花巧樹, 中村優吾, 松田裕貴, 諏訪博彦, 安本慶一
venue: マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集
detail: pp.62-69
location: オンライン
conferences:
  - DICOMO2021
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Bus_c_202107_kanamitsu_dicomo.pdf
links:
  - label: Conference
    url: https://dicomo.org/2021/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00212802/
awards:
  - name: 優秀発表賞
    date: 2021-07
    event: DICOMO2021
    recipients: 金光勇慈, 田谷瑛悟, 立花巧樹, 中村優吾, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/kanamitsu-buscrowdedness-dicomo2021.webp # 論文 4 ページ・図2 センシングデバイス
bibtex: |
  @inproceedings{bib:kanamitsu_busCrowdedness_dicomo2021,
    author={金光 勇慈 and 田谷 瑛悟 and 立花 巧樹 and 中村 優吾 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLEを用いた路線バスの混雑度推定},
    booktitle={マルチメディア, 分散, 協調とモバイル（DICOMO 2021）シンポジウム論文集},
    year={2021},
    pages={62--69},
    url={http://id.nii.ac.jp/1001/00212802/}
  }
---

## Abstract

主要な公共交通機関の一つである路線バスにおいて，バス内の混雑情報は現在のコロナ禍の状況を鑑みても非常に有益なものとなりうる．実際に運行している路線バス全ての混雑情報を人手で把握することは非現実的であるため，自動的に混雑情報を把握できるシステムが必要となる．実運用を考えると，乗客のプライバシを侵害する恐れがなく，設置場所と乗客の安全が確保できるシステム設計が求められる．そこで本研究では，センシングデータとしてBLEを用いることで乗客のプライバシ保護と設置コストの低減を実現した混雑度推定システムを提案する．提案システムは，（１）バス内の乗客の携帯端末から発せられるBLE信号を取得するセンシング機構と，（２）センシング機構で得られたデータからバス内の混雑度を推定する推定機構からなる．提案システムの有効性を評価するために奈良交通株式会社の協力のもと，実際に運行する路線バスにおいてデータ収集実験を行い，機械学習モデルを構築して路線バス内の乗車人数を推定した結果，平均絶対誤差2.46人（誤差率35.4%）の精度で推定できることを示した．
