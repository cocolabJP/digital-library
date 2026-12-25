---
title: BLE受信状況を用いた混雑度推定手法のオフィスのオープンスペースへの適用
date: 2023-03 # 教員のサイトの年月
type: domestic
authors: 上田健太郎, 松田裕貴, 伊勢田氷琴, 立花巧樹, 呉健朗, 須田哲生, 古野雅人, 諏訪博彦
venue: 第46回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '23）
detail: pp.1-7
location: 北海道虻田郡
conferences:
  - SIG-SAI46
  - WSSIT2023
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Indoor Environment Sensing
projects:
  - blece-breid
doi: "10.11517/jsaisigtwo.2023.SAI-046_04"
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Room_c_202303_ueda_SIGSAI.pdf
links:
  - label: Conference (SIG-SAI)
    url: https://sites.google.com/site/jsaisigsai/%E7%A0%94%E7%A9%B6%E4%BC%9A%E6%B4%BB%E5%8B%95/meeting-2023-03
  - label: Conference (WSSIT)
    url: http://www.ai.comp.ae.keio.ac.jp/wssit2023/index.html
awards:
  - name: 研究会優秀賞
    date: 2023-03
    event: SIG-SAI46
    recipients: 上田健太郎, 松田裕貴, 伊勢田氷琴, 立花巧樹, 呉健朗, 須田哲生, 古野雅人, 諏訪博彦
image: ../images/ueda-blecesb-wssit2023.webp # 論文 4 ページ・図5 本実験の対象空間の概要
bibtex: |
  @inproceedings{bib:ueda_bleceSB_wssit2023,
    author={上田 健太郎 and 松田 裕貴 and 伊勢田 氷琴 and 立花 巧樹 and 呉 健朗 and 須田 哲生 and 古野 雅人 and 諏訪 博彦},
    title={BLE受信状況を用いた混雑度推定手法のオフィスのオープンスペースへの適用},
    booktitle={第46回社会におけるAI研究会（SIG-SAI）/ 社会システムと情報技術研究ウィーク（WSSIT '23）},
    year={2023},
    pages={1--7},
    doi={10.11517/jsaisigtwo.2023.SAI-046_04}
  }
---

## Abstract

The level of facility congestion is an important piece of information for people's decision-making processes. Various methods for estimating congestion levels have been proposed, including the use of cameras, GPS in smartphones, and Wi-Fi. However, each method has its own range of applicability, making it difficult to collect data from various spaces and estimate congestion levels using a single method. In this study, we propose a method for estimating congestion levels in a space using the received signal strength of Bluetooth Low Energy (BLE) emitted from electronic devices such as smartphones. BLE receivers are small, inexpensive, and safe in terms of privacy, making them easy to install in any space. Although several studies on congestion estimation using BLE exist, there have been no examples validated in spaces with high human mobility, leaving the potential of BLE-based estimations unresolved. In this study, we constructed a congestion estimation model using a machine learning model that takes the received signals from multiple sensors installed in an open space of an IT company office in Tokyo as input. The performance of the congestion estimation model was 4.89 of MAE, 23.4 of MAPE, and 6.22 of RMSE, demonstrating that effective use of environmental BLE information enables congestion estimation in spaces with high mobility.
