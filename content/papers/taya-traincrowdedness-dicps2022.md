---
title: Estimating Congestion in Train Cars by Using BLE Signals
date: 2022-05-03 # 会議の日付（教員のサイト）
type: international
authors: Eigo Taya, Yuji Kanamitsu, Koki Tachibana, Yugo Nakamura, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: The 2nd Workshop on Data-Driven and Intelligent Cyber-Physical Systems for Smart Cities (DI-CPS '22)
detail: pp.1-7
location: Milan, Italy
conferences:
  - DI-CPS2022
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
projects:
  - blece-breid
doi: "10.1109/DI-CPS56137.2022.00007"
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Train_c_202205_taya_DICPS.pdf
links:
  - label: Conference
    url: https://di-cps22.github.io/
image: ../images/taya-traincrowdedness-dicps2022.webp # 論文 3 ページ・図1 System sensing device.
bibtex: |
  @inproceedings{bib:taya_trainCrowdedness_DICPS2022,
    author={Taya, Eigo and Kanamitsu, Yuji and Tachibana, Koki and Nakamura, Yugo and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Estimating Congestion in Train Cars by Using BLE Signals},
    booktitle={The 2nd Workshop on Data-Driven and Intelligent Cyber-Physical Systems for Smart Cities (DI-CPS '22)},
    year={2022},
    pages={1--7},
    doi={10.1109/DI-CPS56137.2022.00007}
  }
---

## Abstract

In many of the world's major cities, commuter trains provide vital transportation support and thus play an essential role in our daily lives. Therefore, it has become necessary to estimate the degree of congestion in each train car, both to improve passenger comfort levels and, more recently, to prevent worsening the COVID-19 pandemic infection rate. However, it is difficult to estimate the degree of congestion within a train without violating passenger privacy. The same issues are true for busses, which is noteworthy because we have previously developed and evaluated a system that can estimate the degree of congestion within a bus while protecting passenger privacy by using Bluetooth Low Energy (BLE) signals. In this paper, we report on our efforts to extend that system to railway use, which were conducted on actual trains in cooperation with Kintetsu Railway Co., Ltd. During this trial, we collected BLE signals and used the data to estimate congestion levels in each car using an ML regression model. The results show that the mean absolute error (MAE) and the mean absolute percentage error (MAPE) could be estimated at accuracy levels of 5.56 and 0.27, respectively.
