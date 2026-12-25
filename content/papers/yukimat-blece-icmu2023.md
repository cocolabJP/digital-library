---
title: "BLECE: BLE-Based Crowdedness Estimation Method for Restaurants and Public Facilities"
date: 2023-11-29 # 会議の日付（教員のサイト）
type: international
authors: Yuki Matsuda, Kentaro Ueda, Eigo Taya, Hirohiko Suwa, Keiichi Yasumoto
venue: The 14th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '23)
detail: pp.1-6
location: Kyoto, Japan
conferences:
  - ICMU2023
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Urban Environment Sensing
  - Sensor Network
projects:
  - blece-breid
doi: "10.23919/ICMU58504.2023.10412158"
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Room_c_202311_yukimat_ICMU.pdf
links:
  - label: Conference
    url: https://www.icmu.org/icmu2023/
image: ../images/yukimat-blece-icmu2023.webp # 論文 4 ページ・図3 Installation example of surveillance camera
bibtex: |
  @inproceedings{bib:yukimat_blece_icmu2023,
    author={Matsuda, Yuki and Ueda, Kentaro and Taya, Eigo and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={BLECE: BLE-Based Crowdedness Estimation Method for Restaurants and Public Facilities},
    booktitle={The 14th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '23)},
    year={2023},
    pages={1--6},
    doi={10.23919/ICMU58504.2023.10412158},
    url={https://doi.org/10.23919/ICMU58504.2023.10412158}
  }
---

## Abstract

The crowdedness in various places in the city, such as public transportation, restaurants, and public facilities, is high-demand information for not only general people but also municipalities and companies. However, it is not easy to acquire comprehensive data because existing services of crowdedness measurement separately collect and provide data in different ways, although there are many services. This study aims to establish the universal method of crowdedness estimation, which is robust to various environments, by scanning BLE (Bluetooth Low Energy) signals emitted from mobile devices owned by general people. In this paper, we focus on restaurants and public facilities with different types, conditions, and sizes and propose a method of crowdedness estimation by fusing data obtained from other numbers of BLE scanners depending on each space. As a result, we confirmed that models trained with the same feature set for each space show a practical performance. Additionally, we explore the technical challenges when implementing the system in a new space through detailed analysis.
