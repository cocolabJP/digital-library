---
title: 釣果情報共有を目的とした釣竿の振動データに基づく魚種判別手法
date: 2020-11-11 # researchmap の年月日
type: domestic
authors: 福田修之, 松井 智一, Choi Hyuckjin, 松田裕貴, 安本慶一
venue: 第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）
detail: pp.19-26
location: 静岡県伊東市
conferences:
  - DPSWS2020
keywords:
  - Fishing
  - Activity Recognition
  - IMU
projects:
  - ficy
pdf: https://yukimat.jp/data/pdf/paper/SmartFishing_c_202011_fukuda_DPSWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20201110121739/https://www.dpsws.org/2020/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00207504/
awards:
  - name: 最優秀プレゼンテーション賞
    event: DPSWS2020
image: ../images/fukuda-ficy-dpsws2020.webp # 論文 2 ページ・図2 釣果共有システムの概要図
bibtex: |
  @inproceedings{bib:fukuda_ficy_dpsws2020,
    author={福田 修之 and 松井 智一 and Choi Hyuckjin and 松田 裕貴 and 安本 慶一},
    title={釣果情報共有を目的とした釣竿の振動データに基づく魚種判別手法},
    booktitle={第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）},
    year={2020},
    pages={19--26}
  }
---

## Abstract

日本は，周囲を海に囲まれた島国であることから，魚釣りを趣味とする人は多く，近年では，センサの小型化や機械学習技術の発展から，釣りのセンシングに関する様々な研究が行われている．釣りを行うにあたり，スポットでの過去の釣果や魚種に基づく時間帯や仕掛けや餌の選定など事前に情報収集を行い，綿密な計画を練るが，多くの防波堤釣りにおいて，良好な釣果が上がらないことが多々発生する．それらの一因として，雑誌などの釣り媒体の情報が最新でないことやSNSなどの釣果情報が時間帯，地点，魚種などの情報が離散的に保存され，共有されていない事が挙げられる．本研究では，釣果情報共有を目的とし，釣竿に取り付けたセンサにより釣果，時間帯，場所の情報を，手間をかけずに，自動的に収集するシステムを提案する．提案システムを実現するため，本論文では，魚の釣り上げ時の振動データに基づく魚種判別手法を提案する．実験では，2019年夏季に防波堤3カ所（大阪府，福井県，三重県）で釣り上げた，28匹の魚の振動データに対して，周波数解析およびバンドパスフィルタとピーク検出による魚種判定を行った．その結果，ピーク点ごとの間隔に着目した特徴量を主成分分析で可視化することで，9つの魚種のうち，尾数の多かった5つの種類について魚種のグループ分けを行うことができた．
