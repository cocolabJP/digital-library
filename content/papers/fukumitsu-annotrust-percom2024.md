---
title: Detecting Careless Responses in Dataset Annotation using Screen Operation Logs
date: 2024-03-11 # 会議の日付（教員のサイト）
type: international
authors: Yoshinobu Fukumitsu, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: "2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)"
detail: pp.775-780
location: Biarritz, France
conferences:
  - PerCom2024
keywords:
  - Annotation
  - Crowdsourcing
  - Response Quality
  - Quality Assessment
projects:
  - annotrust-surveysense
doi: "10.1109/PerComWorkshops59983.2024.10502811"
pdf: https://yukimat.jp/data/pdf/paper/AnnoTrust_c_202403_fukumitsu_PerComWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20240322212730/https://www.percom.org/
image: ../images/fukumitsu-annotrust-percom2024.webp # 論文 2 ページ・図1 Description of the Proposed Method.
bibtex: |
  @inproceedings{bib:fukumitsu_AnnoTrust_percom2024,
    author={Fukumitsu, Yoshinobu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Detecting Careless Responses in Dataset Annotation using Screen Operation Logs},
    booktitle={2024 IEEE International Conference on Pervasive Computing and Communications Workshops and other Affiliated Events (PerCom '24)},
    year={2024},
    pages={775--780},
    doi={10.1109/PerComWorkshops59983.2024.10502811},
    url={https://doi.org/10.1109/PerComWorkshops59983.2024.10502811}
  }
---

## Abstract

Annotation tasks can be conducted through crowd- sourcing to gather training data for machine learning at a reduced cost. However, the quality of the data collected can vary significantly, with an issue of careless responses from workers who may rush through tasks to maximize their earnings. This study proposes a real-time method to detect such careless re- sponses during annotation tasks. This method leverages features like cursor movement and response times, captured from screen interactions during the task. In this paper, we evaluate the accuracy of the careless response estimation model that employs a machine learning approach and explore the significant features contributing to it. Through an experiment with 61 participants, we confirmed that a proposed method has shown performance with an accuracy of 0.738. We also found that the number of labels used, the average cursor movement, and the number of clicks per label assignment, are crucial features for this classification.
