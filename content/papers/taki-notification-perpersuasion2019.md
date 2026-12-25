---
title: Design and Implementation of Notification Information Survey System and Survey Results Toward Use-side Adaptive Notification Management
date: 2019-03-11 # 会議の日付（教員のサイト）
type: international
authors: Kenta Taki, Yuki Matsuda, Yutaka Arakawa, Keiichi Yasumoto
venue: "2019 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '19, PerPersuasion)"
detail: pp.808-813
location: Kyoto, Japan
conferences:
  - PerCom2019
keywords:
  - Mobile Computing
  - Information Provisioning
doi: "10.1109/PERCOMW.2019.8730694"
pdf: https://yukimat.jp/data/pdf/paper/NotificationLogger_c_201903_taki_percomWS.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20190418043519/http://www.percom.org/Previous/ST2019/
image: ../images/taki-notification-perpersuasion2019.webp # 論文 2 ページ・図1 system architecture
bibtex: |
  @inproceedings{bib:taki_notification_perpersuasion2019,
    author={Taki, Kenta and Matsuda, Yuki and Arakawa, Yutaka and Yasumoto, Keiichi},
    title={Design and Implementation of Notification Information Survey System and Survey Results Toward Use-side Adaptive Notification Management},
    booktitle={2019 IEEE International Conference on Pervasive Computing and Communications Workshops (PerCom Workshops '19, PerPersuasion)},
    year={2019},
    pages={808--813},
    doi={10.1109/PERCOMW.2019.8730694}
  }
---

## Abstract

Many interrupt notification methods have been studied, but most of the existing research assumes that, except for the target application, the applications do not control the notification timing. However, if other applications are controlled by the same notification timing, interrupt timing will become concentrated and the effects of notification timing control may not be exerted. In addition, since the installed applications are different for each user, it is necessary to control notification timings while taking into consideration the behaviors of all the applications installed on a user's smartphone. In this research, we define notification timing control while considering the behaviors of all installed applications as ''Adaptive Notification Management'' and then conduct diversity surveys of notifications received by users. In this paper, we report on a system that acquires all notification information while excluding privacy data. We also report on experimental results using actual data collected using crowdsourcing and discuss how to realize the application realizing adaptive notification management.
