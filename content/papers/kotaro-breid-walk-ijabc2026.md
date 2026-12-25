---
title: People Flow Estimation in Urban Environments Using BLE Advertising Packets
date: 2026-03 # PDFファイル名の年月
type:
  - journal
  - international
authors: Kotaro Hayashi, Taito Yoshimura, Hiroyuki Kobayashi, Ryo Imamura, Mina Itou, Kiyohide Ushijima, Hirohiko Suwa, Yuki Matsuda
venue: International Journal of Activity and Behavior Computing (IJABC)
detail: vol.2026, no.1, pp.1-17
conferences:
  - ABC2026
keywords:
  - Urban Environment Sensing
  - Crowdedness Estimation
  - Bluetooth Low Energy
  - Person Re-identification
  - People Flow Estimation
  - Sensor Network
projects:
  - blece-breid
organizations:
  - naist
  - saga-city
  - local-media-labs
collaborative: true
doi: 10.60401/ijabc.132
pdf: https://cocolab.jp/publication/files/202603_IJABC_Hayashi.pdf
awards:
  - name: Best Paper Award
    date: 2026-03-12
    event: ABC2026
    recipients: Kotaro Hayashi, Taito Yoshimura, Hiroyuki Kobayashi, Ryo Imamura, Mina Itou, Kiyohide Ushijima, Hirohiko Suwa, Yuki Matsuda
    url: https://cocolabjp.tumblr.com/post/810986050940977152/abc2026-award
image: ../images/kotaro-breid-walk-ijabc2026.webp
bibtex: |
  @inproceedings{bib:kotaro_BReID-Walk_IJABC2026,
    author={Hayashi, Kotaro and Yoshimura, Taito and Kobayashi, Hiroyuki and Imamura, Ryo and Itou, Mina and Ushijima, Kiyohide and Suwa, Hirohiko and Matsuda, Yuki},
    title={{People Flow Estimation in Urban Environments Using BLE Advertising Packets}},
    journal={International Journal of Activity and Behavior Computing},
    volume={2026},
    number={1},
    year={2026},
    pages={1--17},
    url={https://doi.org/10.60401/ijabc.132},
    doi={10.60401/ijabc.132}
  }
---

## Abstract

In recent years, the analysis of people flow has become increasingly important for urban management and commercial strategies. While cameras and 3D sensors have been used for people flow estimation, they involve high costs and raise privacy concerns. In contrast, Wi-Fi and Bluetooth signals enable low-cost, non-intrusive data collection. However, widespread MAC address randomization in modern devices limits the effectiveness of conventional people tracking methods that rely on static MAC addresses. To overcome this limitation, we propose a method to estimate movement trajectories by associating dynamically randomized MAC addresses. Our approach utilizes the appearance/disappearance times and advertising (Adv) data of BLE packets collected by multiple scanners. Unlike prior work that focused on single-sensor setups or simulations, we conducted a citywide field experiment spanning 2.5 km in central Saga City, Japan. Thirty BLE scanners were deployed over a 60-day period, and the collected data were evaluated against GPS logs as the ground truth. The proposed method achieved an average macro coverage of 70.9% for walking, 46.2% for cycling, and 66.0% overall. This represents improvements of 9.5%, 3.4%, and 8.3% over baseline methods, respectively.

## Related Media

![](../images/kotaro-breid-walk-ijabc2026-2.webp)
