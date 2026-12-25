---
title: Micro Activity Recognition Using Multi-View 3D Point Clouds
date: 2024-03-11 # 会議の日付（教員のサイト）
type: international
authors: Yuki Mishima, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: "2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)"
detail: pp.453-456
location: Biarritz, France
conferences:
  - PerCom2024
keywords:
  - Activity Recognition
  - LiDAR
  - Smart Home
doi: "10.1109/PerComWorkshops59983.2024.10502723"
pdf: https://yukimat.jp/data/pdf/paper/MicroActivity_c_202403_mishima_PerComWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240322212730/https://www.percom.org/
  - label: IEEE Xplore
    url: https://doi.org/10.1109/PerComWorkshops59983.2024.10502723
image: ../images/mishima-microactivity-percom2024.webp # 論文 3 ページ・図1 Micro activity data collection system configuration diagram
bibtex: |
  @inproceedings{bib:mishima_microactivity_percom2024,
    author={Mishima, Yuki and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Micro Activity Recognition Using Multi-View 3D Point Clouds},
    booktitle={2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)},
    year={2024},
    pages={453--456},
    doi={10.1109/PerComWorkshops59983.2024.10502723},
    url={https://doi.org/10.1109/PerComWorkshops59983.2024.10502723}
  }
---

## Abstract

In recent years, aiming to support residents' daily lives and activities, research and development activities on indoor activity recognition have become increasingly active. However, existing methods of activity recognition still have challenges in- cluding (i) concerns about privacy infringement, (ii) the necessity of wearing sensors constantly, (iii) the need for regular battery charging, and (iv) the difficulty in recognizing certain activities. Additionally, the methods primarily focused on macro activities like cooking and cleaning. Still, it is believed that a more accurate application to life support requires recognition of more detailed activities known as micro activities, such as handling ingredients in cooking or cutting. In this paper, we propose a method for micro activity recognition using 3D point clouds as a solution to these issues. 3D point clouds represent objects as sets of 3D coordinates and are expected to offer lower privacy risks and higher accuracy compared to video images. The challenges to be addressed in the proposed method include defining the micro activities of interest and recognizing them from 3D point clouds. In the proposed method, micro activities are defined as single actions like ''cutting,'' ''holding,'' or ''placing'' that occur in cooking activities in typical households. We then apply a deep learning model called P4Transformer, which can classify time-series 3D point cloud input data obtained from multiple Azure Kinect devices installed in typical households, allowing for occlusion-tolerant micro activity recognition. We have collected a time-series 3D point cloud data for more than 40 sessions of cooking activities in five typical households, then evaluated the accuracy of the micro activity recognition model using Leave- One-Session-Out cross-validation. The results showed that the proposed method achieves an average recognition accuracy of 74.3%.
