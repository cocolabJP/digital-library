---
title: Crowd Flow Prediction from Mobile Traces Through Time Series PoI Stay Counts
date: 2024-06-29 # 会議の開催初日（DOI情報）
type: international
authors: Osamu Yamada, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: The 10th International Conference on Smart Computing (SmartComp '24, SSC '24)
detail: pp.266-271
conferences:
  - SmartComp2024
keywords:
  - Points of Interest
  - Human Mobility Analysis
  - People Flow Estimation
  - Crowdedness Estimation
  - Machine Learning
organizations:
  - naist
doi: 10.1109/SMARTCOMP61445.2024.00066
pdf: https://cocolab.jp/publication/files/202406_SmartComp_Yamada.pdf
image: ../images/yamada-poistaycounts-ssc2024.webp # Fig. 1 Tokyo station
bibtex: |
  @inproceedings{bib:yamada_PoIStayCounts_SSC2024,
    author={Yamada, Osamu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={{Crowd Flow Prediction from Mobile Traces Through Time Series PoI Stay Counts}},
    booktitle={The 10th International Conference on Smart Computing (SmartComp '24, SSC '24)},
    pages={266--271},
    year={2024},
    doi={10.1109/SMARTCOMP61445.2024.00066},
    url={https://doi.org/10.1109/SMARTCOMP61445.2024.00066}
  }
---

## Abstract

Predicting crowd flow is crucial for decision-making to mitigate various risks. For instance, in social problems such as traffic congestion and over-tourism, countermeasures can be taken by predicting crowd flows in advance. Typically, people visit multiple Points of Interest (PoI) for various purposes. Previous work has proposed methods to incorporate the behavioral characteristics of people in different areas, such as dining areas or office areas, into machine learning models. However, they have not considered the specific behavioral characteristics associated with each PoI, such as when restaurants or train stations experience peak periods. Recently, there has been an increase in the ability to handle large amounts of location information, leading to a growth in the volume of individual trace data. In this study, we propose a crowd flow prediction method that aggregates large-scale individual trace data of movements between PoIs and considers the behavioral characteristics associated with each PoI. We define this information as time series PoI stay counts generated from trace data collected from mobile phones. Using this, we developed a machine learning model to predict the number of people in an area (mesh) over the next several minutes to hours. This prediction is based on the number of people staying at each PoI (category) in neighboring areas (meshes). We applied this approach to densely populated areas in central Tokyo, where congestion is a significant concern, and conducted validation. The results showed that the method utilizing time series PoI stay counts improved prediction accuracy by up to 50% compared to methods that did not use it. Additionally, the Mean Absolute Percentage Error (MAPE) for predicting the number of people staying 1 hour later was only 2.57%.
