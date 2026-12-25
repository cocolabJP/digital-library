---
title: Predicting Depression and Anxiety Mood by Wrist-Worn Sleep Sensor
date: 2020-03-23 # 会議の日付（教員のサイト）
type: international
authors: Shuichi Fukuda, Yuki Matsuda, Yuri Tani, Yutaka Arakawa, Keiichi Yasumoto
venue: "2020 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '20, WristSense)"
detail: pp.1-6
location: Online
conferences:
  - PerCom2020
keywords:
  - Healthcare
  - Wearable Computing
  - Machine Learning
projects:
  - workersense
doi: "10.1109/PerComWorkshops48775.2020.9156176"
pdf: https://yukimat.jp/data/pdf/paper/WorkerSense_c_202003_fukuda_WristSense.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20200803100409/http://percom.org/Previous/ST2020/
  - label: Conference
    url: https://sites.google.com/view/wristsense2020
image: ../images/fukuda-workersense-wristsense2020.webp # 論文 4 ページ・図1 Distribution of Depression Score Fig. 2: Distribution of Positive Scor
bibtex: |
  @inproceedings{bib:fukuda_workersense_wristsense2020,
    author={Fukuda, Shuichi and Matsuda, Yuki and Tani, Yuri and Arakawa, Yutaka and Yasumoto, Keiichi},
    title={Predicting Depression and Anxiety Mood by Wrist-Worn Sleep Sensor},
    booktitle={2020 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '20, WristSense)},
    year={2020},
    pages={1--6},
    doi={10.1109/PerComWorkshops48775.2020.9156176}
  }
---

## Abstract

In recent years, researches on recognizing daily behavior and psychological / physiological states have been actively conducted to change the behavior of workers working in companies. In this paper, we analyzed Occupational Health questionnaire named DAMS for waking-up time and daily sleep data that are acquired from wearable devices in 2--3 weeks experiment of 60 office workers working in five general companies. By using a machine learning method, our binary Balanced Random Forest model predicts depression, positive, and anxiety moods in two levels, high and low. As a result of Leave One Person Out cross validation, it was confirmed that our model estimated with the F1 values of depression mood: 0.776, positive mood: 0.610, anxiety mood: 0.756. Moreover, we evaluated the variance of the three estimations among subjects by referencing the box chart. As a result, it was confirmed that there is variance in estimation accuracy for each subject.
