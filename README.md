# cocolab digital library

論文1本につき Markdown ファイル1つを書くと、一覧・検索・キーワード・受賞などのページを備えた静的サイトができます。
元のデータは [Scrapbox 版](https://scrapbox.io/cocolab-jp/) です。公開ページは https://cocolabjp.github.io/digital-library/ です。

## 使い始める

Node.js 22.23.4 以降が必要です。

```sh
npm install
npm run dev      # http://localhost:4321 で確認しながら編集
npm run build    # docs/ に公開用ファイルを出力
npm test
```

## 論文を追加する

```sh
npm run new                          # 質問に答えて作る
npm run new -- --doi 10.1145/3580784 # DOI から題名・著者・日付・BibTeX を取得
npm run new -- --bib paper.bib       # BibTeX ファイルから
```

`content/papers/_template.md` をコピーして手で書いても構いません。ファイル名がそのまま URL になります。必須なのは `title`・`date`・`type` だけです。`type` に書ける種別は、このひな形の横に並べてあります（論文のほか、書籍・解説、学位論文、特許も登録できます）。国際会議での発表権が付く論文誌（IJABC → ABC、IMWUT → UbiComp）の論文には、`journal` と `international` の両方を書きます。

### 日付

`date` に発表日（論文誌は公開日）を書きます。`2026-09-15`、`2026-09`、`2026` のどれでもよく、一覧は新しい順に並びます。画面では古い順・題名順、年度・年の区切りに切り替えられます。月日が分からない論文は、その年の最初にあるものとして並びます。

年度（4月〜翌年3月）は `date` から自動で決まります。年しか分からないときは年度が決まらないので、`fiscalYear` も書きます。書き忘れや日付との食い違いがあると、ビルドが止まって直し方が表示されます。

```yaml
date: "2027"
fiscalYear: 2026   # 2027年1〜3月の見込み。月が決まったら date に月まで書き、この行を消す
```

### 2024年4月の境界

論文・受賞の一覧と統計では、岡山大学に着任した2024年4月に線を引き、前と後を分けています。論文一覧は「時期」でどちらかだけに絞れます。境目の年度と表示する文は `src/lib/era.js` にまとめてあります。

### 図（アイキャッチ）

`image` に指定した図が、一覧のカードと論文ページの先頭に出ます。`content/images/` に置いて `image: ../images/ファイル名.webp` と書きます。`image` が無い論文は所属プロジェクトの図、それも無ければ研究室のロゴになります。プロジェクトに図が無いときは、最も新しい論文の図を使います。

### スライドと動画

```yaml
slides:
  - https://www.slideshare.net/slideshow/名前/123456789
  - url: https://speakerdeck.com/user/deck
    title: 口頭発表スライド
  - /files/my-slides.pdf   # public/files/ に置いた PDF
```

SlideShare、Speaker Deck、ドクセル、Google スライド、PDF に対応しています。ページの URL でも、共有画面からコピーした `<iframe …>` でも構いません。本文中に URL だけの行を書くと、その場所に埋め込まれます（YouTube と Vimeo も可）。

初回のビルド時に取得した埋め込み情報は `content/embeds.json` に保存されます。このファイルも一緒に管理してください。

## キーワード

キーワードのページは、一覧とワードクラウドを切り替えられます。ワードクラウドでは論文の多い語ほど字が大きくなります。`/keywords/?view=cloud` で直接開けます。

語彙は `content/keywords.yml` にまとめてあります。論文側では英語名・日本語名・別名のどれで書いても同じキーワードになります。語彙に無い語があるとビルドが止まり、近い既存語が表示されます。

```sh
npm run keywords -- suggest <論文>                   # 既存の語彙から提案し、選んで書き込む
npm run keywords -- add "Sound Localization" "音源定位"  # 新しい語を追加
npm run keywords -- sync                             # 論文に書いた未登録語を、置き換えか追加で解決
npm run keywords -- list 観光                         # 検索と使用件数
npm run keywords -- check                            # 未登録・未使用・よく似た語の点検
```

提案は、題名と本文に語や別名が出てくるか、内容の似た論文にどの語が付いているかで決まります。外部サービスには送信しません。`aliases` を増やすと精度が上がります。

## 名簿と個人ページ

名簿は `content/members.csv` です。1行が1人で、行ごとに個人ページ（`/members/ID/`）ができ、その人の論文・受賞・主なキーワード・共著者が自動で載ります。メニューには出さず、論文ページの著者名から開きます（連携機関のページも、メニューではなく論文の「書誌情報」から開きます）。Excel や Numbers で編集できます。Excel で保存するときは「CSV UTF-8（コンマ区切り）」を選んでください。

| 列 | 書くこと |
| --- | --- |
| ID | ページの URL になる半角英数字。空欄なら英語名から作り、英語名も無ければ氏名を使う |
| 氏名・英語名 | どちらか一方だけでもよい。論文の著者名と照らし合わせる |
| 別表記 | 論文に出てくるほかの書き方。`;` で区切る |
| 区分 | メンバー一覧の見出し。名簿に出てくる順に並ぶ。空欄は「共著者」 |
| 肩書き・所属・URL | 書いた項目だけがページに出る。空欄でよい。学年は4月に書き換える |
| ページ | `なし` と書くと個人ページを作らず、一覧にも出さない |
| メモ | サイトには出ない。ほかにも管理用の列を自由に足せる |

自己紹介や写真を載せたい人は、`content/members/ID.md` に Markdown で書きます（例: `content/members/yukimat.md`）。

論文の著者が名簿に無いと、その人の名前のリンク先は論文の検索結果になります。次のコマンドで確認・追加できます。

```sh
npm run members              # 名簿に無い著者と、同姓同名の人を表示
npm run members -- add       # 名簿に無い著者をまとめて追加
```

同姓同名の人は、論文の著者欄で `松田裕貴@hiroki-matsuda` のように名前の後へ `@ID` を付けて区別します。画面や引用文には `@` 以降は出ません。何も付けないと、名簿で上にある人になります。

名簿の「メモ」の列はサイトには出ませんが、このリポジトリは公開なので、GitHub では誰でも読めます。連絡先や個人の事情は書かず、`notes/` に書いてください。

## 統計ページ

`/stats/` の図と順位は、論文・受賞・名簿から自動で作られます。手で直す数字はありません。

- 「岡大研究室が筆頭」は、2024年度以降の論文のうち、筆頭著者の区分が名簿で「教員・スタッフ」「学生（岡山大学）」「インターンシップ生」か、「卒業・修了生」で所属に「岡山大学」を含む論文です。学生が卒業したら、区分を「卒業・修了生」に変え、所属は「岡山大学」のままにしてください。発表したときの所属ではなく、今の名簿で数えます。2023年度以前の論文は、すべて「そのほかが筆頭」です。
- 受賞も同じ基準で色を分けます。論文の受賞は、その論文の筆頭著者で決まります。論文ページが無い受賞は、`content/awards.yml` の `recipients` の先頭の人を筆頭とみなします。
- 年度は4月から翌年3月までです。複数の種別に当たる論文は、それぞれの種別で数えます。
- 連携機関の順位は、論文に登録した `organizations` だけで数えます。2024年3月以前の論文の一部には、まだ登録していません。

## ファイルの場所

| 場所 | 内容 |
| --- | --- |
| `content/papers/` | 論文（1本1ファイル） |
| `content/projects/` | プロジェクト紹介 |
| `content/members.csv` | 名簿 |
| `content/members/` | 個人ページに載せる自己紹介（任意） |
| `content/images/` | 図・ロゴ（表示用の縮小は自動） |
| `content/keywords.yml` | キーワード語彙 |
| `content/conferences.yml` | 会議の正式名・シリーズ名・会期・公式サイト。会議ごとのページは無く、論文ページの会議名はその会議の論文の一覧に、`url` を書いた会議は公式サイトにもつながります。未登録の会議名を論文に書いても動きます |
| `content/organizations.yml` | 連携機関 |
| `content/awards.yml` | 論文ページが無い業績の受賞 |
| `public/files/` | 配布する PDF など |

## 公開する

GitHub Pages が `docs/` を https://cocolabjp.github.io/digital-library/ として公開します。内容を変えたら、ビルドしてから `docs/` も一緒にコミットします。

```sh
npm test
npm run build
git add -A
git status       # 載せたくないファイルが無いか確かめる
git commit -m "論文を追加"
git push
```

初回だけ、GitHub のリポジトリで Settings → Pages を開き、Source を「Deploy from a branch」、Branch を `main`、フォルダを `/docs` にします。

- `docs/` はビルドのたびに作り直されます。手で置いたファイルは消えるので、配布するファイルは `public/` に置いてください。
- 手元で公開時と同じ状態を見るには、ビルドの後に `npm run preview` を実行し、表示された URL の `/digital-library/` を開きます。
- 別の場所で公開するときは `SITE_URL=https://example.jp SITE_BASE=/library npm run build` のように指定します。

### 公開したくないもの

このリポジトリは公開なので、コミットしたファイルは、後で消しても履歴から読めます。

- 内部のメモや公開前の資料は `notes/` か `private/` に置きます。この2つはコミットされません。
- `draft: true` の論文はサイトには出ませんが、`content/papers/` に置いてコミットすると GitHub で読めます。公開できる時期になるまで `notes/` に置いてください。
- PDF は `public/files/` に置いたものだけがコミットされます。Word・Excel・PowerPoint、researchmap の書き出し、鍵やパスワードのファイルは `.gitignore` で除いています。

## デザインを変える

色・余白・部品の見た目は `src/styles/global.css` にまとめてあります。雰囲気は [cocolab.jp](https://cocolab.jp/) に、文字の大きさ・コントラスト・リンクとフォーカスの表し方は [デジタル庁デザインシステム](https://design.digital.go.jp/dads/) に合わせています。色を変えるときは、白地の文字で 4.5:1、部品の枠線で 3:1 以上のコントラスト比を保ってください。

## データを取り出す

全業績のデータは `/papers.json` と `/publications.bib` からも取得できます。
