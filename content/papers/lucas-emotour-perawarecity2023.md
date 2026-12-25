---
title: Towards Cheaper Tourists' Emotion and Satisfaction Estimation with PCA and Subgroup Analysis
date: 2023-03-13 # 会議の日付（教員のサイト）
type: international
authors: Lucas Maris, Yuki Matsuda, Ramin Sadre, Keiichi Yasumoto
venue: The 21st International Conference on Pervasive Computing and Communications Workshops (PerCom '23 Workshops)
detail: pp.502-508
location: Atlanta, GA, USA
conferences:
  - PerCom2023
keywords:
  - Tourism
  - Emotion Recognition
  - Tourist Satisfaction
  - Clustering
projects:
  - emotour
doi: "10.1109/PerComWorkshops56833.2023.10150377"
pdf: https://yukimat.jp/data/pdf/paper/EmoTour_c_202303_lucas_PerAwareCity.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20230311222159/https://www.percom.org/
  - label: Workshop
    url: https://sites.google.com/view/perawarecity2023/
image: ../images/lucas-emotour-perawarecity2023.webp # 論文 6 ページ・図4 Cumulative contribution of each feature type when the number of kept P
bibtex: |
  @inproceedings{bib:lucas_EmoTour_PerAwareCity2023,
    author={Maris, Lucas and Matsuda, Yuki and Sadre, Ramin and Yasumoto, Keiichi},
    title={Towards Cheaper Tourists' Emotion and Satisfaction Estimation with PCA and Subgroup Analysis},
    booktitle={2023 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '23 Workshops)},
    year={2023},
    pages={502--508},
    doi={10.1109/PerComWorkshops56833.2023.10150377},
    url={https://doi.org/10.1109/PerComWorkshops56833.2023.10150377}
  }
---

## Abstract

Smart tourism leverages ubiquitous sensors to recognise the state of tourists and provide them with a better-tailored sightseeing experience. We previously reported on our EmoTour system, which uses behavioural cues and audiovisual data collected during sightseeing to estimate tourists' emotional status and satisfaction levels. Some of this data is however not exceedingly convenient to collect, as eye-gaze trackers for instance are not widely available nor usually worn by regular tourists. In this paper, we explore different possibilities to both improve our previous results and lessen the cost of data collection, to work towards a system that is better suited for real-world applications. Using Principal Component Analysis dimensionality reduction, we show how leaving out either or both of eye-gaze tracker and physiological wristband sensor data can have little to no impact on the quality of predictions, and improve on our previously reported classification and regression scores. We also apply this new method to explore differences in emotional responses according to participants' nationality, age, and gender.
