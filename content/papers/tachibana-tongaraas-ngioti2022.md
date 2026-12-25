---
title: "Tongaraas: Tongs for Recognizing Littering Garbage with Active Acoustic Sensing"
date: 2022-11-07 # 会議の日付（教員のサイト）
type: international
authors: Koki Tachibana, Yuki Matsuda, Kaito Isobe, Daiki Mayumi, Takamasa Kikuchi, Hirohiko Suwa, Keiichi Yasumoto, Kazuya Murao
venue: The 12th International Conference on the Internet of Things (IoT '22)
detail: pp.224-230
location: Delft, Netherlands
conferences:
  - IoT2022
keywords:
  - Acoustic Signal Processing
  - Garbage
  - Littering Garbage
  - Garbage Content Estimation
projects:
  - tongar
doi: "10.1145/3567445.3571112"
pdf: https://yukimat.jp/data/pdf/paper/Tongaraas_c_202211_tachibana_NGIoTI.pdf
links:
  - label: Workshop
    url: https://easychair.org/cfp/ngioti-2022
  - label: Conference
    url: https://iot-conference.org/iot2022/
image: ../images/tachibana-tongaraas-ngioti2022.webp # 論文 5 ページ・図5 Photographs of litter used in the evaluation experiment (5 types, 20 o
bibtex: |
  @inproceedings{bib:tachibana_Tongaraas_NGIoTI2022,
    author={Tachibana, Koki and Matsuda, Yuki and Isobe, Kaito and Mayumi, Daiki and Kikuchi, Takamasa and Suwa, Hirohiko and Yasumoto, Keiichi and Murao, Kazuya},
    title={Tongaraas: Tongs for Recognizing Littering Garbage with Active Acoustic Sensing},
    booktitle={The 12th International Conference on the Internet of Things (IoT '22)},
    year={2022},
    pages={224--230},
    doi={10.1145/3567445.3571112}
  }
---

## Abstract

Littering has developed into a serious environmental problem. However, the actual situation of litter and the results of litter pickup activities are not organized as information. Therefore, the objective of this research is to grasp the distribution of the type and location of litter comprehensively. To achieve the objective of this research, we have proposed a method for recognizing litter using an acoustic sensor on a smartwatch worn on the wrist and a method for recognizing litter using a small camera mounted on tongs. However, in these studies, there were limitations in the range of litter type estimation, lack of recognition accuracy, and privacy issues. To solve the above problem, we propose a litter type recognition system, named Tongaraas, that combines active acoustic sensing with tongs. In the evaluation experiment, we built the litter type recognition model for six categories of litter. The evaluation results showed the models, which were trained with dataset collected by single person and three people, perform at F-value of 0.978 (SVM) and 0.849 (LightGBM), respectively. It suggests it is possible to estimate with common litter type recognition model, although there is a certain level of negative effects due to the individual difference.
