---
title: "SGBS: A novel smart garbage bin system for understanding household garbage disposal behaviour"
date: 2021-11-17 # 会議の日付（教員のサイト）
type: international
authors: Eunice Likotiko, Shinya Misaki, Yuki Matsuda, Keiichi Yasumoto
venue: The 13th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '21)
detail: pp.1-8
location: Tokyo, Japan
conferences:
  - ICMU2021
keywords:
  - Garbage
  - Smart Home
  - IoT
doi: "10.23919/ICMU50196.2021.9638956"
pdf: https://yukimat.jp/data/pdf/paper/SmartGarbageBin_c_202011_eunice_ICMU.pdf
links:
  - label: Conference
    url: http://www.icmu.org/icmu2021/
image: ../images/eunice-smartgarbagebin-icmu2021.webp # 論文 5 ページ・図3 Smart garbage bin system deployed in a household
bibtex: |
  @inproceedings{bib:eunice_SmartGarbageBin_icmu2021,
    author={Likotiko, Eunice and Misaki, Shinya and Matsuda, Yuki and Yasumoto, Keiichi},
    title={SGBS: A novel smart garbage bin system for understanding household garbage disposal behaviour},
    booktitle={The 13th International Conference on Mobile Computing and Ubiquitous Networking (ICMU '21)},
    year={2021},
    pages={1--8},
    doi={10.23919/ICMU50196.2021.9638956}
  }
---

## Abstract

Recently, there is a growing use of smart garbage management systems. Previous work on IoT garbage management systems presents an opportunity to provide a dynamic garbage collection and estimate future garbage growth. However, little attention has been given to understanding users' garbage disposal behaviour and the type of garbage contents produced and disposed by the households. To examine, we designed and developed a smart garbage bin system ''SGBS'', capable of tracking garbage amounts and identifying the contents of garbage disposed. The smart garbage bin was fastened with a ToF (time of flight), DHT22 (temperature and humidity), load cell and air quality sensors for measuring the amount of garbage. Households users used smartphones installed with a garbage annotation application to input the type of garbage contents they disposed. A sigfox antenna module was used as a gateway to send data into a cloud server. The developed system uses energy-saving algorithms with sleep and wake-up cycles to reduce energy usage and increase the lifetime of sensor devices on daily use. To evaluate our approach, we conducted an initial experiment on the smart garbage bin system in three households. Our findings show that households' garbage disposal behaviour depends on the amount and contents of garbage as well as the routine of disposing such garbage content. We discuss the potential of our system to be scaled in a smart city to influence behaviour change, provide healthier life, and improve garbage management operational efficiency.
