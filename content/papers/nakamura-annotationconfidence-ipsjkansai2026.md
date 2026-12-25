---
title: 視線情報と操作ログを用いたアノテーション作業における回答信頼度推定手法の検討
date: 2026-09 # 引用文の年月
type: domestic
authors: 中村悠一, 渡邉洸, 松田裕貴
venue: 2026年度 情報処理学会関西支部 支部大会
detail: G-13, pp.1-8
location: オンライン
conferences:
  - 2026年度情報処理学会関西支部支部大会
keywords:
  - Annotation
projects:
  - annotrust-surveysense
organizations:
  - dfki
collaborative: true
pdf: https://cocolab.jp/publication/files/202609_IPSJ-Kansai_Nakamura.pdf
awards:
  - name: 学生優秀発表賞
    date: 2026-09-27
    event: 2026年度情報処理学会関西支部支部大会
    recipients: 中村悠一
image: ../images/nakamura-annotationconfidence-ipsjkansai2026.webp
bibtex: |
  @inproceedings{bib:nakamura_AnnotationConfidence_IPSJKansai2026,
    author={中村悠一 and 渡邉洸 and 松田裕貴},
    title={{視線情報と操作ログを用いたアノテーション作業における回答信頼度推定手法の検討}},
    booktitle={2026年度 情報処理学会関西支部 支部大会},
    volume={2026},
    pages={1--8},
    year={2026}
  }
---

## 概要（AIによる要約）

機械学習に用いる教師データの品質を確保するためには、誤ったアノテーションを発見し、適切に修正することが重要である。しかし、同じデータを複数人に割り当てる方法は作業量や費用が増加し、回答者による自信度や迷いの申告も必ずしも回答の正誤と一致しない。本研究では、画像アノテーション中の視線情報とマウス操作ログを記録し、回答に至るまでの行動から個々の回答の信頼度を推定する手法を提案している。点字ブロック画像の状態分類を対象として、大学生6名から計1,200試行のデータを収集した結果、視線とマウス操作を組み合わせたモデルのROC-AUCは0.664となった。また、不正解の可能性が高いと推定された下位10%の回答には、無作為に抽出した場合の2.17倍の不正解が含まれていた。以上から、確認すべき回答の優先順位付けに視線と操作ログを利用できる可能性が示された。今後は、提案手法をアノテーションシステムへ組み込み、確認作業の効率化や修正後のデータ品質への効果を検証する予定である。
