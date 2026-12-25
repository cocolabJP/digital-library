---
title: モーションキャプチャデータとLLMを用いた身体動作指導システムの検討
date: 2026-09 # 引用文の年月
type: domestic
authors: 橋本旺都, 松田裕貴
venue: 2026年度情報処理学会関西支部支部大会
detail: G-64, pp.1-7
location: オンライン
conferences:
  - 2026年度情報処理学会関西支部支部大会
keywords:
  - Motion Sensing
  - Behavior Sensing
  - Activity Recognition
pdf: https://cocolab.jp/publication/files/202609_IPSJ-Kansai_Hashimoto.pdf
awards:
  - name: 支部大会奨励賞
    date: 2026-09-27
    event: 2026年度情報処理学会関西支部支部大会
    recipients: 橋本旺都
image: ../images/hashimoto-motioncoach-ipsjkansai2026.webp
bibtex: |
  @inproceedings{bib:hashimoto_MotionCoach_IPSJKansai2026,
    author={橋本旺都 and 松田裕貴},
    title={{モーションキャプチャデータとLLMを用いた身体動作指導システムの検討}},
    booktitle={2026年度 情報処理学会関西支部 支部大会},
    volume={2026},
    pages={1--7},
    year={2026}
  }
---

## 概要（AIによる要約）

伝統芸能や工芸などの身体技能には、熟練者が経験的に身につけた言語化の難しい「暗黙知」が多く含まれている。本研究では、小型モーションキャプチャデバイス「mocopi」で取得した習得者と熟練者の動作を比較し、姿勢や動作タイミングのずれを定量的に評価するとともに、その結果を直感的な言葉で伝える身体動作指導システムを開発している。動作の解析はプログラムが担い、ローカルLLMは熟練者の指導知識をまとめた知識ベースに基づいてフィードバックを生成する。これにより、LLMによる不正確な指導を抑えながら、習得者が理解しやすいアドバイスの提示を目指す。バスケットボールのフリースローを対象とした予備実験では、姿勢とタイミングのずれを検出し、10試行中8試行で知識ベースと整合した指導を生成できることを確認した。今後は、個人の体格や身体特性に応じた指導や、より細かな動作を計測するセンシング技術の導入を進める予定である。
