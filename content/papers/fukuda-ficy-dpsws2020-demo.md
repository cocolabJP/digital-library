---
title: リアルタイム行動認識機能を有する釣りCPSの開発
date: 2020-11-11 # researchmap の年月日
type: domestic
authors: 福田修之, 玉置理沙, 松井智一, 大井一輝, Choi Hyuckjin, 松田裕貴, 安本慶一
venue: 第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）
detail: pp.172-179
location: 静岡県伊東市
conferences:
  - DPSWS2020
keywords:
  - Fishing
  - Activity Recognition
  - IMU
projects:
  - ficy
pdf: https://yukimat.jp/data/pdf/paper/SmartFishing_c_202011_fukuda_DPSWS_demo.pdf
links:
  - label: Conference
    url: https://web.archive.org/web/20201110121739/https://www.dpsws.org/2020/
  - label: 情報処理学会 電子図書館
    url: http://id.nii.ac.jp/1001/00207524/
awards:
  - name: 優秀デモンストレーション賞
    date: 2020-11
    event: DPSWS2020
    recipients: 福田修之, 玉置理沙, 松井智一, 大井一輝, Choi Hyuckjin, 松田裕貴, 安本慶一
image: ../images/fukuda-ficy-dpsws2020-demo.webp # 論文 4 ページ・図2 釣竿に取り付けるIoT デバイスの外観
bibtex: |
  @inproceedings{bib:fukuda_ficy_dpsws2020_demo,
    author={福田 修之 and 玉置 理沙 and 松井 智一 and 大井 一輝 and Choi Hyuckjin and 松田 裕貴 and 安本 慶一},
    title={リアルタイム行動認識機能を有する釣りCPSの開発},
    booktitle={第28回マルチメディア通信と分散処理ワークショップ（DPSWS '20）},
    year={2020},
    pages={172--179}
  }
---

## Abstract

近年，センサの小型化，高性能化や機械学習技術の進歩から，IoTで得られるフィジカル空間の情報とサイバー空間に蓄積された膨大な情報をAIが解析し，その解析結果をフィジカル空間の人間に様々な形でフィードバックするCyber Physical System（CPS）の研究開発が進められている．なかでも，スマートスポーツの分野では，競技者の行動や動作をセンシングし，AIを用いて認識する研究が数多く進められている．本研究では，スポーツとしての釣りに着目し，釣り人の行動をリアルタイムで認識し，釣れないときの意思決定支援として，時間・場所に応じた釣果に結びつく過去の有用な行動に関する情報を提供する釣りCPSを提案する．著者らは，釣り竿に取り付けた加速度センサの情報から魚種と大きさを自動認識する研究を既に実施している．本稿では，これに加えて，釣りCPS実現に向けた位置情報と加速度・ジャイロ情報を取得するIoTデバイスの開発と，リアルタイム行動認識結果を位置・時刻と合わせてアニメーションにより表示するWebシステムについて報告する．開発したIoTデバイスと，Webシステムについて，実用化の観点から評価を行った．その結果，実際の防波堤環境で，GPSセンサ，加速度センサを起動し，UDP通信でサーバに常時送信する状態で4時間40分の動作を確認した．
