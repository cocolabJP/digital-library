---
title: 車載動画キュレーションのための観光地らしさ推定モデルの構築
date: 2023-01 # 教員のサイトの年月
type: domestic
authors: 河中昌樹, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第29回社会情報システム学シンポジウム（ISS29）
detail: pp.1-7
location: 沖縄県石垣市
conferences:
  - ISS29
keywords:
  - Tourism
  - Image Processing
  - Image Recognition
pdf: https://yukimat.jp/data/pdf/paper/Dashcum_c_202301_kawanaka_ISS.pdf
links:
  - label: Conference
    url: https://sig-iss.work/29index.html
image: ../images/kawanaka-dashcum-iss29.webp # 論文 3 ページ・図1 システムの概略図
bibtex: |
  @inproceedings{bib:kawanaka_dashcum_iss29,
    author={河中 昌樹 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={車載動画キュレーションのための観光地らしさ推定モデルの構築},
    booktitle={第29回社会情報システム学シンポジウム（ISS29）},
    year={2023},
    pages={1--7}
  }
---

## Abstract

近年，ドライブレコーダで撮影した動画に対してキュレーションを行うことで，ドライブ観光のメモリアル経路動画の自動生成法が提案されている．しかし，従来手法では“沖縄らしさ”といった特定の尺度に基づいてキュレーションを行うため，各ユーザが想定する多様な“沖縄らしさ”に基づくメモリアル経路動画を生成できないことや他の観光地での適用が難しいことなどの問題がある．この問題を解決するために我々は，汎用的な尺度の組み合わせによって“観光地らしさ”を表現することを考え，感性工学分野で用いられる手順に基づき，“観光地らしさ”を構成する代表語の抽出している．本研究では，これらの代表語を用いて“観光地らしさ”を構成する尺度を明らかにするとともに，ドライブレコーダから得られる車載動画データを入力として各尺度のスコアを推定するモデルの構築を行う．実験結果より，車載動画キュレーションに必要な6つの尺度を明らかにし，それぞれの尺度スコアは推定可能であることを示した．
