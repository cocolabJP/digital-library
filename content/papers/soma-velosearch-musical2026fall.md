---
title: Mobile Microphone-Based Sound Source Detection and Localization across Diverse Acoustic Scenes
date: 2026-11 # PDFファイル名の年月
type: international
status: in-press
authors: Soma Sugioka, Yuki Matsuda
venue: 6th International Workshop on Mobile Ubiquitous Systems, Infrastructures, Communications and AppLications (MUSICAL '26 Fall)
detail: LNICST, Vol.730
conferences:
  - MobiQuitous2026
keywords:
  - Acoustic Signal Processing
  - 3D Printer
  - Smartphone Application
  - Smart City
pdf: https://cocolab.jp/publication/files/202611_MUSICAL_Sugioka.pdf
image: ../images/soma-velosearch-musical2026fall.webp
bibtex: |
  @inproceedings{bib:soma_VeloSearch_MUSICAL2026Fall,
    author={Sugioka, Soma and Matsuda, Yuki},
    title={{Mobile Microphone-Based Sound Source Detection and Localization across Diverse Acoustic Scenes}},
    booktitle={6th International Workshop on Mobile Ubiquitous Systems, Infrastructures, Communications and AppLications (MUSICAL '26 Fall)},
    series={Lecture Notes of the Institute for Computer Sciences, Social Informatics and Telecommunications Engineering},
    volume={730},
    year={2027},
    note={To appear},
    doi={},
    url={}
  }
---

## Abstract

This study investigates beep detection and eight-direction sound source localization using only the built-in microphones of an iPhone 12 Pro. The system combines Goertzel-based detection of a 440Hz beep with a residual-dense localization model using left and right Log-Mel spectrograms, inter-channel phase difference, and inter-channel level difference. Direction-labeled simulated audio was generated from measured device-related transfer functions, and a real-recording dataset containing 800 samples from ten acoustic scenes was constructed. Standard real-recording and take-split evaluations achieved accuracies of 97.50% and 98.33%, respectively, whereas leave-one-scene-out evaluation yielded a mean accuracy of 34.25%, indicating limited generalization to unseen scenes. In an on-device test, all 160 reference beeps were detected, but exact localization accuracy and accuracy within 45 degrees under the original 1.5m condition were 10.00% and 36.25%, respectively. These results demonstrate controlled-condition detection feasibility while identifying unseen-scene generalization and localization under the original 1.5m condition as the principal remaining challenges.
