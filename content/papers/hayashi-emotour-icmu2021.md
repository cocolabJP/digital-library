---
title: Multimodal Tourists' Emotion and Satisfaction Estimation Considering Weather Conditions and Analysis of Feature Importance
date: 2021-11-17 # 会議の日付（教員のサイト）
type: international
authors: Ryoya Hayashi, Yuki Matsuda, Manato Fujimoto, Hirohiko Suwa, Keiichi Yasumoto
venue: The 13th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '21)
detail: pp.145-150
location: Tokyo, Japan
conferences:
  - ICMU2021
keywords:
  - Tourism
  - Emotion Recognition
  - Tourist Satisfaction
  - Multimodal Sensing
projects:
  - emotour
doi: "10.23919/ICMU50196.2021.9638938"
pdf: https://yukimat.jp/data/pdf/paper/EmoTour_c_202110_hayashi_ICMU.pdf
links:
  - label: Conference
    url: http://www.icmu.org/icmu2021/
image: ../images/hayashi-emotour-icmu2021.webp # 論文 2 ページ・図1 Workﬂow to estimate tourists ’emotion and satisfaction
bibtex: |
  @inproceedings{bib:hayashi_EmoTour_icmu2021,
    author={Hayashi, Ryoya and Matsuda, Yuki and Fujimoto, Manato and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Multimodal Tourists' Emotion and Satisfaction Estimation Considering Weather Conditions and Analysis of Feature Importance},
    booktitle={The 13th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '21)},
    year={2021},
    pages={145--150},
    doi={10.23919/ICMU50196.2021.9638938}
  }
---

## Abstract

Smart tourism, which provides rich tourism support to tourists, is becoming increasingly common, but does not reflect the experiences of individual tourists. To provide richer tourism support, we have to recognize the psychological state of each tourist, such as emotions and satisfaction level. We previously reported that we could estimate the psychological states of tourists by measuring and analyzing their unconscious behaviors (head movements, body movements, facial expressions, and vocal expressions) during sightseeing. In this paper, we propose a new method using principal component analysis and support vector machine, which achieves higher performance than the previous method in estimating emotion and satisfaction. We evaluated the performance of the proposed method using the data of 46 participants. The result of the emotion estimation showed that the proposed method achieved unweighted average recall (UAR) of 69% compared to 51.3% for the previous method for the three-class classification task. The satisfaction level estimation achieved mean absolute error (MAE) of 1.008 for the proposed method compared to 1.033 for the previous method for a seven-level regression task. In addition, we developed a new model for estimating emotion and satisfaction considering weather conditions during sightseeing, assuming that the emotions and satisfaction of tourists are affected by the weather conditions. For the emotion estimation, UAR increased from 53.8% to 58.0% and for the satisfaction levels estimation, MAE decreased from 1.244 to 1.238 compared to the previous model for the data of 24 participants. We believe that considering weather conditions is effective in estimating tourists' emotion and satisfaction.
