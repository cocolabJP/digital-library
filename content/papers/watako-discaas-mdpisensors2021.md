---
title: "DisCaaS: Micro Behavior Analysis on Discussion by Camera as a Sensor"
date: 2021-08-25 # オンライン公開日（DOI情報）
type: journal
authors: Ko Watanabe, Yusuke Soneda, Yuki Matsuda, Yugo Nakamura, Yutaka Arakawa, Andreas Dengel, Shoya Ishimaru
venue: Sensors
detail: Vol.21, No.17:5719, pp.1-16
keywords:
  - Omnidirectional Camera/360-degree Camera
  - RGB Camera
  - Image Processing
  - Meeting
  - Quality Assessment
  - Activity Recognition
  - OpenFace
projects:
  - discaas
organizations:
  - naist
  - kyushu-university
  - dfki
doi: 10.3390/s21175719
pdf: https://yukimat.jp/data/pdf/paper/DisCaaS_j_202108_watako_mdpiSensors.pdf
image: ../images/watako-discaas-mdpisensors2021.webp
bibtex: |
  @article{bib:watako_DisCaaS_mdpiSensors2021,
    author={Watanabe, Ko and Soneda, Yusuke and Matsuda, Yuki and Nakamura, Yugo and Arakawa, Yutaka and Dengel, Andreas and Ishimaru, Shoya},
    title={DisCaaS: Micro Behavior Analysis on Discussion by Camera as a Sensor},
    journal={Sensors},
    volume={21},
    number={17},
    year={2021},
    pages={1--16},
    doi={10.3390/s21175719},
    url={https://www.mdpi.com/1424-8220/21/17/5719},
    issn={1424-8220},
    article-number={5719}
  }
---

## Abstract

The emergence of various types of commercial cameras (compact, high resolution, high angle of view, high speed, and high dynamic range, etc.) has contributed significantly to the understanding of human activities. By taking advantage of the characteristic of a high angle of view, this paper demonstrates a system that recognizes micro-behaviors and a small group discussion with a single 360 degree camera towards quantified meeting analysis. We propose a method that recognizes speaking and nodding, which have often been overlooked in existing research, from a video stream of face images and a random forest classifier. The proposed approach was evaluated on our three datasets. In order to create the first and the second datasets, we asked participants to meet physically: 16 sets of five minutes data from 21 unique participants and seven sets of 10 min meeting data from 12 unique participants. The experimental results showed that our approach could detect speaking and nodding with a macro average f1-score of 67.9% in a 10-fold random split cross-validation and a macro average f1-score of 62.5% in a leave-one-participant-out cross-validation. By considering the increased demand for an online meeting due to the COVID-19 pandemic, we also record faces on a screen that are captured by web cameras as the third dataset and discussed the potential and challenges of applying our ideas to virtual video conferences.
