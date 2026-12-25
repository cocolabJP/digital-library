---
title: BLEを用いたバスのリアルタイム乗車人数推定手法の提案と評価
date: 2023-03 # 教員のサイトの年月
type: domestic
authors: 後藤逸兵, 上田健太郎, 佐瀬凌太, 松田裕貴, 諏訪博彦, 安本慶一
venue: 第46回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '23）
detail: pp.1-7
location: 北海道虻田郡
conferences:
  - SIG-SAI46
  - WSSIT2023
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Public Transportation
projects:
  - blece-breid
doi: "10.11517/jsaisigtwo.2023.SAI-046_05"
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Bus_c_202303_goto_SIGSAI.pdf
links:
  - label: Conference (SIG-SAI)
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2023-03
  - label: Conference (WSSIT)
    url: http://www.ai.comp.ae.keio.ac.jp/wssit2023/index.html
image: ../images/goto-blecenarabus-wssit2023.webp # 論文 2 ページ・図1 ぐるっとバスのルート（http://www.nara-access-navi.com/route/ より引用
bibtex: |
  @inproceedings{bib:goto_bleceNaraBus_wssit2023,
    author={後藤 逸兵 and 上田 健太郎 and 佐瀬 凌太 and 松田 裕貴 and 諏訪 博彦 and 安本 慶一},
    title={BLEを用いたバスのリアルタイム乗車人数推定手法の提案と評価},
    booktitle={第46回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '23）},
    year={2023},
    pages={1--7},
    doi={10.11517/jsaisigtwo.2023.SAI-046_05}
  }
---

## Abstract

Buses are one of the main modes of transportation and have become an integral part of our daily lives. On the other hand, studies have shown that public transportation users are concerned about the level of bus congestion. It has also been shown that passengers may choose to wait for the next bus if they know how crowded the current bus is. In other words, bus congestion, or the number of passengers on a bus, is valuable information. A camera-based method of counting the number of people getting on and off a bus is a possible method of estimating the level of congestion in a bus, but it is difficult to adapt this method to existing buses given the limitations of installation locations, and camera-based methods are not desirable given the privacy of the passengers. Therefore, this paper proposes a method to estimate the number of passengers on a bus by sensing BLE (Bluetooth Low Energy) radio waves emitted from electronic devices such as smartphones that people own, while considering passenger privacy. Experimental data was collected over a six-month period from January to June 2022 with the cooperation of Nara Kotsu Co. In the proposed method, features were created based on the continuity of BLE addresses, frequency of occurrence, interval of occurrence, and magnitude of RSSI, and were trained with regression models such as Ridge regression and LightGBM. The results show that the proposed method can estimate the mean absolute error (MAE), mean absolute percentage error (MAPE), and root mean squared error (RMSE) with an accuracy of 3.69, 5.08, and 0.51 respectively.
