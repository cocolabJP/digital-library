---
title: "Smart garbage bin: Garbage growth behavior prediction"
date: 2020-11-11 # researchmap の年月日
type: domestic
authors: Eunice Likotiko, Yuki Matsuda, Keiichi Yasumoto
venue: 第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）
detail: pp.27-33
location: 静岡県伊東市
conferences:
  - DPSWS2020
keywords:
  - Garbage
  - Smart Home
  - IoT
pdf: https://yukimat.jp/data/pdf/paper/SmartGarbageBin_c_202011_eunice_DPSWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20201110121739/https://www.dpsws.org/2020/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00207505/
image: ../images/eunice-smartgarbagebin-dpsws2020.webp # 論文 3 ページ・図3 Smart garbage bin overview
bibtex: |
  @inproceedings{bib:eunice_SmartGarbageBin_dpsws2020,
    author={Likotiko, Eunice and Matsuda, Yuki and Yasumoto, Keiichi},
    title={Smart garbage bin: Garbage growth behavior prediction},
    booktitle={第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）},
    year={2020},
    pages={27--33}
  }
---

## Abstract

Presently in the heart of many major cities globally, there exist several smart garbage systems based on the Internet of things (IoT). Likewise, there are different traditional garbage management systems at levels of cities and municipals with fixed collection schedules. However, to learn garbage growth behavior in a single house level at different times and predicting future amounts for the next collection schedule is paramount. Therefore, in this study, we design and develop a smart garbage bin embedded with ToF (time of flight), DHT22 (temperature and humidity), and load cell sensors and Wi-Fi interface. With the prototype of the garbage bin, we conducted a preliminary deployment of a customized smart garbage bin in a student laboratory. Using a Wi-Fi gateway data were sent into a ThingSpeak cloud platform, thus enhancing the smart bin system's ubiquity. A machine learning method for continuous-time series forecasting ARIMA with a fixed forecast slide window size of 2-4-7 days on the split training size was applied in learning the garbage growth and predicting future garbage behavior. The ARIMA model was evaluated based on the performance measurement values of average mean absolute error and standard deviation. Training the model with N=20 number of observations given with the 4-window size provided the average mean absolute of 5.17 cm and the standard deviation of 0.33 cm, thus was considered the best accuracy on the garbage growth prediction. The ARIMA model found to be suitable for predicting future garbage growth behavior; therefore, enhancing flexibility in the garbage collection schedule and the frequency of changing garbage bags in the smart bin.
