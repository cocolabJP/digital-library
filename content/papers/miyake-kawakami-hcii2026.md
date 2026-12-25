---
title: "Remote Pointing over Telephony Channels: Audible-Sound Communication for Situated Industrial Support"
date: 2026-07 # PDFファイル名の年月
type: international
authors: Yuki Matsuda, Mayu Miyake, Taiga Tsuzuki, Yoshihiro Kawakami
venue: The 28th International Conference on Human-Computer Interaction (HCII '26)
detail: Vol.16727, pp.90-104
conferences:
  - HCII2026
keywords:
  - Operation Support System
  - Trouble Shooting
  - Telephone of Things
projects:
  - tot
organizations:
  - kawakami
doi: 10.1007/978-3-032-30038-6_6
pdf: https://cocolab.jp/publication/files/202607_HCII_yukimat.pdf
image: ../images/miyake-kawakami-hcii2026.webp
bibtex: |
  @inproceedings{bib:miyake_Kawakami_HCII2026,
    author={Matsuda, Yuki and Miyake, Mayu and Tsuzuki, Taiga and Kawakami, Yoshihiro},
    title={{Remote Pointing over Telephony Channels: Audible-Sound Communication for Situated Industrial Support}},
    booktitle={Lecture Notes in Computer Science, The 27th International Conference on Human-Computer Interaction (HCII '26)},
    volume={16727},
    pages={90--104},
    year={2026},
    doi={10.1007/978-3-032-30038-6_6},
    url={https://doi.org/10.1007/978-3-032-30038-6_6}
  }
---

## Abstract

Remote troubleshooting in industrial maintenance remains challenging in environments with limited communication infrastructure. Many manufacturers continue to rely on conventional telephone calls to support equipment deployed at geographically remote sites with unreliable or unavailable internet connectivity. In such settings, video-based remote assistance cannot be used, and support interactions depend solely on verbal communication, which is often insufficient for equipment with complex structures and visually similar components. This paper proposes an audible-sound–based communication method over standard telephone lines that enables low-bandwidth data transmission alongside voice conversation. Digitally encoded information is superimposed onto audible sound signals that can pass through telephony audio channels, allowing the method to operate entirely within the audible frequency range without requiring additional network infrastructure. On the customer side, received sound signals are decoded by compact embedded devices and mapped to physical actuations, such as LEDs or buzzers installed on specific machine components. This enables remote operators to indicate precise physical locations on the customer's equipment during a phone call, transforming verbal instructions into situated, physical guidance. The proposed system incorporates dual-tone chords (two-frequency symbols) and parity-based error detection to ensure robustness under industrial noise conditions. A prototype implementation was evaluated in a real manufacturing environment using dried noodle binding machines. Experimental results demonstrate stable information transmission and reliable actuation even during machine operation. This work illustrates how legacy telephony infrastructure can support both data communication and ambient interaction, enabling effective remote industrial support in constrained environments.
