---
title: 合成人流への実データ同化によるPoIレベル混雑度予測
date: 2026-12 # PDFファイル名の年月
type: journal
authors: 山田理, 阪上遥, 松田裕貴, 諏訪博彦, 安本慶一
venue: 情報処理学会論文誌
detail: Vol.67, No.12, pp.1-12
keywords:
  - Points of Interest
  - Crowdedness Estimation
  - Human Mobility Analysis
  - Digital Twin
  - Data Integration
organizations:
  - naist
pdf: https://cocolab.jp/publication/files/202612_IPSJ-Journal_Yamada.pdf
links:
  - label: Award
    url: https://www.ipsj.or.jp/award/ssp_award.html
awards:
  - name: 特選論文
    date: 2026-12-15
    event: 情報処理学会論文誌ジャーナル
    recipients: 山田理, 阪上遥, 松田裕貴, 諏訪博彦, 安本慶一
image: ../images/yamada-poiassimilation-ipsj2026.webp # 図2 調布市のメッシュID
bibtex: |
  @article{bib:yamada_PoIAssimilation_IPSJ2026,
    author={山田理 and 阪上遥 and 松田裕貴 and 諏訪博彦 and 安本慶一},
    title={{合成人流への実データ同化によるPoIレベル混雑度予測}},
    journal={情報処理学会論文誌},
    volume={67},
    number={12},
    pages={1--12},
    year={2026},
    url={https://cocolab.jp/publication/files/202612_IPSJ-Journal_Yamada.pdf}
  }
---

## Abstract

近年，観光地や都市部における混雑問題が深刻化している．混雑解消のためには人流の最適化が必要であり，近未来の人流を高精度に予測する技術が求められている．しかし，広域な人流予測には大量の実データが必要となり，データ取得コストの観点から実運用が困難であるという課題がある．この課題に対し，全域の実データに依存せず多様な状態を再現できるシミュレーション手法は効果的であるが，既存手法では人々の行動パターンを十分に反映できていない．この課題を解決するために，合成人口データとPoI（Point of Interest）情報を用いて，人々の行動パターンを抽出し，一部の実データと同化することにより，データ取得コストを抑えた人流予測手法を提案する．提案手法は，（1）PoI滞在情報の生成，（2）PoI間遷移確率の算出，（3）合成人口データに基づく人流パターンの多重生成，（4）実データとの類似性によるパターン選択と反復的更新，の4ステップから構成される．提案手法の有効性を検証するために，東京都調布市を対象に検証実験を行った．予測分布と実測分布のコサイン類似度を評価した結果，全域同化で0.964，調布駅の1地点のみを用いた同化でも0.958を達成した．この結果は，一部エリアの実データのみでも都市全体の滞在人数分布を予測できる可能性を示しており，実環境下での導入・運用に向けた有用な示唆を与える．

Accurate near-future people-flow prediction is essential for mitigating urban congestion. However, city-scale prediction usually requires large amounts of actual data and incurs high sensing costs. To address this issue, we propose a simulation-based framework that does not rely on city-wide data and instead assimilates limited actual data into a synthetic population-based people-flow simulation at the PoI (Point of Interest) level. The proposed framework consists of four steps: (1) generation of PoI-stay information, (2) estimation of inter-PoI transition probabilities, (3) multi-pattern simulation based on synthetic population attributes, and (4) iterative pattern selection using similarity to actual data. We evaluated the method in Chofu City, Tokyo, using cosine similarity between predicted and observed distributions. The results show similarity scores of 0.964 for full-area assimilation and 0.958 for single-point assimilation at Chofu Station, indicating that partial assimilation can achieve performance close to full-area assimilation and suggesting the feasibility of low-cost deployment.
