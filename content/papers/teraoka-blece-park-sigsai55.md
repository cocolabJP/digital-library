---
title: 公園利用実態把握に向けた音・BLEマルチモーダル学習の検討
date: 2026-03 # 引用文の年月
type: domestic
authors: 寺岡莉玖, 細川蓮, 松田裕貴, 安本慶一, 諏訪博彦
venue: 第55回社会におけるAI研究会（SIG-SAI）
detail: pp.1-10
location: 北海道富良野市
conferences:
  - SIG-SAI55
keywords:
  - Multimodal Sensing
organizations:
  - naist
collaborative: true
pdf: https://cocolab.jp/publication/files/202603_WSSIT_Teraoka.pdf
links:
  - label: 掲載ページ
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2026-03
image: ../images/teraoka-blece-park-sigsai55.webp
bibtex: |
  @inproceedings{bib:teraoka_BLECE-Park_sigsai55,
    author={寺岡莉玖 and 細川蓮 and 松田裕貴 and 安本慶一 and 諏訪博彦},
    title={{公園利用実態把握に向けた音・BLEマルチモーダル学習の検討}},
    booktitle={第55回社会におけるAI研究会（SIG-SAI）},
    year={2026},
    pages={1--10},
    url={https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2026-03}
  }
---

## Abstract

カメラを用いた人流推定は有効である一方，遮蔽や死角，プライバシーや設置制約により適用が難しい場合がある．本研究では，カメラが利用できない環境下での公園利用状況の把握を目的として，音センサとBLEセンサのみを用いた推定手法を検討する．特に，音とBLEの特徴量設計と自己教師あり事前学習の有無が性能に与える影響を整理するため，音のみ，BLEのみ，音+BLEの条件で比較を行った．結果，人の有無推定では音+BLE条件が最良となり，PR曲線により閾値に依存したPrecision--Recallのトレードオフが確認された．一方，音+BLE条件における自己教師あり事前学習の有無による性能差は多くのタスクで小さかった．誤推定分析では，総人数と滞留人数で高人数帯の過小推定が生じやすいこと，通過人数で予測が0付近に張り付く傾向が確認され，今後の課題として残った．
