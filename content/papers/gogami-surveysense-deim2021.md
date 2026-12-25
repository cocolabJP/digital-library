---
title: オンラインアンケートにおける不適切回答自動検出に向けた回答操作ログ分析
date: 2021-03 # 教員のサイトの年月
type: domestic
authors: 後上正樹, 松田裕貴, 荒川豊, 安本慶一
venue: 第13回データ工学と情報マネジメントに関するフォーラム（DEIM '21）, D14-2
detail: pp.1-7
location: オンライン
conferences:
  - DEIM2021
keywords:
  - Online Survey
  - Satisficing
  - Response Quality
  - Smartphone Application
projects:
  - annotrust-surveysense
pdf: https://yukimat.jp/data/pdf/paper/Satisfice_c_202103_gogami_DEIM2021.pdf
links:
  - label: Conference
    url: https://db-event.jpn.org/deim2021/
  - label: 最終論文集
    url: https://proceedings-of-deim.github.io/DEIM2021/
awards:
  - name: 学生プレゼンテーション賞
    event: DEIM2021
image: ../images/gogami-surveysense-deim2021.webp # 論文 4 ページ・図1 回答操作記録アンケートシステムの概観
bibtex: |
  @inproceedings{bib:gogami_surveysense_deim2021,
    author={後上 正樹 and 松田 裕貴 and 荒川 豊 and 安本 慶一},
    title={オンラインアンケートにおける不適切回答自動検出に向けた回答操作ログ分析},
    booktitle={第13回データ工学と情報マネジメントに関するフォーラム（DEIM '21）},
    year={2021},
    pages={1--7}
  }
---

## Abstract

オンラインアンケートにおいて，なるべく楽に早くアンケートタスクを完了しようとする「Satisficing（努力の最小限化）」という態度が調査結果の信頼性を低下させる問題がある．回答時間が明らかに短いサンプルを除外するなどの措置を施す例があるが，これだけでは信頼性が低いサンプルを排除し切れない．そこで我々は，回答時間だけでなく，回答中の操作挙動を観測することで，より高精度にSatisficingが検出可能になるのではないかという仮説を立てた．広く利用されているオープンソースアンケートシステムLime Surveyの拡張機能として，回答中の操作挙動のログを記録できるプラグインを開発し，本システムを用いてクラウドソーシング上でアンケート実験を行った．実験は，回答者は各自のスマートフォンを用いて，リッカート形式と自由記述形式の質問から成るアンケートに回答してもらうものであり，アンケートの途中にはSatisficingを検出するために考案されている既存の質問を挿入した．1000人に対して回答を依頼し，収集した回答内容および回答中の操作挙動ログから，Satisficingを表現する可能性が考えられる特徴量を生成し，特徴量ごとにSatisficingである群（以下，Satisficing群）とSatisficingでない群（以下，正常群）の統計検定をによる分析を行った．結果として，既存の特徴量であるテキストの文字数，連続同一回答数，中間回答数に加え，開発したプラグインでのみ生成可能なスクロール速度，選択肢の変更回数，リッカート形式の回答時間などに統計的有意差があることを明らかにした．また，スクロール速度やテキストの変更回数に関しては，絶対値では差がないが，回答者ごとのベースラインとの差を見ることによって有意な差が確認できた．
