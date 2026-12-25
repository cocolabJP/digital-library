---
title: Feasibility Analysis of sEMG Recognition via Channel-Wise Transformer
date: 2022-10-18 # 会議の日付（教員のサイト）
type: international
authors: Jiaxuan Zhang, Yuki Matsuda, Manato Fujimoto, Hirohiko Suwa, Keiichi Yasumoto
venue: IEEE 11th Global Conference on Consumer Electronics (GCCE '22)
detail: pp.105-106
location: Osaka, Japan
conferences:
  - GCCE2022
keywords:
  - EMG
  - Activity Recognition
  - Deep Learning
doi: "10.1109/GCCE56475.2022.10014071"
pdf: https://yukimat.jp/data/pdf/paper/EMG_c_202210_kakaya_GCCE.pdf
links:
  - label: Conference
    url: https://www.ieee-gcce.org/2022/
image: ../images/kakaya-semg-gcce2022.webp # 論文 2 ページ・図1 Proposal overview
bibtex: |
  @inproceedings{bib:kakaya_sEMG_GCCE2022,
    author={Zhang, Jiaxuan and Matsuda, Yuki and Fujimoto, Manato and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Feasibility Analysis of sEMG Recognition via Channel-Wise Transformer},
    booktitle={IEEE 11th Global Conference on Consumer Electronics (GCCE '22)},
    year={2022},
    pages={105--106},
    doi={10.1109/GCCE56475.2022.10014071}
  }
---

## Abstract

Surface Electromyography (sEMG) features as objective biomarkers have the potential to facilitate a refined diagnosis, appropriate treatment/rehabilitation, and measurements of Human-Computer Interfaces (HCI). Precisely recognizing the informative features in EMG data is a staple challenge due to its massive, noise-involved, and nonstationary nature. In this paper, we build a channel-wise method assembling the recent powerful Transformer model for recognizing muscle activation. The gesture classification benchmark is demonstrated for proof-of-concept by introducing Ninapro sEMG datasets with the 17 gestures recorded from 40 subjects. From experiment results, our proposed method achieves a competitive overall accuracy of 85.6% by leveraging the sole channel-Transformer.
