---
title: Measuring Health Conditions Every Morning using a Smart Toothbrush with a Gas Sensor
date: 2022-06-20 # 会議の日付（教員のサイト）
type: international
authors: Satoshi Yoshimura, Teruhiro Mizumoto, Yuki Matsuda, Keita Ueda, Akira Takeyama
venue: International Workshop on Intelligent Environments Supporting Healthcare and Well-being (WISHWell '22)
detail: pp.360-369
conferences:
  - IE2022
keywords:
  - Healthcare
  - IoT
projects:
  - oralsense
doi: "10.3233/AISE220065"
pdf: https://yukimat.jp/data/pdf/paper/OralSense_c_202206_yoshimura_WISHWell.pdf
links:
  - label: IOS Press
    url: https://ebooks.iospress.nl/volumearticle/60147
image: ../images/yoshimura-oralsense-wishwell2022.webp # 論文 4 ページ・図2 a smart toothbrush “SMASH” devel- oped by NOVENINE Co., Ltd.
bibtex: |
  @inproceedings{bib:yoshimura_oralsense_wishwell2022,
    author={Yoshimura, Satoshi and Mizumoto, Teruhiro and Matsuda, Yuki and Ueda, Keita and Takeyama, Akira},
    title={Measuring Health Conditions Every Morning using a Smart Toothbrush with a Gas Sensor},
    booktitle={International Workshop on Intelligent Environments Supporting Healthcare and Well-being (WISHWell '22)},
    year={2022},
    pages={360--369},
    doi={10.3233/AISE220065}
  }
---

## Abstract

Mental illness is a serious health problem that the COVID-19 pandemic has exacerbated due to the new teleworking style. This work style forces isolation and reduces physical activities leading to a work efficiency drop and impaired work-life balance. Despite the current proliferation of IoT-based health measurement means, most of these devices are developed for physicians or cannot build a daily habit and keep the user's motivation due to design issues. Therefore, mental health measurement tools that can transparently assess the wellness of users daily basis are necessary. This paper proposes a mental health assessment system that smoothly integrates with the user's toothbrush providing a new generation of smart toothbrushes. Specifically, the designed system combines a gas sensor with the toothbrush for collecting halitosis data (odor, temperature, humidity, pressure) when brushing teeth. The collected data are then leveraged to train Random Forest models that estimate three indexes for two recoveries and one work engagement. To evaluate the proposed method, we collected realistic halitosis data using the smart toothbrush from 12 subjects every day over two months. The results show that the proposed system can obtain F-score of 0.84, 0.81, and 0.80 of Dedication, Vigor, and Absorption, respectively.
