---
title: 競歩フォーム評価のための靴装着型センサデバイスの設計と検討
date: 2025-09 # 引用文の年月
type: domestic
authors: 表具真衣, 松田裕貴
venue: 2025年度 情報処理学会関西支部 支部大会
detail: G-24, pp.1-7
location: オンライン
conferences:
  - 2025年度情報処理学会関西支部支部大会
keywords:
  - Sports
  - Fitness
  - Activity Recognition
  - Wearable Computing
  - IMU
  - Race Walk
projects:
  - coarawalk
pdf: https://cocolab.jp/publication/files/202509_IPSJ-Kansai_Hyogu.pdf
links:
  - label: 情報処理学会 電子図書館
    url: https://ipsj.ixsq.nii.ac.jp/records/2004500
awards:
  - name: 支部大会奨励賞
    date: 2025-09-28
    event: 2025年度情報処理学会関西支部支部大会
    recipients: 表具真衣
image: ../images/hyogu-racewalk-ipsjkansai2025.webp
bibtex: |
  @inproceedings{bib:hyogu_RaceWalk_IPSJKansai2025,
    author={表具真衣 and 松田裕貴},
    title={競歩フォーム評価のための靴装着型センサデバイスの設計と検討},
    booktitle={2025年度 情報処理学会関西支部 支部大会 講演論文集},
    volume={2025},
    year={2025},
    pages={1--7},
    url={https://ipsj.ixsq.nii.ac.jp/records/2004500}
  }
---

## Summary

本研究は、競歩における2つの重要ルール（両足が同時に地面を離れてはいけない「LC（ロス・オブ・コンタクト）」、接地から垂直になるまで膝を曲げてはいけない「KB（ベントニー）」）を、審判なしでも検出できるようにする初心者向け練習支援システムの構築を目指している。従来研究では、慣性センサ、カメラ、中敷き型センサなどが用いられてきたが、装着の煩雑さやリアルタイム性、競技感覚への悪影響といった課題が残る。そこで本研究では、靴の履き口や踵に簡易に装着できる慣性センサ＋地面までの距離を計測する ToF 測距センサを組み合わせた靴装着型デバイスを設計・試作した。実験では、異なる装着部位（踵、履き口外側、内側）でデータを収集し、加速度・角速度・距離データを可視化した。データ取得の遅延や変動、着地時距離の極小値、足の上下運動に伴う距離変化などが観察された。測距センサにおいては踵装着が最も安定性が高い傾向が示された。一方で、センサ脱落、固定性・快適性の課題も確認され、さらなるセンサケース設計と通信処理改良の必要性が示された。

## Related Media

![](../images/hyogu-racewalk-ipsjkansai2025-2.webp)
