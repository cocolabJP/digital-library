---
title: 釣り上達支援システムの実現に向けたキャスト種類の分類および評価
date: 2024-03-02 # researchmap の年月日
type: domestic
authors: 近藤亮介, 真弓大輝, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）
detail: pp.1-8
location: 北海道虻田郡
conferences:
  - SIG-SAI49
  - WSSIT2024
keywords:
  - Fishing
  - Activity Recognition
projects:
  - ficy
pdf: https://yukimat.jp/data/pdf/paper/SmartFishing_c_202403_kondo_sigsai.pdf
links:
  - label: Conference
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2024-03
image: ../images/kondo-smartfishing-wssit2024.webp # 論文 3 ページ・図1 提案システムの構成
bibtex: |
  @inproceedings{bib:kondo_smartFishing_wssit2024,
    author={近藤 亮介 and 真弓 大輝 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={釣り上達支援システムの実現に向けたキャスト種類の分類および評価},
    booktitle={第49回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）},
    year={2024},
    pages={1--8}
  }
---

## Abstract

釣りは人気のレジャースポーツであり，その技術は釣果に大きく影響を与える．しかし，釣りの技術はユーザの経験に左右され，評価が難しいという課題がある．そこで，釣りの技術を定量的に評価することで，技術のマニュアル化やユーザに合わせたアドバイスが可能になると考えられる．本研究では，釣竿を振って仕掛けを飛ばすキャスト動作に着目し，リールと呼ばれる釣具に装着したセンサから得られるデータを利用して，キャストの分類モデルの構築および評価を行った．被験者6名からキャスト動作のデータを収集してデータセットを作成し，LightGBMを用いて分類モデルを構築した．分類モデルの評価のため， Leave-One-Session-Out 交差検証および Leave-One-Person-Out 交差検証を利用した．検証の結果，Leave-One-Session-Out交差検証において正解率98.1%，F値98.1% の精度を，Leave-One-Person-Out交差検証においては正解率86.9%，F値87.3%の精度を確認した．また，ユーザが予め自身のキャスト動作のデータを登録した上で，分類モデルを学習および運用することを想定し， Leave-One-Person-Out交差検証において検証用となるユーザのデータの一部を学習用データに追加して，分類モデルを一から学習して検証を行った．その結果，最大で正解率96.1%，F値96.1%の精度を確認した．
