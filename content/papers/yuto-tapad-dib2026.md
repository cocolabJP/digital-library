---
title: "TaPaD: An instance-level image dataset for tactile paving with deterioration annotations"
date: 2026-11 # PDFファイル名の年月
type: journal
authors: Yuto Matsuda, Yuki Matsuda
venue: Data in Brief
detail: Vol.69, Article No.113407, pp.1-18
keywords:
  - Participatory Sensing
  - Urban Environment Sensing
  - Accessibility
  - Cycle Sensing
  - Dataset
  - Visual Impairment
  - Tactile Paving
projects:
  - brailoop
doi: 10.1016/j.dib.2026.113407
pdf: https://cocolab.jp/publication/files/202611_DataInBrief_YutoMatsuda.pdf
image: ../images/yuto-tapad-dib2026.webp
bibtex: |
  @article{bib:yuto_TaPaD_DIB2026,
    author={Matsuda, Yuto and Matsuda, Yuki},
    title={{TaPaD: An instance-level image dataset for tactile paving with deterioration annotations}},
    journal={Data in Brief},
    volume={69},
    number={113407},
    year={2026},
    pages={1--18},
    url={https://doi.org/10.1016/j.dib.2026.113407},
    doi={10.1016/j.dib.2026.113407}
  }
---

## Abstract

Tactile paving provides navigational cues for people with visual impairments, but its surfaces can deteriorate through cracking, soiling, fading, heat deformation, and wear. This data article presents TaPaD, an instance-level road-surface image dataset for tactile-paving detection, block-type classification, and deterioration assessment. TaPaD contains 1,611 images captured with a bicycle-mounted compact camera and 3,192 images captured with smartphones. All bicycle images are annotated, comprising 6,506 tactile-paving instances. Of the smartphone images, 1,200 are annotated, comprising 13,962 instances; the remaining 1,992 images are released as unannotated images. Each annotated instance includes a bounding box, one block-type label (guiding or warning), and zero or more of five deterioration labels (cracked, dirty, faded, melting, and worn-out). Per-image metadata include image dimensions, timestamps, and GPS coordinates where available. The repository contains an annotation guideline and Python scripts for conversion to YOLO and multi-hot formats, while the dedicated TaPaT annotation tool is publicly available separately. Annotation agreement was assessed using 20 images independently annotated by four additional evaluators, with bounding-box count agreement, mean intersection over union, Jaccard index, and κ statistics reported. The dataset can be reused for object detection, multi-label classification, infrastructure inspection, and exploratory analysis of images collected under the two acquisition settings.
