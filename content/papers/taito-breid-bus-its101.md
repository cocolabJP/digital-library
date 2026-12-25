---
title: BLEアドバタイジングパケットを用いた路線バスのODデータ推定 〜実運行する2路線におけるデータ分析と考察〜
date: 2025-05 # 引用文の年月
type: domestic
authors: 吉村太斗, 林虎太朗, 新井イスマイル, 松田裕貴
venue: 研究報告高度交通システムとスマートコミュニティ（ITS）
detail: Vol.2025-ITS-101, No.13, pp.1-8
location: 沖縄県名護市
conferences:
  - ITS101
keywords:
  - People Flow Estimation
  - Bluetooth Low Energy
  - Smart City
  - Public Transportation
projects:
  - blece-breid
organizations:
  - naist
pdf: https://cocolab.jp/publication/files/202505_ITS101_Yoshimura.pdf
links:
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/2002061
awards:
  - name: 奨励発表賞
    date: 2025-05-23
    event: DPS・MBL・ITS・SeMI合同研究発表会
    by: ITS
    recipients: 吉村太斗
    url: https://sites.google.com/sig-its.ipsj.or.jp/its/conference-event/award_list
image: ../images/taito-breid-bus-its101.webp
bibtex: |
  @inproceedings{bib:taito_BReID-Bus_ITS101,
    author={吉村太斗 and 林虎太朗 and 新井 イスマイル and 松田裕貴},
    title={{BLEアドバタイジングパケットを用いた路線バスのODデータ推定 〜実運行する2路線におけるデータ分析と考察〜}},
    booktitle={研究報告高度交通システムとスマートコミュニティ（ITS）},
    volume={2025-ITS-101},
    number={13},
    year={2025},
    pages={1--8},
    url={https://ipsj.ixsq.nii.ac.jp/records/2002061}
  }
---

## Abstract

近年，地域の路線バス運行において，利用者減少や運転手不足の問題が深刻化している．この問題に対応し効率的な運行計画を策定するには，Origin-Destination（OD）データの収集が不可欠である．しかし，従来のODデータ収集手法は人件費や期間の制約があり，ICカード利用履歴に基づく手法には定額利用者や現金利用者の漏れが生じる．また，顔認識カメラなどの導入には監視感を与えるなど社会的受容性の懸念が伴う．こうした課題を解決するために，本研究では利用者が所持するモバイルデバイスが発するBLEのアドバタイジングパケットに着目した．しかし，近年のモバイルデバイスはBLEのMACアドレスが不定期・ランダムに変更されるため，乗車時間全体にわたるデバイス追跡は容易ではない．そこで本研究では，MACアドレスの変化の非同期性やパケットに含まれる情報を活用したMACアドレスのキャリーオーバー処理を施すことで，継続的なデバイス追跡を実現し，路線バスのODデータの推定手法の確立を目指す．手法の有効性を評価するために，実際に運行する異なる2つのバス路線において実証実験を行った．結果として提案手法は平均適合率70%（最大100%，最低53%），平均再現率34%（最大59%，最低15%）でOD推定が可能であることを確認した．
