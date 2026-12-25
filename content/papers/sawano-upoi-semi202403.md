---
title: 写真付き時系列SNS投稿データを用いたPoI位置推定手法の検討
date: 2024-03 # 教員のサイトの年月
type: domestic
authors: 澤野耕平, 松田裕貴, 大内啓樹, 諏訪博彦, 安本慶一
venue: 電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）
detail: Vol.123, No.400, pp.54-59
location: 福岡県福岡市
conferences:
  - SeMI202403
keywords:
  - Points of Interest
  - Social Networking Services
  - Photo
pdf: https://yukimat.jp/data/pdf/paper/UPoI_c_202403_sawano_SeMI.pdf
links:
  - label: Conference
    url: https://ken.ieice.org/ken/paper/20240301fcCZ/
image: ../images/sawano-upoi-semi202403.webp # 論文 4 ページ・図3 提案手法の流れ
bibtex: |
  @inproceedings{bib:sawano_uPoI_semi202403,
    author={澤野 耕平 and 松田 裕貴 and 大内 啓樹 and 諏訪 博彦 and 安本 慶一},
    title={写真付き時系列SNS投稿データを用いたPoI位置推定手法の検討},
    booktitle={電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）},
    volume={123},
    number={400},
    year={2024},
    pages={54--59}
  }
---

## Abstract

近年，新型コロナウイルスの行動制限が緩和され，観光需要は回復傾向を見せている．観光地において観光客はSNSを情報発信としてだけではなく，情報収集として用いる動きが増えており，他者が投稿した情報を参考に観光地において目的地を決める例は少なくない．しかし，これらの位置情報が付与された投稿は既存のデータベースに登録された場所を投稿者が投稿にタグ付けするという形であり，未登録の場所はタグ付けできないという問題や，近年のSNSの傾向としてプライバシー保護のために位置情報が秘匿される傾向にある．観光情報サービスにこれらの投稿を活用するにはPoIの位置を推定する必要がある．本研究ではSNSに投稿された写真・テキストの時系列投稿データに基づくPoI位置推定手法を提案する．本稿では提案する位置推定手法の有効性を調査するための実験とその実験データへの提案手法の適用を行った．富山県立山町にて被験者4名でデータ収集を行い，計285件の画像付き投稿を収集した．提案手法の位置推定手法を用いる重みを変えながら適用したところ，最も誤差が小さいもので正解位置との差が約6.5mとなった．

In recent years, with the easing of COVID-19 movement restrictions, there has been a trend towards the recovery of tourism demand. In tourist destinations, tourists increasingly use social media not only for disseminating information but also for gathering information. It is common for them to decide their destinations based on information posted by others. However, posts with location information typically involve tagging posts with locations registered in existing databases, which means unregistered locations cannot be tagged. This poses a challenge as there is also a trend in social media towards hiding location information for privacy protection. To apply these posts to tourist information services, it is necessary to estimate the Point of Interest (PoI) locations. This study proposes a method for estimating PoI locations based on the temporal sequence of photo and text posts on social media. Experiments were conducted to investigate the effectiveness of the proposed method, particularly the location estimation technique, and applied to experimental data. The data collection was carried out in Tateyama Town, Toyama Prefecture, with four participants, resulting in 285 image-accompanied posts. Applying the proposed location estimation method with varying weights demonstrated that the smallest error in comparison to the actual location was approximately 6.5 meters.
