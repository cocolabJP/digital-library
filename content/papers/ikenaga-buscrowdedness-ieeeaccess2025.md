---
title: Using BLE Signals to Estimate Objective and Subjective Crowdedness Levels on Fixed-route Buses
date: 2025-04 # PDFファイル名の年月
type: journal
authors: Takumi Ikenaga, Yuki Matsuda, Ippei Goto, Kentaro Ueda, Hirohiko Suwa, Keiichi Yasumoto
venue: IEEE Access
detail: Vol.13, pp.67488-67499
keywords:
  - Urban Environment Sensing
  - Crowdedness Estimation
  - Bluetooth Low Energy
  - Public Transportation
  - IoT
  - Sensor Network
projects:
  - blece-breid
doi: 10.1109/ACCESS.2025.3558988
pdf: https://cocolab.jp/publication/files/202504_IEEEAccess_Ikenaga.pdf
image: ../images/ikenaga-buscrowdedness-ieeeaccess2025.webp
bibtex: |
  @article{bib:ikenaga_busCrowdedness_ieeeAccess2025,
    author={Ikenaga, Takumi and Matsuda, Yuki and Goto, Ippei and Ueda, Kentaro and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Using BLE Signals to Estimate Objective and Subjective Crowdedness Levels on Fixed-route Buses},
    journal={IEEE Access},
    volume={13},
    year={2025},
    pages={67488--67499},
    url={https://doi.org/10.1109/ACCESS.2025.3558988},
    doi={10.1109/ACCESS.2025.3558988}
  }
---

## Abstract

Accurately estimating the crowdedness inside a fixed-route bus is essential for improving transportation system efficiency and enhancing passenger comfort. While methods using cameras or sensors installed at bus entrances to count passengers have been proposed, these methods present challenges in terms of passenger privacy, installation costs, and placement. These approaches typically use the number of passengers as an objective indicator to evaluate crowdedness. However, even with the same number of passengers, the subjective crowdedness level experienced by each passenger can vary. Thus, it is important to estimate the objective crowdedness and the subjective crowdedness level perceived by bus passengers. In this study, we developed a method for estimating objective and subjective crowdedness levels using only Bluetooth Low Energy (BLE) information collected by the existing bus location tracking system installed in fixed-route buses to reduce privacy and installation costs. Specifically, Bluetooth device (BD) addresses obtained from BLE scans are filtered based on occurrence frequency and average RSSI to distinguish between passenger and surrounding BD addresses. The number of passenger BD addresses, along with their differences and rates of change, are used as features to estimate the number of passengers and the subjective crowdedness level using machine learning models. An experiment to evaluate the BLE method produced an accuracy of 0.653 for the objective crowdedness level (number of passengers) and 0.513 for the subjective crowdedness level, indicating that BLE signal information can capture the general trend of objective and subjective crowdedness.
