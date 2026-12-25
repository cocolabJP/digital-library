---
title: Short Stick Exercise Tracking System for Elderly Rehabilitation using IMU Sensor
date: 2022-05-03 # 会議の日付（教員のサイト）
type: international
authors: Kazuki Oi, Yugo Nakamura, Yuki Matsuda, Manato Fujimoto, Keiichi Yasumoto
venue: The 2nd International Workshop on Cyber-Physical-Human System Design and Implementation (CPHS '22)
detail: pp.13-18
location: Milan, Italy
conferences:
  - CPHS2022
keywords:
  - Elderly people
  - Healthcare
  - IMU
  - Activity Recognition
  - Fitness
projects:
  - elderly-support
doi: "10.1109/CPHS56133.2022.9804564"
pdf: https://yukimat.jp/data/pdf/paper/ShortStickExercise_c_202205_oi_CPHS.pdf
links:
  - label: Conference
    url: https://cphs22.github.io/CPHS22/
image: ../images/oi-shortstickexercise-cphs2022.webp # 論文 3 ページ・図2 8 types of stick exercises
bibtex: |
  @inproceedings{bib:oi_ShortStickExercise_CPHS2022,
    author={Oi, Kazuki and Nakamura, Yugo and Matsuda, Yuki and Fujimoto, Manato and Yasumoto, Keiichi},
    title={Short Stick Exercise Tracking System for Elderly Rehabilitation using IMU Sensor},
    booktitle={The 2nd International Workshop on Cyber-Physical-Human System Design and Implementation (CPHS '22)},
    year={2022},
    pages={13--18},
    doi={10.1109/CPHS56133.2022.9804564}
  }
---

## Abstract

Stick exercises, which have been attracting attention for improving the health of the elderly, are usually performed in nursing homes under the guidance of nursing staff. However, in the current pandemic in which the elderly are advised to refrain from going out unnecessarily, it is desirable for each individual to be able to perform the stick exercises alone. In this study, we aim to develop a stick exercise support system that can automatically record the number of times an elderly person performs each type of stick exercise and provide feedback to improve the movement for each exercise. As a first step toward the realization of this stick exercise support system, we investigated a method for recognizing exercise movements using inertial measurement unit (IMU) sensors. In the evaluation experiment, 21 subjects performed 3 sets (10 times per set) of eight basic stick exercises. The exercise movements were classified based on the linear acceleration and quaternion data obtained from the IMU. As a result, 90% of F-measure was achieved when using Light GBM as the learning algorithm.
