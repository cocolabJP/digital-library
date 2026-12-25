---
title: 非特定テレビ視聴履歴データを用いたテレビ視聴行動クラスタリング手法の構築と評価
date: 2024-12 # 引用文の年月
type: domestic
authors: 真弓大輝, 松田裕貴, 松田裕貴@hiroki-matsuda, 横田哲弥, 榊原太一, 安本慶一
venue: AIoT行動変容学会第8回研究会（BTI-8）
detail: pp.23-30
location: 岡山県岡山市
conferences:
  - BTI08
keywords:
  - TV
  - Television Viewing Log
  - Clustering
  - Modeling
projects:
  - tv-viewing
organizations:
  - naist
  - yomiuri-telecasting-corp
pdf: https://cocolab.jp/publication/files/202412_BTI08_Mayumi.pdf
links:
  - label: SIG-BTI Digital Library
    url: https://sig-bti.github.io/202412/proc/bti08_04/
image: ../images/mayumi-ytv-bti8.webp
bibtex: |
  @inproceedings{bib:mayumi_ytv_bti8,
    author={真弓大輝 and 松田裕貴 and 松田裕貴 and 横田哲弥 and 榊原太一 and 安本慶一},
    title={非特定テレビ視聴履歴データを用いたテレビ視聴行動クラスタリング手法の構築と評価},
    booktitle={AIoT行動変容学会第8回研究会（BTI-8）},
    year={2024},
    pages={23--30},
    url={https://sig-bti.github.io/202412/proc/bti08_04/}
  }
---

## Summary

本研究では，テレビ視聴行動に特化した特徴量を新たに設計し，これを用いてテレビの視聴傾向分類を行うことで，各クラスにおいて説明可能な分類を可能とした．またこれら結果を元に平日および休日のそれぞれに対して高精度な視聴傾向分類モデルを作成した．作成した分類モデルの妥当性を検証した結果，平日および休日の個別モデルにおいては全ての指標で高い値を示し，モデルの有効性が確認された．一方で，平日と休日を統合した 36 クラス分類モデルでは，視聴傾向の複雑さや各クラスのデータの不均衡さが影響を与え，平日および休日の個別モデルと比較して精度が低下した．これらの結果より，視聴傾向の分類に基づくモデル構築手法によって，視聴者の多様な行動パターンを再現可能であることが示された．
