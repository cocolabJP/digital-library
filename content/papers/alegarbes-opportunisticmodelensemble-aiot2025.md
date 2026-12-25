---
title: Opportunistic Model Ensembling for Decentralized Learning over Intermittent Edge Networks
date: 2025-12-03 # 会議の開催初日
type: international
authors: Brynx Junil Alegarbes, Victor Romero II, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT '25)
detail: pp.83-90
conferences:
  - AIoT2025
keywords:
  - Distributed Computing
  - Opportunistic Networks
organizations:
  - naist
doi: 10.1109/AIoT66900.2025.00023
pdf: https://cocolab.jp/publication/files/202512_AIoT_Alegarbes.pdf
image: ../images/alegarbes-opportunisticmodelensemble-aiot2025.webp
bibtex: |
  @inproceedings{bib:alegarbes_opportunisticModelEnsemble_AIoT2025,
    author={Alegarbes, Brynx Junil and Romero II, Victor and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={{Opportunistic Model Ensembling for Decentralized Learning over Intermittent Edge Networks}},
    booktitle={IEEE Annual Congress on Artificial Intelligence of Things (IEEE AIoT '25)},
    pages={83--90},
    year={2025},
    doi={10.1109/AIoT66900.2025.00023},
    url={https://doi.org/10.1109/AIoT66900.2025.00023}
  }
---

## Abstract

Reliable training and deployment of machine learning models in remote, resource-constrained environments is hindered by intermittent connectivity, limited computation, and decentralized data. These challenges limit the potential of applications like plant disease detection, where the ability of edge devices to collaboratively learn from local observations could greatly enhance agricultural resilience. We propose a simple yet efficient approach for decentralized model training that does not rely on continuous connectivity. Edge nodes train lightweight base models on local data and exchange them opportunistically during transient peer-to-peer encounters, enabling incremental refinement across diverse datasets. Rather than synchronized updates, the system ensembles these independently trained models to support robust predictions under sparse, asynchronous communication. Experiments show that our method achieves strong classification performance across varying levels of connectivity, heterogeneity, and node participation, offering a scalable solution for distributed learning in real-world agricultural and infrastructure-limited settings.
