---
title: BLECE： BLEを用いた公共施設・飲食店の混雑度推定手法
date: 2022-05 # 教員のサイトの年月
type: domestic
authors: 松田裕貴, 田谷瑛悟, 諏訪博彦, 安本慶一
venue: 電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）
detail: Vol.122, No.46, pp.40-45
location: 沖縄県中頭郡
conferences:
  - SeMI202205
keywords:
  - Bluetooth Low Energy
  - Crowdedness Estimation
  - Urban Environment Sensing
  - Sensor Network
projects:
  - blece-breid
pdf: https://yukimat.jp/data/pdf/paper/BLECE-Room_c_202205_yukimat_SeMI.pdf
links:
  - label: Conference
    url: https://ken.ieice.org/ken/paper/20220526WCKF/
awards:
  - name: "2022年度 若手研究奨励賞"
    date: 2023-07
    event: 電子情報通信学会 SeMI
    recipients: 松田裕貴
  - name: "2022年度 優秀発表賞"
    date: 2023-07
    event: 電子情報通信学会 SeMI
    recipients: 松田裕貴
image: ../images/yukimat-blece-semi202205.webp # 論文 4 ページ・図3 出入口カメラの設置例
bibtex: |
  @inproceedings{bib:yukimat_BLECE_SeMI202205,
    author={松田 裕貴 and 田谷 瑛悟 and 諏訪 博彦 and 安本 慶一},
    title={BLECE： BLEを用いた公共施設・飲食店の混雑度推定手法},
    booktitle={電子情報通信学会技術研究報告, センサネットワークとモバイルインテリジェンス研究会（SeMI）},
    volume={122},
    number={46},
    year={2022},
    pages={40--45}
  }
---

## Abstract

都市内で滞在・移動する人々にとって関心の高い情報の一つが，交通機関や飲食店，公共施設などといった様々な空間における混雑度情報である．しかしながら既存の混雑度計測サービスはそれぞれ異なる方式でデータ収集・情報提供がなされており，ユーザが横断的に混雑度情報を取得することが難しい．本研究では，人々が持つスマートフォンなどの電子機器から発されるBLE（Bluetooth Low Energy）の電波を環境側からスキャンし，電波受信状況からある特定空間の混雑度を推定することにより，場所や環境に依存しないユニバーサルな混雑度推定手法の確立を目指している．本稿では，異なる空間サイズを有する公共施設および飲食店に焦点を当て，混雑度推定モデルを構築した．結果として，共通の特徴量を用い空間別に構築したモデルで，一定の混雑度推定が可能であることが示された．

The crowdedness information in various places in the city such as public transportation, facilities, and restaurants is one of the high-demand information for general people. However, it is difficult for users to acquire comprehensive data because existing services of crowdedness measurement separately collect and provide data in different ways. This study aims to establish the universal method of crowdedness estimation which is robust to various environments, by scanning BLE (Bluetooth Low Energy) signals emitted from mobile devices owned by general people. In this paper, we focused on public facilities and restaurants, and built crowdedness estimation models. As the result, we confirmed models trained with the same feature set for each space show certain performance.
