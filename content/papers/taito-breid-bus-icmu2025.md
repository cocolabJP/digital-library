---
title: "Origin-Destination Estimation for Route Buses Using BLE Advertising Packets: a Case Study on Two Real-World Routes"
date: 2025-09-10 # 会議の開催初日
type: international
authors: Taito Yoshimura, Kotaro Hayashi, Ismail Arai, Yuki Matsuda
venue: The 15th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '25)
detail: pp.1-6
conferences:
  - ICMU2025
keywords:
  - Urban Environment Sensing
  - Crowdedness Estimation
  - Bluetooth Low Energy
  - Public Transportation
  - Person Re-identification
  - Origin-Destination Estimation
  - People Flow Estimation
  - Sensor Network
projects:
  - blece-breid
organizations:
  - naist
collaborative: true
doi: 10.23919/ICMU65253.2025.11219133
pdf: https://cocolab.jp/publication/files/202509_ICMU_Yoshimura.pdf
awards:
  - name: Best Student Paper Award
    date: 2025-09-12
    event: ICMU2025
    recipients: Taito Yoshimura, Kotaro Hayashi, Ismail Arai, Yuki Matsuda
    url: https://www.icmu.org/icmu2025/?awards
image: ../images/taito-breid-bus-icmu2025.webp
bibtex: |
  @inproceedings{bib:taito_BReID-Bus_ICMU2025,
    author={Yoshimura, Taito and Hayashi, Kotaro and Arai, Ismail and Matsuda, Yuki},
    title={Origin-Destination Estimation for Route Buses Using BLE Advertising Packets: a Case Study on Two Real-World Routes},
    booktitle={The 15th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '25)},
    pages={1--6},
    year={2025},
    doi={10.23919/ICMU65253.2025.11219133},
    url={https://doi.org/10.23919/ICMU65253.2025.11219133}
  }
---

## Abstract

In recent years, regional bus operations have faced critical challenges including declining ridership and driver shortages. To address these issues and develop efficient operational plans, collecting Origin-Destination (OD) data is essential. However, conventional OD data collection methods are constrained by labor costs and time limitations, while IC card-based approaches miss flat-rate users and cash-paying passengers. Additionally, the introduction of facial recognition cameras raises social acceptability concerns due to surveillance implications. To address these challenges, this study focuses on using Bluetooth Low Energy (BLE) advertising packets emitted by passengers’ mobile devices. However, modern devices periodically and randomly change their BLE MAC addresses, making continuous tracking difficult throughout a trip. To overcome this, we propose a bus OD data estimation method that applies MAC address carry-over technique. This approach exploits the asynchronous nature of MAC address changes and the embedded information in packets to enable continuous tracking. To evaluate the effectiveness of the proposed method, we conducted field experiments on two different operational bus routes. The results demonstrate that the proposed method can estimate OD data with an average precision of 70% (max: 100%, min: 53%) and an average recall of 34% (max: 59%, min: 15%).

## Related Media

![](../images/taito-breid-bus-icmu2025-2.webp)
