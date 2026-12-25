---
title: BLEアドバタイズパケットによる都市人流推定の実践 〜佐賀市における国スポ開催期間のデータ分析と考察〜
date: 2025-05 # 引用文の年月
type: domestic
authors: 林虎太朗, 吉村太斗, 小林博之, 今村亮, 伊藤みな, 牛島清豪, 諏訪博彦, 松田裕貴
venue: 研究報告マルチメディア通信と分散処理（DPS）
detail: Vol.2025-DPS-203, No.22, pp.1-8
location: 沖縄県名護市
conferences:
  - DPS203
keywords:
  - People Flow Estimation
  - Bluetooth Low Energy
  - Smart City
projects:
  - blece-breid
organizations:
  - saga-city
  - local-media-labs
  - naist
collaborative: true
pdf: https://cocolab.jp/publication/files/202505_DPS203_Hayashi.pdf
links:
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/2001944
image: ../images/kotaro-breid-walk-dps203.webp
bibtex: |
  @inproceedings{bib:kotaro_BReID-Walk_DPS203,
    author={林虎太朗 and 吉村太斗 and 小林博之 and 今村亮 and 伊藤みな and 牛島清豪 and 諏訪博彦 and 松田裕貴},
    title={{BLEアドバタイズパケットによる都市人流推定の実践 〜佐賀市における国スポ開催期間のデータ分析と考察〜}},
    booktitle={研究報告マルチメディア通信と分散処理（DPS）},
    volume={2025-DPS-203},
    number={22},
    year={2025},
    pages={1--8},
    url={https://ipsj.ixsq.nii.ac.jp/records/2001944}
  }
---

## Abstract

近年，都市の効率的な運営や商業戦略の立案において，人流データの活用が重要視されている．しかし，従来のAIカメラや3D通過センサを用いた手法は設置・運用コストが高く，Wi-FiやBluetoothを活用した手法は，近年導入されたMACアドレスの動的ランダマイズに対応できないという課題がある．本研究では，複数のBLEスキャナを用いて取得したBLEアドバタイズパケットのMACアドレスをアドレスの出現時刻・消失時刻・Advertising Dataを基に紐付けることで人流を推定する手法に焦点を当てている．本手法の有効性を検証するため，佐賀県佐賀市に30台のスキャナを60日間設置してデータ収集を実施した．本稿では，その実践経験やデータ分析の結果からBLEを用いた人流推定の可能性や解決すべき課題について考察を行う．
