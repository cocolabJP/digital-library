---
title: "CLEG: Classifying Listener Expertise Through Gaze Patterns During Classical Music Perception"
date: 2026-10-11 # 発行日（DOI情報）
type: international
authors: Ko Watanabe, Yuki Matsuda, Rinko Hayakawa
venue: Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion '26)
detail: pp.158-162
conferences:
  - UbiComp2026
keywords:
  - Eye Tracking
  - Gaze Tracking
  - Education
doi: 10.1145/3798063.3837164
pdf: https://cocolab.jp/publication/files/202610_UbiComp_KoWatanabe.pdf
image: ../images/ko-cleg-ubicomp2026poster.webp
bibtex: |
  @article{bib:ko_CLEG_UbiComp2026Poster,
    author={Watanabe, Ko and Matsuda, Yuki and Hayakawa, Rinko},
    title={{CLEG: Classifying Listener Expertise Through Gaze Patterns During Classical Music Perception}},
    booktitle={Companion of the 2026 ACM International Joint Conference on Pervasive and Ubiquitous Computing (UbiComp Companion '26)},
    pages={158--162},
    year={2026},
    doi={10.1145/3798063.3837164},
    url={https://doi.org/10.1145/3798063.3837164}
  }
---

## Abstract

Music education research has largely assessed performers, while listener expertise remains difficult to evaluate objectively without intrusive questionnaires or laboratory-grade sensing. We present CLEG, a system that estimates classical-music listening expertise from RGB-camera-based gaze behavior and explains the cues behind each prediction. From 22 listeners (13 experienced and 9 novice), sliding-window gaze features enabled a Random Forest classifier to separate experienced from novice listeners with an F1 Score of 0.670 at the window level and 0.747 with per-participant majority voting under leave-one-participant-out cross-validation (LOPOCV). SHAP analysis identified maximum fixation duration as the leading cue, suggesting that expertise leaves a recoverable and interpretable signal in commodity-camera gaze data. These results point toward scalable listener-side assessment that can complement performer-focused evaluation in music education.
