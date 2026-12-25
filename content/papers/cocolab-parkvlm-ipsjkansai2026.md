---
title: 公園利用実態把握に向けたモデル規模の異なるVLM生成説明文のクラウドソーシング評価
date: 2026-09 # 引用文の年月
type: domestic
authors: 寺岡莉玖, 細川蓮, 松田裕貴, 安本慶一, 諏訪博彦
venue: 2026年度 情報処理学会関西支部 支部大会
detail: G-63, pp.1-8
location: オンライン
conferences:
  - 2026年度情報処理学会関西支部支部大会
keywords:
  - Vision Language Model
organizations:
  - naist
collaborative: true
pdf: https://cocolab.jp/publication/files/202609_IPSJ-Kansai_Teraoka.pdf
image: ../images/cocolab-parkvlm-ipsjkansai2026.webp
bibtex: |
  @inproceedings{bib:cocolab_ParkVLM_IPSJKansai2026,
    author={寺岡莉玖 and 細川蓮 and 松田裕貴 and 安本慶一 and 諏訪博彦},
    title={{公園利用実態把握に向けたモデル規模の異なるVLM生成説明文のクラウドソーシング評価}},
    booktitle={2026年度 情報処理学会関西支部 支部大会},
    volume={2026},
    pages={1--8},
    year={2026}
  }
---

## 概要（AIによる要約）

公園の整備や管理を検討するためには、利用者数だけでなく、人々がどこで何をしているか、利用状況が時間とともにどのように変化したかを把握することが重要である。本研究では、実際の公園で撮影した動画からVLM（Vision-Language Model）を用いて日本語の説明文を生成し、人がどのような説明を有用と評価するかを調査した。ローカル環境で実行可能なQwen3-VL-2BとGemma 4 E2B、クラウド型のGemini 2.5 Flashを比較し、昼間、夜間、雨天・曇天、イベント時の4種類の動画について、クラウドソーシングにより計100件の回答を収集した。全体ではGemini 2.5 Flashが51%で最も多く選択されたが、雨天・曇天ではQwen3-VL-2B、イベント時ではGemma 4 E2Bが最多となり、場面によって適切なモデルが異なる可能性が示された。また、人数、行動、背景、時間変化の正確さが評価される一方、存在しない物体や根拠の弱い推測は大きく評価を下げることが明らかとなった。今後は住民や自治体職員による評価を行い、映像条件や利用目的に応じて正確で分かりやすい説明を生成するシステムの実現を目指す。
