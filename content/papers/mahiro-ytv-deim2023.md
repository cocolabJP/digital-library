---
title: テレビ視聴行動を再現するエージェントシミュレータの構築に向けた基礎分析
date: 2023-03 # 教員のサイトの年月
type: domestic
authors: 松田裕貴@hiroki-matsuda, 榊原太一, 真弓大輝, 松田裕貴, 安本慶一
venue: 第15回データ工学と情報マネジメントに関するフォーラム（DEIM '23）
detail: pp.1-6
location: オンライン
conferences:
  - DEIM2023
keywords:
  - TV
  - Television Viewing Log
  - Modeling
projects:
  - tv-viewing
pdf: https://yukimat.jp/data/pdf/paper/ytv_c_202303_mahiro_DEIM.pdf
links:
  - label: Conference
    url: https://event.dbsj.org/deim2023/
image: ../images/mahiro-ytv-deim2023.webp # 論文 5 ページ シミュレータ処理の流れ
bibtex: |
  @inproceedings{bib:mahiro_ytv_deim2023,
    author={松田 裕貴 and 榊原 太一 and 真弓 大輝 and 松田 裕貴 and 安本 慶一},
    title={テレビ視聴行動を再現するエージェントシミュレータの構築に向けた基礎分析},
    booktitle={第15回データ工学と情報マネジメントに関するフォーラム（DEIM '23）},
    year={2023},
    pages={1--6}
  }
---

## Abstract

インターネットに接続されたテレビから個人を特定しない形で視聴に関するログを収集する「非特定視聴履歴データ」が近年注目されており，近畿圏では約400万台分のテレビのデータを複数のテレビ局が収集している．個人を特定しない形式ではあるもののIPアドレスや視聴時刻等が含まれることから，改正個人情報保護法における個人関連情報に該当するため，一定期間でのデータ削除や外部公開の禁止といった運用が長期的な分析を妨げている．そこで本研究では，テレビの非特定視聴履歴データや視聴に関する統計情報を用いて，人・テレビ受像機・放送局のモデル化を行い，在阪４局の放送局における非特定視聴履歴データの再現を可能とするシミュレータの構築を目指している．本稿ではその設計にあたっての基礎的な分析結果について報告するとともに，シミュレータの設計について検討する．
