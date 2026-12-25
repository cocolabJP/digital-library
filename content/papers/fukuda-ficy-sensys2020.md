---
title: "Fishing Activity Sensing and Visualization System using Sensor-equipped Fishing Rod: Demo Abstract"
date: 2020-11-16 # 会議の日付（教員のサイト）
type: international
authors: Shuichi Fukuda, Hyuckjin Choi, Yuki Matsuda, Keiichi Yasumoto
venue: The 18th ACM Conference on Embedded Networked Sensor Systems (SenSys '20)
detail: pp.615-616
location: Online
conferences:
  - SenSys2020
keywords:
  - Fishing
  - Activity Recognition
  - IMU
projects:
  - ficy
doi: "10.1145/3384419.3430447"
pdf: https://yukimat.jp/data/pdf/paper/SmartFishing_c_202011_fukuda_SenSysDemo.pdf
links:
  - label: Conference (SenSys '20)
    url: http://sensys.acm.org/2020/
awards:
  - name: Best Demo Runner-up Award
    date: 2020-11
    event: SenSys2020
    recipients: Shuichi Fukuda, Hyuckjin Choi, Yuki Matsuda, Keiichi Yasumoto
image: ../images/fukuda-ficy-sensys2020.webp # 論文 2 ページ・図3 System overview
bibtex: |
  @inproceedings{bib:fukuda_ficy_sensys2020,
    author={Fukuda, Shuichi and Choi, Hyuckjin and Matsuda, Yuki and Yasumoto, Keiichi},
    title={Fishing Activity Sensing and Visualization System using Sensor-equipped Fishing Rod: Demo Abstract},
    booktitle={The 18th ACM Conference on Embedded Networked Sensor Systems (SenSys '20)},
    year={2020},
    pages={615--616},
    doi={10.1145/3384419.3430447}
  }
---

## Abstract

In recent years, many studies and development of Cyber Physical Systems (CPS) have been carried out to feed back analysis results to human users in a physical space by using machine learning, aiming to analyze a huge amount of information obtained from physical space in a cyber space. To apply CPS to sports, a lot of studies have been conducted on sensing and recognizing actions and movements of athletes using machine learning. In this study, we focus on fishing as a sport, and propose a fishing CPS that recognizes anglers' actions in real-time and provides information on the past useful actions that are linked to fishing results depending on time and place as a decision support when the anglers do not make catch. In addition, this paper reports on the development of an IoT (Internet of Things) device that acquires positional information, acceleration and gyroscope information, and a web system that displays results of real-time activity recognition along with the place and time by animation for realizing the fishing CPS. We have evaluated the developed IoT device and web system from the viewpoint of practical use. As a result, we have confirmed that the GPS and acceleration sensors, in the actual breakwater environment, were constantly transmitting data to a server via UDP communication for 4 hours and 40 minutes.
