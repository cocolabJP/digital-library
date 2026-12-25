---
title: "Differential Privacy and k-Anonymity for Pedestrian Image Data: Impact on Cross-Camera Person Re-Identification and Demographic Predictions"
date: 2025-10-13 # オンライン公開日（DOI情報）
type: journal
authors: Lucas Maris, Yuki Matsuda, Keiichi Yasumoto
venue: ACM Transactions on Cyber-Physical Systems (TCPS)
detail: Vol.9, Issue 4, Article-No.36, pp.1-31
keywords:
  - Urban Environment Sensing
  - Privacy
  - Differential Privacy
  - K-anonymity
  - Person Re-identification
  - Image Processing
  - Image Recognition
organizations:
  - naist
doi: 10.1145/3743680
pdf: https://cocolab.jp/publication/files/202510_TCPS_LucasMaris.pdf
image: ../images/lucas-diffprivcam-tcps2025.webp
bibtex: |
  @article{bib:lucas_DiffPrivCam_TCPS2025,
    author={Maris, Lucas and Matsuda, Yuki and Yasumoto, Keiichi},
    title={Differential Privacy and k-Anonymity for Pedestrian Image Data: Impact on Cross-Camera Person Re-Identification and Demographic Predictions},
    journal={Transactions on Cyber-Physical Systems (TCPS)},
    volume={9},
    number={4},
    year={2025},
    articleno={36},
    pages={1--31},
    url={https://doi.org/10.1145/3743680},
    doi={10.1145/3743680}
  }
---

## Abstract

Video cameras are prevalent in large cities but their use outside of public safety remains limited due to legitimate privacy concerns. Nevertheless, the rich information they can capture appears incredibly promising for large-scale smart city applications, as they can function as very powerful and versatile sensors. This ambivalence raises the question of whether such image data can be used in a privacy-responsible manner. Encryption-based solutions assume the end server can be trusted with keeping data safe; data leaks show us this assumption does not necessarily hold true. Traditional image obfuscation methods such as pixelization or blurring on the other hand fail to offer both sufficient privacy and utility. As such, privacy approaches that can provide privacy protection directly on the data itself while retaining practical utility are required. We here extend two such notions, differential privacy and k-anonymity, to image data, and extensively evaluate the resulting privacy-utility trade-off on cross-camera person re-identification and attribute recognition data. Our results show that our proposed approaches can significantly reduce the privacy-sensitivity of image data at source while retaining decent utility for vision-based smart city applications.
