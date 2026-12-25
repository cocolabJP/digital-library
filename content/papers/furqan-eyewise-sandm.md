---
title: Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use
date: 2026-09-09 # 発行日（DOI情報）
type: journal
authors: Muhammad Furqan Rasyid, Tomokazu Matsui, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: Sensors and Materials
detail: Vol.38, No.9(1), pp.5051-5070
keywords: []
organizations:
  - naist
collaborative: true
doi: 10.18494/SAM6137
pdf: https://sensors.myu-group.co.jp/sm_pdf/SM4610.pdf
image: ../images/furqan-eyewise-sandm.webp
bibtex: |
  @article{bib:furqan_eyewise_SandM,
    author={Furqan Rasyid, Muhammad and Matsui, Tomokazu and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={{Context-aware Adaptive Blink Monitoring and Feedback for Supporting Healthy Blinking during Screen Use}},
    journal={Sensors and Materials},
    volume={38},
    number={9(1)},
    year={2026},
    pages={5051--5070},
    url={https://doi.org/10.18494/SAM6137},
    doi={10.18494/SAM6137}
  }
---

## Abstract

Reduced spontaneous blinking during screen use contributes to eye discomfort and symptoms associated with digital eye strain. Although reminder-based applications attempt to address this behavior, most rely on fixed reminders that do not adapt to changes in blink patterns over time. This lack of personalization can lead to user fatigue, poor compliance, and excessive blinking. In this paper, we present EyeWise 1.1, a lightweight, real-time feedback system that uses webcam-based eye aspect ratio (EAR) detection, a 60 s sliding window to estimate blink rate, and an adaptive reminder engine that delivers cues only when blinking falls outside the target range of 15–30 blinks per minute (BPM). To reduce repeated interruptions during stable periods, the reminder engine incorporates randomized exponential backoff. The system further includes a configurable, nudge-based interface designed to remain understandable briefly while minimizing distraction during ongoing work. We evaluated EyeWise 1.1 in a controlled laboratory study with 15 participants across three conditions: baseline (no feedback), fixed reminders, and adaptive reminders (EyeWise 1.1). Blink activity was segmented into 105 fixed windows (seven per participant) to examine within-session blink-rate distributions; participant-level summaries were then used for statistical testing to account for within-participant dependence. Results indicated that the adaptive condition improved blink behavior relative to baseline by reducing time spent in low-blink-rate periods and maintaining blink rates within the predefined range. Compared with fixed reminders, the adaptive condition showed comparable blink-rate outcomes while appearing less likely to push blink rates above the upper threshold. In post-study questionnaires administered to the adaptive condition, participants reported high satisfaction (M = 4.4), ease of use (M = 4.0), and perceived effectiveness (M = 4.6). Overall, these findings suggest that blink-sensitive adaptive feedback is a promising approach for supporting healthier blinking during routine screen use and can provide a positive user experience.
