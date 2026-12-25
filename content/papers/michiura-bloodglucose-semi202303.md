---
title: ユーザ嗜好と血糖値を考慮した高血糖抑制支援システムの実現と評価
date: 2023-03 # 教員のサイトの年月
type: domestic
authors: 道浦菜々子, 松田裕貴, 諏訪博彦, 安本慶一
venue: 電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）
detail: Vol.122, No.390, pp.31-36
location: 愛知県名古屋市
conferences:
  - SeMI202303
keywords:
  - Healthcare
  - Nudge
  - Behavior Change
  - Human-Food Interaction
pdf: https://yukimat.jp/data/pdf/paper/BloodGlucose_c_202303_michiura_SeMI.pdf
links:
  - label: Conference
    url: https://ken.ieice.org/ken/paper/20230301KCS9/
image: ../images/michiura-bloodglucose-semi202303.webp # 論文 4 ページ・図1 提案システムの構成
bibtex: |
  @inproceedings{bib:michiura_bloodGlucose_semi202303,
    author={道浦 菜々子 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={ユーザ嗜好と血糖値を考慮した高血糖抑制支援システムの実現と評価},
    booktitle={電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）},
    volume={122},
    number={390},
    year={2023},
    pages={31--36},
    url={https://ken.ieice.org/ken/paper/20230301KCS9/}
  }
---

## Abstract

近年，糖尿病患者のための高血糖抑制のための自己管理システムの開発が盛んに行われている．しかし，糖尿病を発病する前の健常者を支援する手法は，ほとんど存在しないのが現状である．糖尿病は一度発症すると寛解しても完治しないため，糖尿病を発症する前に防ぐことが必要不可欠である．そこで本研究では，リアルタイムに血糖値を把握しながら，摂取予定の食事内容が高血糖になると予測した場合に，ユーザ嗜好を考慮した上で摂取量を減らすべき食品を算出し，その結果をユーザへ提示する高血糖抑制支援システムを提案する．本稿では，提案システムの実現可能性を調査するための実験設計と血糖値予測モデルの構築・評価を行った．血糖値予測モデルの構築にあたっては，2時間後の血糖値を予測することを目的とし，被験者10名から血糖値に影響があるとされるデータ（食事情報，睡眠情報，被験者の身体情報）を収集した．血糖値予測モデルの評価を行った結果，最も精度の高い被験者において RMSE（二乗平均平方根誤差）は 7.66，MAE（平均絶対誤差）は 4.66 となることが示された．
