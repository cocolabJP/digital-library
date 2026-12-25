---
title: "BLESS: BLE based Street Sensing for People Counting and Flow Direction Estimation"
date: 2024-03-11 # 会議の日付（教員のサイト）
type: international
authors: Ippei Goto, Kentaro Ueda, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: "2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)"
detail: pp.76-81
location: Biarritz, France
conferences:
  - PerCom2024
keywords:
  - Bluetooth Low Energy
  - People Flow Estimation
  - Urban Environment Sensing
projects:
  - blece-breid
doi: "10.1109/PerComWorkshops59983.2024.10503219"
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Street_c_202403_goto_PerComWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240322212730/https://www.percom.org/
image: ../images/goto-blessmidousuji-percom2024.webp # 論文 3 ページ・図1 System overview diagram
bibtex: |
  @inproceedings{bib:goto_blessMidousuji_percom2024,
    author={Goto, Ippei and Ueda, Kentaro and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={BLESS: BLE based Street Sensing for People Counting and Flow Direction Estimation},
    booktitle={2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)},
    year={2024},
    pages={76--81},
    doi={10.1109/PerComWorkshops59983.2024.10503219},
    url={https://doi.org/10.1109/PerComWorkshops59983.2024.10503219}
  }
---

## Abstract

In urban planning and optimization of commercial facilities, pedestrian flow analysis is essential. Currently, camera-based pedestrian flow analysis methods are widely adopted, but this solutions suffers of high costs and privacy concerns. As a new approach to address these problems, numerous methods utilizing BLE (Bluetooth Low Energy) and Wi-Fi have been proposed. However, many previous studies have focused on the congestion level of spaces, with insufficient attention given to analyzing the direction of movement. In this study, we propose a pedestrian flow estimation method that considers movement direction (upward, downward) using two BLE sensors. In our proposed method, time-series data obtained from the two sensors is used to create differences between the data and perform clustering. The number of BLE addresses belonging to each cluster serve as features for estimating pedestrian flow. To evaluate the effectiveness of this method, experiments were conducted on streets in Osaka Prefecture, Japan. For one sample of the collected data (5 minutes), the average pedestrian flow was 75.5 people moving upward, 81.8 people moving downward, with a total flow of 157.2 people. Evaluating the proposed method in 5-minute increments showed that using the DTW metric for clustering, the upward, downward, and overall pedestrian flow could be estimated with an average absolute error of 18.6, 16.0, and 21.9, respectively.
