---
title: Dashcam Video Curation for Generating Memorial Movies on Tourism using Multiple Measures of "Tourist Spot Likeness"
date: 2023-07-23 # 会議の日付（教員のサイト）
type: international
authors: Masaki Kawanaka, Yuki Matsuda, Hirohiko Suwa, Keiichi Yasumoto
venue: The 25th International Conference on Human-Computer Interaction (HCII '23)
detail: pp.238-249
conferences:
  - HCII2023
keywords:
  - Tourism
  - Image Processing
  - Image Recognition
doi: "10.1007/978-3-031-34609-5_17"
pdf: https://yukimat.jp/data/pdf/paper/Dashcum_c_202307_kawanaka_HCII.pdf
links:
  - label: Conference
    url: https://2023.hci.international/
  - label: Springer
    url: https://link.springer.com/chapter/10.1007/978-3-031-34609-5_17
image: ../images/kawanaka-dashcum-hcii2023.webp # 論文 5 ページ・図1 Overview of proposed method
bibtex: |
  @inproceedings{bib:kawanaka_dashcum_hcii2023,
    author={Kawanaka, Masaki and Matsuda, Yuki and Suwa, Hirohiko and Yasumoto, Keiichi},
    title={Dashcam Video Curation for Generating Memorial Movies on Tourism using Multiple Measures of ''Tourist Spot Likeness''},
    booktitle={The 25th International Conference on Human-Computer Interaction (HCII '23)},
    year={2023},
    pages={238--249},
    doi={10.1007/978-3-031-34609-5_17},
    url={https://doi.org/10.1007/978-3-031-34609-5_17}
  }
---

## Abstract

Recently, a method for the automatic generation of driving sightseeing memorial route movies has been proposed by performing curation on videos captured by a dashcam. Existing methods curate videos by scoring video frames with a single specific measure, however, it is hard to generate the appropriate memorial route movies due to the differences in important perspectives for different users. To solve this problem, we propose the method that represents ''tourist spot likeness'' with a combination of common measures derived by procedures used in the field of Affective Engineering and curates dashcam videos based on multiple measures. In this paper, we surveyed these representative words to identify the measures that compose the measure of ''tourist spot likeness'' and construct a model to estimate the score of each measure using dashcam video data as input. As the results of the experiment by using dashcam videos taken in Okinawa, we have derived six measures for curating the dashcam videos and confirmed the proposed models, which estimate each measure scored with a 7-level Likert scale achieved mean MAE of 0.64 (best: 0.52, worst: 0.73).
