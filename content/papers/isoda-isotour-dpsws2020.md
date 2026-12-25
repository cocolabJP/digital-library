---
title: 訪問時間の適時性を考慮したオンサイト観光スポット推薦手法ISO-Tourの改良と評価
date: 2020-11-11 # researchmap の年月日
type: domestic
authors: 磯田祥吾, 日高真人, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）
detail: pp.146-153
location: 静岡県伊東市
conferences:
  - DPSWS2020
keywords:
  - Tourism
  - Tourism Support
  - Recommender System
  - Location Based Services
pdf: https://yukimat.jp/data/pdf/paper/ISOTour_c_202011_isoda_DPSWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20201110121739/https://www.dpsws.org/2020/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00207520/
awards:
  - name: 優秀プレゼンテーション賞
    event: DPSWS2020
image: ../images/isoda-isotour-dpsws2020.webp # 論文 5 ページ・図3 各時間帯の各スポットにおけるスコア
bibtex: |
  @inproceedings{bib:isoda_ISOTour_dpsws2020,
    author={磯田 祥吾 and 日高 真人 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={訪問時間の適時性を考慮したオンサイト観光スポット推薦手法ISO-Tourの改良と評価},
    booktitle={第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）},
    year={2020},
    pages={146--153}
  }
---

## Abstract

オンサイトで使用可能な既存の観光経路および観光スポット推薦手法の多くは，次訪問スポットのみの満足度に基づいて推薦している．しかし次以降に訪れるスポットを考慮に入れていないため，その後の観光スポットで得られる満足度が低下する可能性がある．そこで著者らは，次スポット以降で得られる期待満足度を考慮したオンサイト観光スポット推薦システム（以後，ISO-Tourと呼ぶ）を提案した．しかしながら，ISO-Tourでは，ほぼ同じ時間帯の同一観光スポットが選択される場合があり，多様な選択肢を検討できていないことが分かった．そこで本稿では，観光満足度をより向上させるために，ISO-Tourの改良を行った．また，先行研究では，全てのユーザを一つの嗜好タイプと仮定し評価を行っていた．しかしながら，ユーザの嗜好は様々であり，複数のユーザ嗜好タイプによる評価が不可欠である．そこで，本稿では，複数の異なる嗜好タイプのユーザに対するISO-Tourの適応性の検証を行った．改良ISO-Tourの有効性および異なる嗜好タイプへの適応性を検証するため，京都市嵐山エリアにある20箇所の観光スポットを対象に，3つのユーザタイプ (通常ユーザ，混雑を気にするユーザ，混雑を気にしないユーザ)を想定し評価実験を行った．その結果，改良ISO-Tourは，多様な選択肢を含み各ユーザの嗜好タイプに適した解を実用時間で算出可能であることを明らかにした．
