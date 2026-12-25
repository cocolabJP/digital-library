---
title: Did the Writer Actually Visit the Location? Analysis of Location Reviews from Visit Experience
date: 2025-12-20 # 会議の開催初日
type: international
authors: Aitaro Yamamoto, Hiroki Ouchi, Kota Tsubouchi, Tatsuo Yamashita, Ryo Tsujimoto, Yuki Matsuda, Hirohiko Suwa
venue: the 14th International Joint Conference on Natural Language Processing and the 4th Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (The 14th IJCNLP & 4th AACL)
detail: pp.1331–1337
conferences:
  - 14th IJNLP & 4th AACL
keywords:
  - Geographic Information
  - Tourism
  - Recommender System
projects:
  - travelogue-nlp
organizations:
  - naist
  - ly-corp
collaborative: true
pdf: https://cocolab.jp/publication/files/202512_IJCNLP_Yamamoto.pdf
links:
  - label: 掲載ページ
    url: https://2025.aaclnet.org/
image: ../images/aitaro-travelreview-ijnlp2025.webp
bibtex: |
  @inproceedings{bib:aitaro_travelreview_ijnlp2025,
    author={Yamamoto, Aitaro and Ouchi, Hiroki and Tsubouchi, Kota and Yamashita, Tatsuo and Tsujimoto, Ryo and Matsuda, Yuki and Suwa, Hirohiko},
    title={{Did the Writer Actually Visit the Location? Analysis of Location Reviews from Visit Experience}},
    booktitle={Proceedings of the 14th International Joint Conference on Natural Language Processing and the 4th Conference of the Asia-Pacific Chapter of the Association for Computational Linguistics (14th IJCNLP & 4th AACL)},
    pages={1331--1337},
    year={2025},
    url={https://aclanthology.org/2025.findings-ijcnlp.82/}
  }
---

## Abstract

We investigate the characteristics of location review texts written on the basis of actual visit experiences or without any visit experiences. Specifically, we formalize this as a binary classification task and propose a data construction framework that labels reviews as Visit or NotVisit by linking them with users’ GPS-based movement data. We train a logistic regression model on the dataset and evaluate it alongside human annotators and a large language model (LLM). The results show that the task is more challenging for humans and LLMs than for the simple trained model.
