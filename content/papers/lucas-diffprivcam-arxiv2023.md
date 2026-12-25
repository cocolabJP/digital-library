---
title: Differentially Private Cross-camera Person Re-identification
date: 2023-06-05 # researchmap の公開日
type: preprint
authors: Lucas Maris, Yuki Matsuda, Keiichi Yasumoto
venue: arXiv:2306.02765
detail: pp.1-7
keywords:
  - Differential Privacy
  - Privacy
  - Person Re-identification
  - Image Processing
doi: "10.48550/arXiv.2306.02765"
pdf: https://arxiv.org/pdf/2306.02765.pdf
image: ../images/lucas-diffprivcam-arxiv2023.webp # 論文 6 ページ・図3 Market1501 gender classification results, with varying b and c.
bibtex: |
  @article{bib:lucas_DiffPrivCam_arXiv2023,
    author={Maris, Lucas and Matsuda, Yuki and Yasumoto, Keiichi},
    title={Differentially Private Cross-camera Person Re-identification},
    journal={arXiv},
    number={2306.02765},
    year={2023},
    pages={1--7},
    doi={10.48550/arXiv.2306.02765},
    url={https://arxiv.org/abs/2306.02765}
  }
---

## Abstract

Camera-based person re-identification is a heavily privacy-invading task by design, benefiting from rich visual data to match together person representations across different cameras. This high-dimensional data can then easily be used for other, perhaps less desirable, applications. We here investigate the possibility of protecting such image data against uses outside of the intended re-identification task, and introduce a differential privacy mechanism leveraging both pixelisation and colour quantisation for this purpose. We show its ability to distort images in such a way that adverse task performances are significantly reduced, while retaining high re-identification performances.
