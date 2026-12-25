---
title: Movement Recognition via Channel-Activation-Wise sEMG Attention
date: 2023-10 # 発行日（DOI情報）
type: journal
authors: Jiaxuan Zhang, Yuki Matsuda, Manato Fujimoto, Hirohiko Suwa, Keiichi Yasumoto
venue: Methods
detail: Vol.218, pp.39-47
keywords:
  - EMG
  - Activity Recognition
doi: 10.1016/j.ymeth.2023.06.011
pdf: https://www.sciencedirect.com/science/article/pii/S1046202323001093/pdfft?md5=70aad5b254e74e9f0a756b1c3a4da250&pid=1-s2.0-S1046202323001093-main.pdf
image: ../images/kakaya-semg-methods2023.webp
bibtex: |
  @article{bib:kakaya_sEMG_methods2023,
    author={Zhang, Jiaxuan and Matsuda, Yuki and Fujimoto, Manato and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Movement Recognition via Channel-Activation-Wise sEMG Attention},
    journal={Methods},
    volume={218},
    pages={39--47},
    year={2023},
    url={https://doi.org/10.1016/j.ymeth.2023.06.011},
    doi={10.1016/j.ymeth.2023.06.011}
  }
---

## Abstract

Context: Surface electromyography (sEMG) signals contain rich information recorded from muscle movements and therefore reflect the user's intention. sEMG has seen dominant applications in rehabilitation, clinical diagnosis as well as human engineering, etc. However, current feature extraction methods for sEMG signals have been seriously limited by their stochasticity, transiency, and non-stationarity.

Objective: Our objective is to combat the difficulties induced by the aforementioned downsides of sEMG and thereby extract representative features for various downstream movement recognition.

Method: We propose a novel 3-axis view of sEMG features composed of temporal, spatial, and channel-wise summary. We leverage the state-of-the-art architecture Transformer to enforce efficient parallel search and to get rid of limitations imposed by previous work in gesture classification. The transformer model is designed on top of an attention-based module, which allows for the extraction of global contextual relevance among channels and the use of this relevance for sEMG recognition.

Results: We compared the proposed method against existing methods on two Ninapro datasets consisting of data from both healthy people and amputees. Experimental results show the proposed method attains the state-of-the-art (SOTA) accuracy on both datasets. We further show that the proposed method enjoys strong generalization ability: a new SOTA is achieved by pretraining the model on a different dataset followed by fine-tuning it on the target dataset.
