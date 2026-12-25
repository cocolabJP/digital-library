---
title: Detection of Careless Responses in Online Surveys Using Answering Behavior on Smartphone
date: 2021-04 # PDFファイル名の年月
type: journal
authors: Masaki Gogami, Yuki Matsuda, Yutaka Arakawa, Keiichi Yasumoto
venue: IEEE Access
detail: Vol.9, pp.53205-53218
keywords:
  - Satisficing
  - Response Quality
  - Crowdsourcing
  - Online Survey
  - Smartphone Application
  - Quality Assessment
projects:
  - annotrust-surveysense
  - iopt
organizations:
  - naist
  - kyushu-university
doi: 10.1109/ACCESS.2021.3069049
pdf: https://yukimat.jp/data/pdf/paper/Satisfice_j_202104_gogami_IEEEAccess.pdf
image: ../images/gogami-surveysense-ieeeaccess2021.webp
bibtex: |
  @article{bib:gogami_surveysense_ieeeAccess2021,
    author={Gogami, Masaki and Matsuda, Yuki and Arakawa, Yutaka and Yasumoto, Keiichi},
    title={Detection of Careless Responses in Online Surveys Using Answering Behavior on Smartphone},
    journal={IEEE Access},
    volume={9},
    year={2021},
    pages={53205--53218},
    doi={10.1109/ACCESS.2021.3069049},
    url={https://ieeexplore.ieee.org/document/9387296}
  }
---

## Abstract

Some respondents make careless responses due to the ''satisficing,'' which is an attempt to complete a questionnaire as quickly and easily as possible. To obtain results that reflect a fact, detecting satisficing and excluding the responses with satisficing from the analysis targets are required. One of the devised methods detects satisficing by adding questions that check violations of instructions and inconsistencies. However, this approach may cause respondents to lose their motivation and prompt them to satisficing. Additionally, a deep learning model that automatically answers these questions was reported. This threatens the reliability of the conventional method. To detect careless responses without inserting such screening questions, machine learning (ML) detection using data obtained from answer results was attempted in a previous study, with a detection rate of 55.6%, which is not sufficient from the viewpoint of practicality. Therefore, we hypothesized that a supervised ML model with a higher detection rate could be constructed by using on-screen answering behavior as features. However, (1) no existing questionnaire system can record on-screen answering behavior and (2) even if the answering behavior can be recorded, it is unclear which answering behavior features are associated with satisficing. We developed an answering behavior recording plug-in for LimeSurvey, an online questionnaire system used all over the world, and collected a large amount of data (from 5,692 people) in Japan. Then, a variety of features were examined and generated from answering behavior, and we constructed ML models to detect careless responses. We call this detection method the ML-ABS (ML-based answering behavior scale). Evaluation by cross-validation demonstrated that the detection rate for careless responses was 85.9%, which is much higher than the previous ML method. Among the various features we proposed, we found that reselecting the Likert scale and scrolling particularly contributed to the detection of careless responses.
