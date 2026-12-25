---
title: Daily Health Condition Estimation using a Smart Toothbrush with Halitosis Sensor
date: 2021-11-08 # 会議の日付（教員のサイト）
type: international
authors: Satoshi Yoshimura, Teruhiro Mizumoto, Yuki Matsuda, Keita Ueda, Akira Takeyama
venue: "The 18th EAI International Conference on Mobile and Ubiquitous Systems: Computing, Networking and Services (MobiQuitous '21 Workshop)"
detail: pp.665-678
location: Online
conferences:
  - MobiQuitous2021
keywords:
  - Healthcare
  - IoT
projects:
  - oralsense
doi: "10.1007/978-3-030-94822-1_43"
pdf: https://yukimat.jp/data/pdf/paper/OralSense_c_202111_yoshimura_MobiQuitous.pdf
links:
  - label: Conference
    url: https://mobiquitous.eai-conferences.org/2021/
  - label: Springer
    url: https://link.springer.com/chapter/10.1007/978-3-030-94822-1_43
image: ../images/yoshimura-oralsense-mobiquitous2021.webp # 論文 5 ページ・図1 overview of the recovery estimation model
bibtex: |
  @inproceedings{bib:yoshimura_oralsense_mobiquitous2021,
    author={Yoshimura, Satoshi and Mizumoto, Teruhiro and Matsuda, Yuki and Ueda, Keita and Takeyama, Akira},
    title={Daily Health Condition Estimation using a Smart Toothbrush with Halitosis Sensor},
    booktitle={The 18th EAI International Conference on Mobile and Ubiquitous Systems: Computing, Networking and Services (MobiQuitous '21)},
    year={2021},
    pages={665--678},
    isbn={978-3-030-94822-1},
    doi={10.1007/978-3-030-94822-1_43}
  }
---

## Abstract

The number of occupational injury claims and certifications for mental disorders increases every year. Therefore, the Ministry of Health, Labour and Welfare of Japan (MHLW) has mandated annual stress checks as a countermeasure. This gives rise to the having a daily health measurement using IoT devices. However, it has been found that managing multiple devices and active measurement behavior decreases users' motivation. This paper proposes a health measurement system that can be integrated with traditional brushing tools enabling a smooth gauging of health measures. This is done while people are performing their daily teeth brushing activity without any extra overhead. The proposed method estimates the recovery index for fatigue based on halitosis collecting by a smart toothbrush with a halitosis sensor. To evaluate the proposed method, we collected halitosis data and questionnaires about recovery index from 12 subjects every day for approximately two months and constructed a model to estimate each item of the questionnaires by Random Forest based on the halitosis data. As a result, we found a significant difference between the halitosis data and two measures of the recovery experience (MA and PD); furthermore, we achieved MA with an f-score of 0.60, PD with an F-score of 0.58 for three value classification, and sleep quality with an F-score of 0.71 with binary classification.
