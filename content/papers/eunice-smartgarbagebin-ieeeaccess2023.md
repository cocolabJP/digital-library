---
title: Garbage Content Estimation Using Internet of Things and Machine Learning
date: 2023-02 # DOI登録月（概算）
type: journal
authors: Eunice Likotiko, Yuki Matsuda, Keiichi Yasumoto
venue: IEEE Access
detail: Vol.11, pp.13000-13012
keywords:
  - Garbage
  - Garbage Content Estimation
organizations:
  - naist
doi: 10.1109/ACCESS.2023.3242547
pdf: https://yukimat.jp/data/pdf/paper/SmartGarbageBin_j_202302_eunice_IEEEAccess.pdf
image: ../images/eunice-smartgarbagebin-ieeeaccess2023.webp
bibtex: |
  @article{bib:eunice_SmartGarbageBin_ieeeAccess2023,
    author={Likotiko, Eunice and Matsuda, Yuki and Yasumoto, Keiichi},
    title={Garbage Content Estimation Using Internet of Things and Machine Learning},
    journal={IEEE Access},
    volume={11},
    pages={13000--13012},
    year={2023},
    url={https://doi.org/10.1109/ACCESS.2023.3242547},
    doi={10.1109/ACCESS.2023.3242547}
  }
---

## Abstract

Much garbage is produced daily in homes due to living activities, including cooking and eating. The garbage must be adequately managed for human well-being and environmental protection. Although the existing IoT-based smart garbage systems have gained high garbage classification accuracy, they still have a problem that they provide a small number of garbage categories, not enough for reasonable practices of household garbage separation. This study presents a new smart garbage bin system, SGBS, embedded with multiple sensors to solve the problem. We deployed temperature, humidity, and gas sensors to know the condition and identify the garbage content disposed of. Then, we introduce a new garbage content estimation method by training a machine learning model using daily collected fuse sensor readings combined with detailed household garbage contents annotations to perform garbage classification tasks. For evaluation, we deployed the designed SGBS in five households over one month. As a result, we confirmed that the leave-one-house cross-validation results showed an accuracy of 91% in 5 kitchen waste contents, also, 89% in 5 paper/softbox contents, and 85% in the 8 garbage categories for the classification tasks.
