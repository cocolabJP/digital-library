---
title: 観光中の内的状態推定に向けた観光客の無意識的しぐさの分析
date: 2018-02 # 教員のサイトの年月
type: domestic
authors: 高橋雄太, 松田裕貴, Dmitrii Fedotov, 荒川豊, Wolfgang Minker, 安本慶一
venue: 電子情報通信学会技術研究報告, ヒューマンプローブ研究会（HPB）
detail: pp.31-37
location: 東京都足立区
conferences:
  - HPB201802
keywords:
  - Tourism
  - Emotion Recognition
  - Tourist Satisfaction
  - Wearable Computing
projects:
  - emotour
pdf: https://yukimat.jp/data/pdf/paper/EmoTour_c_201802_takahashi_hpb18.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20180901103226/http://ieicehpb.info/index.php?Kenkyukai18
  - label: 電子情報通信学会 研究会
    url: https://ken.ieice.org/ken/paper/20180221k1dq/
slides:
  - https://www.slideshare.net/slideshow/embed_code/key/8yTLBjnkuGlSfH
image: ../images/takahashi-tourism-hpb18.webp # 論文 3 ページ・図2 観光客の内的状態ラベル収集アプリ
bibtex: |
  @inproceedings{bib:takahashi_tourism_hpb18,
    author={高橋 雄太 and 松田 裕貴 and Dmitrii Fedotov and 荒川 豊 and Wolfgang Minker and 安本 慶一},
    title={観光中の内的状態推定に向けた観光客の無意識的しぐさの分析},
    booktitle={電子情報通信学会技術研究報告, ヒューマンプローブ研究会（HPB）},
    year={2018},
    pages={31--37}
  }
---

## Abstract

スマートツーリズムの需要の高まりに伴い，観光客は多様な観光情報を得られるようになっているものの，それらの観光情報は必ずしも個々の観光客の体感（満足度など）を反映したものではない．よりリッチな観光情報を提供するためには，観光客の満足度や感情といった内的状態を認識する必要がある．我々は，観光中の内的状態が観光中のしぐさ（頭部運動や身体運動）として現れると仮定し，その動きを計測，分析することで内的状態を推定できるのではないかと考えている．本研究では，頭部に装着した加速度・角速度センサで観光中のしぐさをセンシングし，観光客の内的状態（満足度・感情状態）を推定する手法を検討している．本稿では，推定手法のワークフローを提案するとともに，その実現可能性を検証するために2つの観光地（ドイツ・ウルム，日本・奈良）で実験を行った．実験で得られた観光中のしぐさデータを分析した結果，観光客の満足度については，相関分析により頭部運動で最大 R=-0.504，身体運動で最大 R=0.578 が得られた．さらに，感情状態についても，t検定によりポジティブ／ネガティブな感情グループの間に有意差を確認した．

As the demand for ''smart tourism'' increases, various tourism information becomes available, but the existing tourist information does not necessarily reflect tourists experience like satisfaction on sightseeing spots. To provide richer tourism information, we should be able to understand the tourist's inner state, such as satisfaction level and emotion status on sightseeing spots. We assume that tourist's inner state has a correlation to his/her actions such as head and body movement. Therefore, there is a possibility to estimate the tourist's inner state by sensing and analyzing his/her actions during sightseeing. In this paper, we propose a method for estimating the tourist's inner state by sensing the tourist's actions with a head-mounted inertial sensor. We conducted experiments in the two popular sightseeing areas, Ulm, Germany and Nara, Japan. As a result, we confirmed that features derived from tourist's unconscious gestures have the correlation to satisfaction level up to R=-0.504 (head movement), R=0.578 (body action). Moreover, we found the features that show the significant difference between positive and negative emotion status groups based on t-test analysis.
