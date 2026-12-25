import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'library-'));
process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
fs.mkdirSync(path.join(dir, 'papers'));
fs.writeFileSync(path.join(dir, 'keywords.yml'), `# 語彙\n- id: bluetooth-low-energy\n  en: Bluetooth Low Energy\n  ja: BLE\n  aliases:\n    - Bluetooth\n- id: tourism\n  en: Tourism\n  ja: 観光\n- id: yoga\n  en: Yoga\n  ja: ヨガ\n`);
const paperText = (title, kw, body) => `---\ntitle: ${title}\ndate: 2026-09 # 引用文の年月\nkeywords: [${kw}]\nbibtex: |\n  @article{a,\n    title={${title}}\n  }\n---\n\n${body}\n`;
fs.writeFileSync(path.join(dir, 'papers/a.md'), paperText('Tourist flow with BLE', 'Tourism', 'BLE packets show where tourists walk in the city center.'));
fs.writeFileSync(path.join(dir, 'papers/b.md'), paperText('City center tourists', 'Tourism', 'Where tourists walk in the city center.'));
fs.writeFileSync(path.join(dir, 'papers/c.md'), paperText('Pose learning', 'Yoga', 'Pose estimation for practice at home.'));
process.env.CONTENT_DIR = dir;
const V = await import('../src/lib/vocabulary.js');
const { fiscalYear, fiscalYearProblem, formatDate, normalizeDate, sortKey } = await import('../src/lib/dates.js');
const { parseEmbed } = await import('../src/lib/embeds.js');
const M = await import('../src/lib/members.js');
const T = await import('../src/lib/stats.js');
const E = await import('../src/lib/era.js');
const { dateName } = await import('../src/lib/types.js');
const { fromBibtex, fromCsl } = await import('../scripts/lib/import.mjs');

test('日付: 書き方の揺れを吸収し、不正な日付を拒否する', () => {
  for (const [input, want] of [['2026-9-5', '2026-09-05'], ['2026/09', '2026-09'], [2026, '2026'], ['2026年9月15日', '2026-09-15'], ['2026年9月', '2026-09'], ['2026年', '2026'], ['2026.12.11', '2026-12-11'], [new Date('2026-01-06'), '2026-01-06'], ['2024-02-29', '2024-02-29']]) assert.equal(normalizeDate(input), want);
  for (const bad of ['2026-13', '2026-02-30', '2026-00', 'soon', '', '26-09']) assert.equal(normalizeDate(bad), null, String(bad));
});
test('日付: 精度が違っても時系列に並び、年度は4月始まり', () => {
  const dates = ['2026-01-06', '2025', '2026-01', '2025-12', '2026'];
  assert.deepEqual(dates.sort((a, b) => sortKey(a).localeCompare(sortKey(b))), ['2025', '2025-12', '2026', '2026-01', '2026-01-06']);
  assert.deepEqual(['2026-03-31', '2026-04-01', '2026-03', '2026-04', '2026'].map(fiscalYear), [2025, 2026, 2025, 2026, null]);
  assert.equal(formatDate('2026-09'), '2026年9月');
});
test('年度: 月が分からない日付では年度の記入を求め、食い違いも見つける', () => {
  assert.match(fiscalYearProblem('2027', undefined), /1〜3月なら 2026/);
  assert.equal(fiscalYearProblem('2027', 2026), null);
  assert.equal(fiscalYearProblem('2027', 2027), null);
  assert.ok(fiscalYearProblem('2027', 2025));
  assert.equal(fiscalYearProblem('2027-01', undefined), null);
  assert.equal(fiscalYearProblem('2027-01', 2026), null);
  assert.match(fiscalYearProblem('2027-01', 2027), /2026年度/);
});
test('キーワード: ワードクラウド用の短い名前', () => {
  const names = [{ en: 'Tourism', ja: '観光' }, { en: 'Human-Computer Interaction', ja: 'HCI, 人とコンピュータのインタラクション' }, { en: 'IoT', ja: 'Internet of Things' }, { en: 'Bluetooth Low Energy', ja: 'BLE' }, { en: 'LiDAR' }];
  assert.deepEqual(names.map(V.shortName), ['観光', '人とコンピュータのインタラクション', 'IoT', 'BLE', 'LiDAR']);
});
test('埋め込み: 各サービスの URL と埋め込みコード', () => {
  assert.equal(parseEmbed('https://youtu.be/SVx2wOhk8aI?t=30').src, 'https://www.youtube-nocookie.com/embed/SVx2wOhk8aI?start=30');
  assert.equal(parseEmbed('https://www.youtube.com/watch?v=SVx2wOhk8aI').kind, 'video');
  assert.equal(parseEmbed('<iframe src="https://www.slideshare.net/slideshow/embed_code/key/abc" width="1"></iframe>').src, 'https://www.slideshare.net/slideshow/embed_code/key/abc');
  assert.ok(parseEmbed('https://www.slideshare.net/slideshow/title-6b17/285415593').needsLookup);
  assert.ok(parseEmbed('https://speakerdeck.com/user/deck').needsLookup);
  assert.ok(parseEmbed('https://www.docswell.com/s/user/LK7J5V-hello').needsLookup);
  assert.equal(parseEmbed('https://docs.google.com/presentation/d/abc_D-1/edit#slide=id.p').src, 'https://docs.google.com/presentation/d/abc_D-1/embed');
  assert.equal(parseEmbed('https://docs.google.com/presentation/d/e/2PACX-x/pub?start=false').src, 'https://docs.google.com/presentation/d/e/2PACX-x/embed');
  assert.equal(parseEmbed('/files/slides.pdf').kind, 'pdf');
  for (const other of ['https://cocolab.jp/', 'https://notslideshare.net/a/b', 'javascript:alert(1)', 'text']) assert.equal(parseEmbed(other), null, other);
});
test('キーワード: 英語名・日本語名・別名・全角の違いを同じ語に解決する', () => {
  for (const n of ['Bluetooth Low Energy', 'bluetooth-low-energy', 'BLE', 'ＢＬＥ', 'Bluetooth', 'Bluetooth Low Energy（BLE）']) assert.equal(V.resolveKeyword(n)?.id, 'bluetooth-low-energy', n);
  assert.equal(V.resolveKeyword('Unknown'), undefined);
  assert.equal(V.similarKeywords('Turism')[0].id, 'tourism');
});
test('キーワード: 本文と似た論文から提案する', () => {
  const ids = V.suggestKeywords(V.readPaper(path.join(dir, 'papers/a.md'))).map((s) => s.keyword.id);
  assert.deepEqual(ids.slice(0, 2).sort(), ['bluetooth-low-energy', 'tourism']);
});
test('キーワード: 追加は重複を拒み、コメントと並び順を保つ', () => {
  assert.throws(() => V.addKeyword({ en: 'tourism' }), /重複/);
  assert.throws(() => V.addKeyword({ en: 'Sightseeing', ja: '観光' }), /重複/);
  V.addKeyword({ en: 'Sound Localization', ja: '音源定位' });
  assert.deepEqual(V.loadKeywords().map((k) => k.id), ['bluetooth-low-energy', 'sound-localization', 'tourism', 'yoga']);
  assert.match(fs.readFileSync(path.join(dir, 'keywords.yml'), 'utf8'), /^# 語彙/);
});
test('論文: キーワードの書き込みで他の内容を変えない', () => {
  const file = path.join(dir, 'papers/c.md');
  const before = fs.readFileSync(file, 'utf8');
  V.writeKeywords(V.readPaper(file), ['Yoga', 'Tourism']);
  assert.equal(fs.readFileSync(file, 'utf8'), before.replace('keywords: [Yoga]', 'keywords:\n  - Yoga\n  - Tourism'));
});
test('取り込み: BibTeX', () => {
  const d = fromBibtex('@inproceedings{bib:yamada_Topic_UBI90,\n author={山田 太郎 and Matsuda, Yuki},\n title={{A {BLE} Study}},\n booktitle="Proc. of X",\n pages={1--8}, month=sep, year=2026, doi={10.1/x\\_y}\n}');
  assert.deepEqual([d.title, d.date, d.type, d.authors, d.detail, d.doi, d.slug], ['A BLE Study', '2026-09', 'international', ['山田太郎', 'Yuki Matsuda'], 'pp.1-8', '10.1/x_y', 'yamada-topic-ubi90']);
  assert.throws(() => fromBibtex('hello'));
});
test('取り込み: DOI の情報は、論文誌なら公開日・会議なら開催初日を使う', () => {
  const base = { title: 'eat2pic', subtitle: ['An Eating System'], author: [{ given: 'Yugo', family: 'Nakamura' }], 'container-title': 'X', issued: { 'date-parts': [[2023]] }, 'published-online': { 'date-parts': [[2023, 3, 28]] } };
  assert.equal(fromCsl({ ...base, type: 'journal-article' }, '10.1/a').date, '2023-03-28');
  const c = fromCsl({ ...base, type: 'proceedings-article', event: { start: { 'date-parts': [[2023, 1, 9]] } } }, '10.1/a');
  assert.deepEqual([c.title, c.date, c.type, c.slug], ['eat2pic: An Eating System', '2023-01-09', 'international', 'nakamura-eat2pic-2023']);
  const ja = fromCsl({ title: '視聴履歴の統合', author: [{ family: '松田', given: '裕貴' }, { family: 'Yuki', given: 'Matsuda' }], 'container-title': '情報処理学会論文誌', volume: '65', number: '10', page: '1-9', issued: { 'date-parts': [[2024, 10, 15]] } }, '10.1/b');
  assert.deepEqual([ja.authors, ja.type, ja.detail, ja.date], [['松田裕貴'], 'journal', 'Vol.65, No.10, pp.1-9', '2024-10-15']);
  assert.match(ja.bibtex, /author=\{松田裕貴\}/);
});

const HEAD = 'ID,氏名,英語名,別表記,区分,肩書き,所属,URL,ページ,メモ';
const roster = (...lines) => M.parseMembers(`\ufeff${[HEAD, ...lines].join('\r\n')}\r\n`);
const matsuda = ['yukimat,松田裕貴,Yuki Matsuda,松田裕貴（岡山大学）,教員,,,,,', 'hiroki-matsuda,松田裕貴,Hiroki Matsuda,松田裕貴（読売テレビ）,研究員,,,,,'];
test('名簿: 引用符・空行・列の入れ替え・管理用の列を扱う', () => {
  const [a, b, ...rest] = roster(',"山田, 太郎",,"山田 太郎; Yamada Taro",,"「""主査""」",,,,秘密', ',,,,,,,,,', ',,Sergio De León,,学生,M1,,,なし,');
  assert.deepEqual([a.id, a.name, a.names, a.group, a.role, a.page], ['山田,太郎', '山田, 太郎', ['山田, 太郎', '山田 太郎', 'Yamada Taro'], '共著者', '「"主査"」', true]);
  assert.ok(!JSON.stringify(a).includes('秘密'));
  assert.deepEqual([b.id, b.name, b.sub, b.page], ['sergio-de-leon', 'Sergio De León', '', false]);
  assert.equal(rest.length, 0);
  assert.equal(M.parseMembers('ページ,URL,所属,肩書き,区分,別表記,英語名,氏名,ID\n,,,,,,,林虎太朗,')[0].name, '林虎太朗');
});
test('名簿: 誤りは行番号つきで知らせる', () => {
  assert.throws(() => M.parseMembers('ID,氏名\n'), /列「英語名」「別表記」/);
  assert.throws(() => M.parseMembers(`${HEAD}\n,\ufffd,,,,,,,,`), /UTF-8/);
  assert.throws(() => roster('a,山田,,,,,,,,', 'a,田中,,,,,,,,'), /3行目: ID「a」が2行目と重なって/);
  assert.throws(() => roster('a,,,,,,,,,'), /2行目: 氏名か英語名/);
  assert.throws(() => roster(',山田,,,,,,,off,'), /2行目: ページは/);
  assert.throws(() => roster(',山田,,,,,,example.jp,,'), /2行目: URL/);
  assert.throws(() => roster(',"山田,,,,,,,,'), /閉じていません/);
});
test('名簿: 日本語名・英語名・別表記を同じ人に対応づけ、同姓同名は @ID で分ける', () => {
  const d = M.directory(roster(...matsuda, ',𠮷村太斗,Taito Yoshimura,吉村太斗,,,,,,'));
  const ids = (...names) => d.authors(names, 'x').map((x) => x.member?.id);
  assert.deepEqual(ids('吉村太斗', 'yuki matsuda', '知らない人'), ['taito-yoshimura', 'yukimat', undefined]);
  assert.deepEqual(ids('松田裕貴@hiroki-matsuda', '𠮷村太斗', '松田裕貴'), ['hiroki-matsuda', 'taito-yoshimura', 'yukimat']);
  assert.equal(d.authors(['松田裕貴@hiroki-matsuda'], 'x')[0].name, '松田裕貴');
  assert.throws(() => ids('松田裕貴', '松田裕貴'), /同じ人（yukimat）.*「松田裕貴@hiroki-matsuda」/);
  assert.throws(() => ids('松田裕貴@nobody'), /「nobody」が名簿/);
  const recipients = '吉村太斗, 知らない人、松田裕貴（読売テレビ）, 松田裕貴（岡山大学）';
  assert.deepEqual(d.mentions(recipients).flatMap((x) => x.member?.id ?? []), ['taito-yoshimura', 'hiroki-matsuda', 'yukimat']);
  assert.equal(d.mentions(recipients).map((x) => x.text).join(''), recipients);
  assert.deepEqual(d.mentions(undefined), []);
});
test('名簿: 表記ゆれの疑いを見つける', () => {
  const list = roster(...matsuda, ',諏訪博彦,Hirohiko Suwa,,,,,,,', ',,Zolboo Damiran,,,,,,,');
  const near = (n) => M.similarMembers(n, list).map((m) => m.id);
  assert.deepEqual([near('Hiroiko Suwa'), near('Damiran Zolboo'), near('諏訪博産'), near('Taro Yamada'), near('山田太郎')], [['hirohiko-suwa'], ['zolboo-damiran'], ['hirohiko-suwa'], [], []]);
});
test('着任の境界: 年度のまとまりのうち、2024年度より前の最初のものに印が付く', () => {
  const at = (...fys) => E.withEra(fys.map((fy) => [fy, [fy]])).map((g) => g.era);
  assert.deepEqual(at(2026, 2024, 2023, 2020), [false, false, true, false]);
  assert.deepEqual(at(2026, 2022), [false, true]);
  assert.deepEqual([at(2026, 2024), at(2023, 2022)], [[false, false], [false, false]]); // 片側だけなら境界は出ない
});
test('統計: 会議シリーズ名と、同数を切り捨てない上位の一覧', () => {
  const names = [{ id: 'WISS2026' }, { id: '2025年度情報処理学会関西支部支部大会' }, { id: 'Japan UBI Symposium 2025' }, { id: 'SIG-SAI55' }, { id: '2026' }, { id: 'SeMI202601', series: 'IEICE SeMI' }];
  assert.deepEqual(names.map(T.seriesName), ['WISS', '情報処理学会関西支部支部大会', 'Japan UBI Symposium', 'SIG-SAI', '2026', 'IEICE SeMI']);
  const counts = new Map([['a', 1], ['b', 3], ['c', 2], ['d', 2], ['e', 0]]);
  assert.deepEqual(T.top(counts, 2).map((x) => x.key), ['b', 'c', 'd']);
  assert.deepEqual(T.top(counts, 9).map((x) => x.key), ['b', 'c', 'd', 'a']);
});
test('統計: 年度ごとの件数と、筆頭著者・受賞の内訳', () => {
  const [prof, student, partner] = ['教員・スタッフ', '学生（岡山大学）', '連携研究者'].map((group) => ({ group }));
  const paper = (fiscalYear, type, first, more) => ({ fiscalYear, date: `${fiscalYear}-06`, type, people: [{ name: 'x', member: first }], venue: 'IEEE Access（略称）', ...more });
  const papers = [paper(2026, ['journal', 'international'], student), paper(2026, ['domestic'], partner), paper(2024, ['journal'], prof), paper(2024, ['thesis'], undefined)];
  const of = (member) => [{ text: 'x', member }];
  // 論文の受賞は、受賞者（発表者など）ではなく論文の筆頭で数える
  const awards = [{ fiscalYear: 2026, paper: papers[0], people: of(partner) }, { fiscalYear: 2026, paper: papers[1], people: of(student) }, { fiscalYear: 2024, people: of(prof) }, { fiscalYear: 2024, people: [] }];
  const s = T.statistics({ papers, awards, projects: [{ papers: [] }, { id: 'p', papers: papers.slice(0, 1) }], keywords: [], conferences: [], organizations: [] }, { journal: 'J', international: 'I', domestic: 'D' });
  assert.deepEqual(s.years, [2024, 2025, 2026]);
  assert.deepEqual(s.tracks.map((t) => [t.id, ...t.years.map((y) => y.counts.join('+'))]), [['journal', '1+0', '0+0', '1+0'], ['international', '0+0', '0+0', '1+0'], ['domestic', '0+0', '0+0', '0+1'], ['others', '0+1', '0+0', '0+0']]);
  assert.deepEqual(s.tracks.map((t) => t.after), [2, 1, 1, 1]);
  assert.deepEqual(s.awards.years.map((y) => y.counts), [[1, 1], [0, 0], [1, 1]]);
  assert.deepEqual(s.projects.map((x) => [x.project.id, x.years, x.from, x.to]), [['p', [0, 0, 1], 2, 2]]);
  assert.deepEqual(s.journals, [{ key: 'IEEE Access', n: 2 }]);
});
test('統計: 着任前の論文は、筆頭が今の教員でも岡大研究室に数えない', () => {
  const paper = (fiscalYear) => ({ fiscalYear, date: `${fiscalYear}-06`, type: ['journal'], people: [{ name: 'x', member: { group: '教員・スタッフ' } }] });
  const s = T.statistics({ papers: [paper(2023), paper(2024)], awards: [], projects: [], keywords: [], conferences: [], organizations: [] }, { journal: 'J' });
  assert.deepEqual(s.tracks[0].years.map((y) => y.counts), [[0, 1], [1, 0]]); // [岡大研究室, そのほか]
  assert.equal(s.tracks[0].after, 1);
});
test('統計: 岡山大学の研究室の人', () => {
  const lab = (group, affiliation) => T.inLab({ group, affiliation });
  assert.deepEqual([lab('教員・スタッフ'), lab('学生（岡山大学）'), lab('インターンシップ生', 'Kasetsart University'), lab('卒業・修了生', '岡山大学')], [true, true, true, true]);
  assert.deepEqual([lab('学生（奈良先端大）'), lab('卒業・修了生', '奈良先端科学技術大学院大学'), lab('卒業・修了生'), lab('連携研究者', '岡山大学'), lab('研究員'), lab('共著者'), T.inLab(undefined)], [false, false, false, false, false, false, false]);
});
test('種別: 日付の呼び名は種別で変わり、無ければ「発表日」', () => {
  assert.deepEqual([['patent'], ['journal', 'international'], ['international'], ['thesis']].map(dateName), ['出願日', '公開日', '発表日', '発行年月']);
});
