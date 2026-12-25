---
title: Movement Recognition via Channel-Activation-Wise sEMG Attention
date: 2023-06-06 # researchmap の公開日
type: preprint
authors: Jiaxuan Zhang, Yuki Matsuda, Manato Fujimoto, Hirohiko Suwa, Keiichi Yasumoto
venue: bioRxiv:2023.06.03.543591
detail: pp.1-11
keywords:
  - EMG
  - Activity Recognition
  - Deep Learning
doi: "10.1101/2023.06.03.543591"
pdf: https://www.biorxiv.org/content/10.1101/2023.06.03.543591v1.full.pdf
image: ../images/kakaya-semg-biorxiv2023.webp # 論文 1 ページ・図1 The key question in this work: what is the right information domain fo
bibtex: |
  @article{bib:kakaya_sEMG_bioRxiv2023,
    author={Zhang, Jiaxuan and Matsuda, Yuki and Fujimoto, Manato and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Movement Recognition via Channel-Activation-Wise sEMG Attention},
    journal={bioRxiv},
    number={2023.06.03.543591},
    year={2023},
    pages={1--11},
    doi={10.1101/2023.06.03.543591},
    url={https://doi.org/10.1101/2023.06.03.543591}
  }
---

## Abstract

Context: Surface electromyography (sEMG) signals contain rich information recorded from muscle movements and therefore reflect the user's intention. sEMG has seen dominant applications in reha-bilitation, clinical diagnosis as well as human engineering, etc. However, current feature extraction methods for sEMG signals have been seriously limited by its stochasticity, transiency, non-stationarity. Objective: Our objective is to combat the difficulties induced by the aforementioned downsides of sEMG and thereby extract representative features for various downstream movement recognition. Method: We propose a novel 3-axis view of sEMG features composed of temporal, spatial, and channel-wise summary. We leverage the state-of-the-art architecture Transformer to enforce efficient parallel search and to get rid of limitations imposed by previous work in gesture classification. Results: We compared the proposed method against existing methods on two Ninapro datasets consisting of data from both healthy people and amputees. Experimental results show the proposed method attains the state-of-the-art (SOTA) accuracy on both datasets. We further show that the proposed method enjoys strong generalization ability: a new SOTA is achieved by pretraining the model on a different dataset followed by fine-tuning it on the target dataset.
