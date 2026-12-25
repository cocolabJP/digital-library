---
title: 珠算学習における計算結果の逐次分析による苦手操作検出手法の提案
date: 2024-03-02 # researchmap の年月日
type: domestic
authors: 小嵜泰造, 松田裕貴
venue: 社会情報学会関西支部研究会（SSI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）
detail: pp.1-8
location: 北海道虻田郡
conferences:
  - WSSIT2024
keywords:
  - Abacus
  - Image Processing
  - Image Recognition
  - AR Marker
  - Learning Support Systems
  - Education
projects:
  - abacaas-calcquest
pdf: https://yukimat.jp/data/pdf/paper/AbaCaaS_c_202404_taizo_SSI.pdf
links:
  - label: Conference
    url: https://sites.google.com/ubi-lab.com/ssikansai2024/
image: ../images/taizo-abacaas-wssit2024.webp # 論文 3 ページ・図2 算盤の部位
bibtex: |
  @inproceedings{bib:taizo_abacaas_wssit2024,
    author={小嵜 泰造 and 松田 裕貴},
    title={珠算学習における計算結果の逐次分析による苦手操作検出手法の提案},
    booktitle={社会情報学会関西支部研究会（SSI）/ 社会システムと情報技術研究ウィーク（WSSIT '24）},
    year={2024},
    pages={1--8}
  }
---

## Abstract

算盤学習者が珠算能力を向上させるためには，学習者の苦手操作や計算ミスを見つけ出し，指導することが必要である．しかしながら，この方法には指導者という人手が必要である．この現状から，学習者の操作をセンシングし，個々の状況に応じた学習支援を提供することで，算盤学習の効率を向上させることが可能だと考えた．著者らはこれまでに，市販の算盤にARマーカを枠に貼り付け書画カメラによって撮影した俯瞰映像を分析することで，算盤の盤面を認識し，認識結果に基づき珠算学習支援に必要な情報をリアルタイムに卓上ディスプレイ上へと提示する手法を提案している．また，珠算学習にゲーム要素を取り入れ，楽しみながら繰り返し学習できるような仕組みを実現することで，苦手操作を効果的に克服するための珠算学習支援システムも提案している．しかしながら，苦手操作の検出および苦手克服のための問題生成に関する具体的な手法については提案されていない．本研究では，珠算学習者の苦手操作を検出する珠算学習支援手法の確立を目指している．本稿では，著者らがこれまでに提案してきたシステムを使用することを前提とする．算盤の盤面の認識結果とディスプレイに表示された計算問題の正誤判定を行い，誤答と判定した場合に認識結果の値と出題された計算問題の正解の値の差分を算出し，差分結果から学習者の苦手操作を検出する手法を提案する．
