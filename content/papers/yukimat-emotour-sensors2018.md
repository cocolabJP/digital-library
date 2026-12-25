---
title: "EmoTour: Estimating Emotion and Satisfaction of Users Based on Behavioral Cues and Audiovisual Data"
date: 2018-11-15 # オンライン公開日（DOI情報）
type: journal
authors: Yuki Matsuda, Dmitrii Fedotov, Yuta Takahashi, Yutaka Arakawa, Keiichi Yasumoto, Wolfgang Minker
venue: Sensors
detail: Vol.18, No.11:3978, pp.1-19
keywords:
  - Image Processing
  - RGB Camera
  - Emotion Recognition
  - OpenFace
  - Multimodal Sensing
  - Smartphone Application
  - Tourism
  - Wearable Computing
  - Urban Environment Sensing
projects:
  - emotour
  - iopt
organizations:
  - naist
  - kyushu-university
  - dfki
doi: 10.3390/s18113978
pdf: https://yukimat.jp/data/pdf/paper/EmoTour_j_201811_yukimat_mdpiSensors.pdf
image: ../images/yukimat-emotour-sensors2018.webp
bibtex: |
  @article{bib:yukimat_emotour_sensors2018,
    author={Matsuda, Yuki and Fedotov, Dmitrii and Takahashi, Yuta and Arakawa, Yutaka and Yasumoto, Keiichi and Minker, Wolfgang},
    title={EmoTour: Estimating Emotion and Satisfaction of Users Based on Behavioral Cues and Audiovisual Data},
    journal={Sensors},
    volume={18},
    number={11},
    year={2018},
    pages={1--19},
    doi={10.3390/s18113978},
    url={http://www.mdpi.com/1424-8220/18/11/3978},
    issn={1424-8220},
    article-number={3978}
  }
---

## Abstract

With the spread of smart devices, people may obtain a variety of information on their surrounding environment thanks to sensing technologies. To design more context-aware systems, psychological user context (e.g., emotional status) is a substantial factor for providing useful information in an appropriate timing. As a typical use case that has a high demand for context awareness but is not tackled widely yet, we focus on the tourism domain. In this study, we aim to estimate the emotional status and satisfaction level of tourists during sightseeing by using unconscious and natural tourist actions. As tourist actions, behavioral cues (eye and head/body movement) and audiovisual data (facial/vocal expressions) were collected during sightseeing using an eye-gaze tracker, physical-activity sensors, and a smartphone. Then, we derived high-level features, e.g., head tilt and footsteps, from behavioral cues. We also used existing databases of emotionally rich interactions to train emotion-recognition models and apply them in a cross-corpus fashion to generate emotional-state prediction for the audiovisual data. Finally, the features from several modalities are fused to estimate the emotion of tourists during sightseeing. To evaluate our system, we conducted experiments with 22 tourists in two different touristic areas located in Germany and Japan. As a result, we confirmed the feasibility of estimating both the emotional status and satisfaction level of tourists. In addition, we found that effective features used for emotion and satisfaction estimation are different among tourists with different cultural backgrounds.
