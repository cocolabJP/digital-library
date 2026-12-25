---
# このファイルをコピーして使います（_ で始まるファイルは公開されません）。
# ファイル名がそのまま URL になります: content/papers/yamada-topic-ubicomp2026.md → /papers/yamada-topic-ubicomp2026/
title: 論文の題名
date: 2026-09-15 # 発表日・公開日。月まで（2026-09）、年だけ（2026）でも可
# fiscalYear: 2026 # 年度（4月〜翌年3月）。date が年だけのときに必要。月まで書けば自動で決まる
type: domestic # journal / international / domestic / survey / preprint / book / thesis / patent / other（複数は [journal, international]）
# status: in-press # in-press（出版準備中）/ just-accepted（採択・公開直後）/ to-be-updated
# draft: true # 公開せず npm run dev でだけ表示
authors: 山田太郎, 松田裕貴
venue: 掲載誌・会議録の名前
detail: Vol.1, No.2, pp.1-8
location: 岡山県岡山市
conferences:
  - UbiComp2026
keywords: # 英語名・日本語名・別名のどれでも可
  - Participatory Sensing
projects: # content/projects/ のファイル名
  - brailoop
organizations: # content/organizations.yml の id
  - naist
doi: 10.0000/example
pdf: https://cocolab.jp/publication/files/example.pdf
links:
  - label: Conference
    url: https://example.com/
slides: # 共有サービスのページ URL、埋め込みコード、PDF の URL のどれでも可
  - https://www.docswell.com/s/user/XXXXXX-title
awards:
  - name: 優秀発表賞
    date: 2026-09-16
    event: UbiComp2026
    recipients: 山田太郎
image: ../images/example.webp # 一覧と論文ページの先頭に出す図（アイキャッチ）
bibtex: |
  @inproceedings{bib:yamada_Topic_UbiComp2026,
    author={山田太郎 and 松田裕貴},
    title={{論文の題名}},
    year={2026}
  }
---

## Abstract

要旨を書きます。動画やスライドの URL だけの行は、その場に埋め込まれます。

https://www.youtube.com/watch?v=XXXXXXXXXXX
