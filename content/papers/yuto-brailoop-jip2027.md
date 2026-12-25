---
title: "BraiLoop: Cyclist-Participatory Sensing for Detecting and Classifying Tactile Paving"
date: "2027"
fiscalYear: 2026 # 研究室サイトの分類に合わせた。刊行月が決まったら date に月まで書き、この行を消す
type: journal
status: in-press
authors: Yuto Matsuda, Yuki Matsuda
venue: Journal of Information Processing
keywords:
  - Participatory Sensing
  - Cycle Sensing
  - Tactile Paving
  - Visual Impairment
  - Accessibility
  - Image Recognition
projects:
  - brailoop
bibtex: |
  @article{bib:yuto_BraiLoop_JIP2027,
    author={Matsuda, Yuto and Matsuda, Yuki},
    title={{BraiLoop: Cyclist-Participatory Sensing for Detecting and Classifying Tactile Paving}},
    journal={Journal of Information Processing},
    year={2027},
    note={In press}
  }
---

## Abstract

BraiLoop uses images and location data collected during everyday bicycle trips to document tactile paving. A YOLO11 detector locates the paving, and a ResNet18 classifier distinguishes guiding from warning blocks. With 1,473 training images, weighted boxes fusion yielded the highest mAP50 (0.938). The classifier reached a macro F1 of 0.959 on crops taken from ground-truth boxes. The evaluation covers detection and type classification. Assessing deterioration remains a separate task.
