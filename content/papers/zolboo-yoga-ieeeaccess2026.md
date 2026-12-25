---
title: "CoRF-Yoga: Cross-modal Contrastive Learning for Robust, Feasible Yoga Pose Recognition"
date: 2026-07 # PDFファイル名の年月
type: journal
authors: Zolboo Damiran, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: IEEE Access
detail: Vol.14, pp.102577-102599
keywords:
  - Contrastive Learning
  - Sports
  - Activity Recognition
organizations:
  - naist
collaborative: true
doi: 10.1109/ACCESS.2026.3708195
pdf: https://cocolab.jp/publication/files/202607_IEEEAccess_Zolboo.pdf
image: ../images/zolboo-yoga-ieeeaccess2026.webp
bibtex: |
  @article{bib:zolboo_yoga_ieeeAccess2026,
    author={Damiran, Zolboo and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={{CoRF-Yoga: Cross-modal Contrastive Learning for Robust, Feasible Yoga Pose Recognition}},
    journal={IEEE Access},
    volume={14},
    year={2026},
    pages={102577--102599},
    url={https://doi.org/10.1109/ACCESS.2026.3708195},
    doi={10.1109/ACCESS.2026.3708195}
  }
---

## Abstract

Recognizing yoga poses in real-world environments is challenging due to sensor-dependent noise, execution variability, and the high cost of large-scale manual annotation, which limits the scalability of existing supervised approaches. Prior works have predominantly relied on single-modality inputs and adopted either fully supervised or self-supervised contrastive learning paradigms. Fully supervised methods typically degrade when labeled data are scarce, while self-supervised contrastive approaches, although label-free, often struggle to learn sufficiently discriminative representations for fine-grained pose recognition. These limitations motivate supervised contrastive learning in a cross-modal setting to better exploit complementary information across modalities under practical sensing constraints. This paper presents CoRF-Yoga, a cross-modal contrastive learning framework for robust and label-efficient multimodal yoga pose recognition. CoRF-Yoga adopts a two-stage design consisting of contrastive pretraining to align RGB visual appearance and skeletal motion representations in a shared latent space, followed by frozenencoder downstream classification with a lightweight MLP head. The framework supports both supervised contrastive learning (SCL) and self-supervised contrastive learning (Self-SCL) within the same architecture, enabling a controlled comparison of supervision levels. We evaluate CoRF-Yoga on DSZ-Yoga, a precisely synchronized RGB–motion dataset collected from six participants performing the Sun Salutation B sequence and consolidated into nine canonical yoga poses. Experiments across RGB-only, Motion-only, and RGB+Motion fusion settings demonstrate that contrastive pretraining substantially improves downstream recognition performance and cross-modal representation alignment. In particular, SCL achieves 99.61% accuracy for RGB+Motion fusion using only 25% labeled data under the LOSO protocol. In contrast, Self-SCL attains 66.10% fusion accuracy, indicating limitations of label-free contrastive pretraining for fine-grained pose recognition in this setting. These results demonstrate the importance of supervised contrastive learning for robust and label-efficient multimodal yoga pose recognition, while showing that cross-modal contrastive learning provides a practical foundation for efficient inference-time deployment in terms of latency and memory usage.
