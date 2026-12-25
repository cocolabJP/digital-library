---
title: Towards Real-Time Contextual Touristic Emotion and Satisfaction Estimation with Wearable Devices
date: 2019-03-12 # 会議の日付（教員のサイト）
type: international
authors: Dmitrii Fedotov, Yuki Matsuda, Yuta Takahashi, Yutaka Arakawa, Keiichi Yasumoto, Wolfgang Minker
venue: "2019 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '19, Demo)"
detail: pp.358-360
location: Kyoto, Japan
conferences:
  - PerCom2019
keywords:
  - Tourism
  - Emotion Recognition
  - Tourist Satisfaction
  - Wearable Computing
projects:
  - emotour
doi: "10.1109/PERCOMW.2019.8730864"
pdf: https://yukimat.jp/data/pdf/paper/EmoTour_c_201903_dmitrii_percomDemo.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20190418043519/http://www.percom.org/Previous/ST2019/
awards:
  - name: Best Demonstration Award
    date: 2019-03
    event: PerCom2019
    recipients: Dmitrii Fedotov, Yuki Matsuda, Yuta Takahashi, Yutaka Arakawa, Keiichi Yasumoto, Wolfgang Minker
image: ../images/dmitrii-tourism-percomdemo2019.webp # 論文 3 ページ・図2 Workﬂow to estimate tourist emotional status and satisfaction level.
bibtex: |
  @inproceedings{bib:dmitrii_tourism_percomdemo2019,
    author={Fedotov, Dmitrii and Matsuda, Yuki and Takahashi, Yuta and Arakawa, Yutaka and Yasumoto, Keiichi and Minker, Wolfgang},
    title={Towards Real-Time Contextual Touristic Emotion and Satisfaction Estimation with Wearable Devices},
    booktitle={2019 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '19)},
    year={2019},
    pages={358--360},
    doi={10.1109/PERCOMW.2019.8730864}
  }
---

## Abstract

Following the technical progress and growing touristic market, demand on guidance systems is constantly increasing. Current systems are not personalized, they usually provide only a general information on sightseeing spot and do not concern about the tourist's perception of it. To design more adjustable and context-aware system, we focus on collecting and estimating emotions and satisfaction level, those tourists experience during the sightseeing tour. We reducing changes in their behaviour by collecting two types of information: conscious (short videos with impressions) and unconscious (behavioural pattern recorded with wearable devices) continuously during the whole tour. We have conducted experiments and collected initial data to build the prototype system. For each sight of the tour, participants provided an emotion and satisfaction labels. We use them to train unimodal neural network based models, fuse them together and get the final prediction for each recording. As tourist himself is the only source of labels for such system, we introduce an approach of post-experimental label correction, based on paired comparison. Such system built together allows us to use different modalities or their combination to perform real-time tourist emotion recognition and satisfaction estimation in-the-wild, bringing touristic guidance systems to the new level.
