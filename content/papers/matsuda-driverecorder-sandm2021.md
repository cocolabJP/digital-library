---
title: A Method for Detecting Street Parking Using Dashboard Camera Videos
date: 2021-01-15 # researchmap の年月日
type: journal
authors: Akihiro Matsuda, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: Sensors and Materials
detail: Vol.33, No.1, pp.17-34
keywords:
  - Image Processing
  - Image Recognition
  - Urban Environment Sensing
doi: "10.18494/SAM.2021.2998"
pdf: https://yukimat.jp/data/pdf/paper/DriveRecorder_j_202101_matsuda_SandM.pdf
links:
  - label: Sensors and Materials
    url: https://myukk.org/SM2017/article.php?ss=2998
image: ../images/matsuda-driverecorder-sandm2021.webp # 論文 11 ページ・図6 Confusion matrices of detection results for additional validation data
bibtex: |
  @article{bib:matsuda_driveRecorder_SAndM2021,
    author={Matsuda, Akihiro and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={A Method for Detecting Street Parking Using Dashboard Camera Videos},
    journal={Sensors and Materials},
    volume={33},
    number={1},
    year={2021},
    pages={17--34},
    doi={10.18494/SAM.2021.2998},
    url={https://myukk.org/SM2017/article.php?ss=2998}
  }
---

## Abstract

In recent years, street parking in prohibited areas has become a social problem, especially in urban and tourist areas. In addition, because street parking can cause traffic congestion and accidents, real-time detection is required. The detection of street parking has been previously implemented on the basis of comparisons of videos recorded by fixed-point cameras. However, this approach has a limited detection area and low accuracy. To overcome these problems, this study aims towards a real-time street parking detection system that uses dashboard camera videos. We propose a machine learning method based on the characteristics of on-street parked vehicles derived by transforming images into text. The object detection model YOLOv3 was used to analyze videos. We created a dataset based on the coordinate information of 1765 vehicles and the recording vehicle information. We also created a model using random forest and logistic regression algorithms and evaluated it using the holdout and stratified 5-fold validation methods. F-measure values of up to 92% and 89% were obtained for the two types of model, respectively. These results confirm the effectiveness of the proposed street parking detection method based on bounding boxes and recording vehicle data.
