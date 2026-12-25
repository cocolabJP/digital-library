---
title: "A Method for Detecting Street Parking Using Dashboard Camera Videos on an Edge Device: Demo Abstract"
date: 2020-11-16 # 会議の日付（教員のサイト）
type: international
authors: Akihiro Matsuda, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: The 18th ACM Conference on Embedded Networked Sensor Systems (SenSys '20)
detail: pp.585-586
location: Online
conferences:
  - SenSys2020
keywords:
  - Image Recognition
  - Edge AI
  - Urban Environment Sensing
doi: "10.1145/3384419.3430464"
pdf: https://yukimat.jp/data/pdf/paper/DriveRecorder_c_202011_matsuda_SenSysDemo.pdf
links:
  - label: Conference (SenSys '20)
    url: http://sensys.acm.org/2020/
image: ../images/matsuda-driverecorder-sensys2020.webp # 論文 2 ページ・図1 System Architecture
bibtex: |
  @inproceedings{bib:matsuda_driveRecorder_sensys2020,
    author={Matsuda, Akihiro and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={A Method for Detecting Street Parking Using Dashboard Camera Videos on an Edge Device: Demo Abstract},
    booktitle={The 18th ACM Conference on Embedded Networked Sensor Systems (SenSys '20)},
    year={2020},
    pages={585--586},
    doi={10.1145/3384419.3430464}
  }
---

## Abstract

Street parking in prohibited areas has become a social problem, especially in urban and tourist areas. In addition, because street parking can cause traffic congestion and accidents, real-time detection is required. The detection of street parking has been previously implemented on the basis of comparisons of videos recorded by fixed-point cameras. However, this approach has a limited detection area and low accuracy. In this demonstration, we present a system that recognizes street parking in real-time using a model trained by dashboard camera videos, which are widely used. The trained model was constructed by collecting data on 1,765 vehicles from dashboard camera videos. We use the Jetson TX2 as an edge device for vehicle recognition and processing. We create and demonstrate a dashboard camera device by attaching a camera and sensor module to the Jetson TX2.
