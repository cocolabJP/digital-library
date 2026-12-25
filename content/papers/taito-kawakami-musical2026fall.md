---
title: Call-Integrated Audio Stream Injection for Reliable Remote Pointing over Telephony Channels
date: 2026-11 # PDFファイル名の年月
type: international
status: in-press
authors: Taito Yoshimura, Yoshihiro Kawakami, Mayu Miyake, Taiga Tsuzuki, Yuki Matsuda
venue: 6th International Workshop on Mobile Ubiquitous Systems, Infrastructures, Communications and AppLications (MUSICAL '26 Fall)
detail: LNICST, Vol.730
conferences:
  - MobiQuitous2026
keywords:
  - Operation Support System
  - Trouble Shooting
  - Telephone of Things
projects:
  - tot
organizations:
  - kawakami
pdf: https://cocolab.jp/publication/files/202611_MUSICAL_Yoshimura.pdf
image: ../images/taito-kawakami-musical2026fall.webp
bibtex: |
  @inproceedings{bib:taito_Kawakami_MUSICAL2026Fall,
    author={Yoshimura, Taito and Kawakami, Yoshihiro and Miyake, Mayu and Tsuzuki, Taiga and Matsuda, Yuki},
    title={{Call-Integrated Audio Stream Injection for Reliable Remote Pointing over Telephony Channels}},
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

Remote industrial troubleshooting often relies on ordinary telephone calls, particularly at customer sites with limited internet connectivity. Our previous telephony-based remote pointing method transmits audible control signals during a call and decodes them on the customer side to activate LEDs or buzzers attached to machine components. However, when such signals are played externally and captured by the operator-side smartphone microphone, speech-oriented audio processing may attenuate or distort them. This paper presents call-integrated audio stream injection for remote pointing over telephony channels. A custom calling application generates audible control signals and mixes them directly into the outgoing call audio stream, bypassing the operator-side microphone while preserving the existing customer-side decoder and actuators. Preliminary experiments compared the proposed method with an acoustic-input baseline based on the operator-side input scheme of our previous system. Although each ID was transmitted only once per condition, the proposed method decoded all eight IDs at a signal tone duration of 75 ms in both quiet and simulated noisy environments. In contrast, the acoustic-input baseline decoded 5/8 and 4/8 IDs at the same tone duration, respectively. These results suggest that the proposed approach may improve transmission reliability without requiring customer-side video or broadband connectivity.
