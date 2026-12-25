---
title: Detection of Response Quality Degradation During Crowdsourced Annotation Tasks Using a Conversational Interface
date: 2025-09-10 # 会議の開催初日
type: international
authors: Shigeyuki Taira, Yuki Matsuda, Yoshinobu Fukumitsu, Hirohiko Suwa, Keiichi Yasumoto
venue: The 15th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '25)
detail: pp.1-6
conferences:
  - ICMU2025
keywords:
  - Participatory Sensing
  - Annotation
  - Response Quality
  - Satisficing
  - Smartphone Application
  - Crowdsourcing
  - Online Survey
  - Quality Assessment
projects:
  - annotrust-surveysense
  - iopt
organizations:
  - naist
doi: 10.23919/ICMU65253.2025.11219117
pdf: https://cocolab.jp/publication/files/202509_ICMU_Taira.pdf
image: ../images/taira-satisficechat-icmu2025.webp
bibtex: |
  @inproceedings{bib:taira_satisficeChat_ICMU2025,
    author={Taira, Shigeyuki and Matsuda, Yuki and Fukumitsu, Yoshinobu and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Detection of Response Quality Degradation During Crowdsourced Annotation Tasks Using a Conversational Interface},
    booktitle={The 15th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '25)},
    pages={1--6},
    year={2025},
    doi={10.23919/ICMU65253.2025.11219117},
    url={https://doi.org/10.23919/ICMU65253.2025.11219117}
  }
---

## Abstract

Crowdsourcing-based annotation tasks have been widely utilized as a cost-effective and scalable approach for collecting training data in machine learning. However, the quality of responses obtained through crowdsourcing often varies, posing significant challenges for quality control. To address this issue, this study aims to develop a method for preventing quality degradation by detecting signs of declining response quality in real time. We propose a binary classification model that estimates quality degradation by extracting features from device operation data-such as device orientation and screen interactions-collected during the annotation process and applying supervised machine learning. To evaluate the effectiveness of the proposed method, we developed a smartphone application that supports annotation tasks and continuously collects device operation data in the background. A user study was conducted in which participants were asked to evaluate the correctness of image captions, while their device operation data were continuously recorded during task execution. Using the collected data, we built and evaluated a binary classification model to estimate response quality. The model, trained with time-series validation on intra-individual data, achieved a precision of 0.723, a recall of 0.741, and an F1-score of 0.731. These results suggest that the proposed method is effective in estimating response quality degradation in crowdsourced annotation tasks.
