---
title: Protecting Cross-camera Person Re-identification Data with Image Differential Privacy
date: 2024-06-29 # 会議の開催初日（DOI情報）
type: international
authors: Lucas Maris, Yuki Matsuda, Keiichi Yasumoto
venue: The 10th International Conference on Smart Computing (SmartComp '24, BITS '24)
detail: pp.386-391
conferences:
  - SmartComp2024
keywords:
  - Differential Privacy
  - Privacy
  - Person Re-identification
  - Image Processing
  - Smart City
organizations:
  - naist
doi: 10.1109/SMARTCOMP61445.2024.00086
pdf: https://cocolab.jp/publication/files/202406_SmartComp_Lucas.pdf
image: ../images/maris-imagedp-bits2024.webp # Fig. 6 Visual effect of image differential privacy
bibtex: |
  @inproceedings{bib:maris_ImageDP_BITS2024,
    author={Maris, Lucas and Matsuda, Yuki and Yasumoto, Keiichi},
    title={{Protecting Cross-camera Person Re-identification Data with Image Differential Privacy}},
    booktitle={The 10th International Conference on Smart Computing (SmartComp '24, BITS '24)},
    pages={386--391},
    year={2024},
    doi={10.1109/SMARTCOMP61445.2024.00086},
    url={https://doi.org/10.1109/SMARTCOMP61445.2024.00086}
  }
---

## Abstract

To achieve smart cities, leveraging data from cameras, which are often readily-installed IoT devices, can offer precious insights on the behavior of pedestrians and play a crucial role in designing and maintaining efficient transportation, appropriate infrastructure, or attractive tourism facilities. Such pedestrian flow data collection is often achieved through cross-camera person re-identification. This task is heavily privacy-invasive task by design, benefiting from rich visual data, which thus carries highly sensitive personal details about individuals. We here study how image data can be protected upfront, and introduce a novel image differential privacy mechanism leveraging both pixelization and color quantization for this purpose. Our extensive experiments show that through its random noise additions, our mechanism can obfuscate data more effectively than standard image obfuscation methods while retaining high utility for cross-camera re-identification, preserving reasonable re-identification metrics and demographic information even under low privacy budgets.
