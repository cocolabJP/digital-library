---
title: オンラインアンケートの回答信頼性検証に向けた回答時画面操作ログ取得システム
date: 2020-01 # 教員のサイトの年月
type: domestic
authors: 後上正樹, 松田裕貴, 荒川豊, 安本慶一
venue: 研究報告ヒューマンコンピュータインタラクション（HCI）
detail: Vol.2020-HCI-186, No.35, pp.1-6
location: 沖縄県石垣市
conferences:
  - HCI186
keywords:
  - Online Survey
  - Satisficing
  - Response Quality
  - Smartphone Application
projects:
  - annotrust-surveysense
pdf: https://yukimat.jp/data/pdf/paper/Satisfice_c_202001_gogami_hci186.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20191216234207/http://www.sighci.jp/events/sig/186
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00202497/
image: ../images/gogami-surveysense-hci186.webp # 論文 4 ページ・図2 システムおよび取得するデータ
bibtex: |
  @inproceedings{bib:gogami_surveysense_hci186,
    author={後上 正樹 and 松田 裕貴 and 荒川 豊 and 安本 慶一},
    title={オンラインアンケートの回答信頼性検証に向けた回答時画面操作ログ取得システム},
    booktitle={研究報告ヒューマンコンピュータインタラクション（HCI）},
    volume={2020-HCI-186},
    number={35},
    year={2020},
    pages={1--6}
  }
---

## Abstract

アンケートのデジタル化によって，一度に大量の回答を得られるようになり，データの代表性を比較的容易に保証することができるようになった．しかし，回答の対価として報酬を付与する一般的な依頼構造において，回答者が可能な限り速くアンケートを終了して対価を得ようとする行動が問題として挙げられる．この姿勢は努力の最小限化（Satisficing）と呼ばれ，結果の信頼性を損ねる可能性がある．そこで本研究では，Satisficingを検出するための指標を検討し，それを取得するシステムを開発した．回答時の迷い等がタッチジェスチャーに表出するという仮説を立て，スクロール量や質問単位の回答時間，選択肢の変更等を時系列データとして記録する．本システムは，導入のために回答者側に追加のソフトをインストールする必要がないように設計した．本システムを用いて評価実験を行い，得られたデータの有用性を確認した結果について報告する．

Digitalization of surveys enable us to collect many answers at one time and to ensure representativeness easily. However, the responders sometimes aim to finish the survey as fast as possible because the motivation of participation is to get a reward. This attitude is called ''satisficing.'' It means that the collected answer includes meaningless information. Therefore, we propose a system to detect satisficing in online survey by monitoring the responder's operations. The advantage of our system does not require any additional software installation to responders.
