#!/usr/bin/env node
// 論文ファイルを新しく作る。
//   npm run new                         対話形式
//   npm run new -- --doi 10.1145/xxxx   DOI から
//   npm run new -- --bib paper.bib      BibTeX ファイルから（- で標準入力）
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import * as p from '@clack/prompts';
import { Document } from 'yaml';
import { fiscalYear, normalizeDate } from '../src/lib/dates.js';
import { parseEmbed } from '../src/lib/embeds.js';
import { TYPES, dateName } from '../src/lib/types.js';
import { CONTENT, PAPERS_DIR, label, readPaper, readPapers, slugify, suggestKeywords, writeKeywords } from '../src/lib/vocabulary.js';
import { fromBibtex, fromDoi } from './lib/import.mjs';
import { ask, chooseKeywords } from './lib/prompts.mjs';


export function render(d) {
  const front = Object.fromEntries(Object.entries({
    title: d.title, date: d.date, fiscalYear: d.fiscalYear, type: d.type, draft: d.draft || undefined, authors: d.authors.join(', '), venue: d.venue, detail: d.detail, location: d.location,
    conferences: d.conferences?.length ? d.conferences : undefined, keywords: [], doi: d.doi, pdf: d.pdf, slides: d.slides?.length ? d.slides : undefined, image: d.image, bibtex: d.bibtex ? `${d.bibtex.trim()}\n` : undefined,
  }).filter(([, v]) => v !== undefined && v !== ''));
  const doc = new Document(front);
  if (d.bibtex) doc.get('bibtex', true).type = 'BLOCK_LITERAL';
  return `---\n${doc.toString({ lineWidth: 0 })}---\n\n## Abstract\n\n${d.abstract || ''}\n`;
}

async function main() {
  const { values: v } = parseArgs({ options: { doi: { type: 'string' }, bib: { type: 'string' } } });
  const tty = process.stdin.isTTY && process.stdout.isTTY;
  if (!tty && !v.doi && !v.bib) throw new Error('対話できない環境では --doi か --bib を指定してください');
  if (tty) p.intro('論文を追加します');

  let d = { title: '', date: '', type: 'domestic', authors: [], venue: '', detail: '', doi: '', bibtex: '', slug: '', abstract: '' };
  let { doi, bib } = v;
  if (!doi && !bib) {
    const from = await ask(p.select({ message: '何をもとに作りますか', options: [{ value: 'doi', label: 'DOI' }, { value: 'bib', label: 'BibTeX ファイル' }, { value: 'manual', label: '手入力' }] }));
    if (from === 'doi') doi = await ask(p.text({ message: 'DOI', placeholder: '10.1145/3580784' }));
    if (from === 'bib') bib = await ask(p.text({ message: 'BibTeX ファイルのパス' }));
  }
  if (doi) d = await fromDoi(doi);
  if (bib) d = { ...d, ...fromBibtex(fs.readFileSync(bib === '-' ? 0 : bib, 'utf8')) };

  const same = d.doi && readPapers().find((x) => String(x.data.doi ?? '').toLowerCase() === d.doi.toLowerCase());
  if (same) throw new Error(`この DOI は登録済みです: ${path.relative('.', same.file)}`);

  if (tty) {
    const text = (message, initialValue, required, check) => ask(p.text({ message, initialValue: initialValue ?? '', defaultValue: '', validate: (x) => (required && !x?.trim() ? '入力してください' : x?.trim() ? check?.(x.trim()) : undefined) }));
    d.title = await text('題名', d.title, true);
    d.type = await ask(p.select({ message: '種別', initialValue: d.type, options: Object.entries(TYPES).map(([value, name]) => ({ value, label: name })) }));
    d.date = normalizeDate(await text(`${dateName([d.type])}（2026-09-15 / 2026-09 / 2026）`, d.date, true, (x) => (normalizeDate(x) ? undefined : '日付として読み取れません')));
    if (fiscalYear(d.date) === null) {
      const y = Number(d.date);
      d.fiscalYear = await ask(p.select({ message: '月が分からないため、年度を選んでください', options: [{ value: y - 1, label: `${y - 1}年度（${y}年1〜3月）` }, { value: y, label: `${y}年度（${y}年4〜12月）` }] }));
    }
    d.authors = (await text('著者（カンマ区切り）', d.authors.join(', '), true)).split(/[,，、]/).map((x) => x.trim()).filter(Boolean);
    d.venue = await text('掲載誌・会議録の名前', d.venue);
    d.detail = await text('巻号・ページ', d.detail);
    d.conferences = (await text('会議の略称（例: UbiComp2026。複数はカンマ区切り）', '')).split(/[,，]/).map((x) => x.trim()).filter(Boolean);
    d.pdf = await text('PDF の URL', '');
    d.slides = [await text('スライドの URL か埋め込みコード（SlideShare / Speaker Deck / ドクセル / Google スライド / PDF）', '', false, (x) => (parseEmbed(x) ? undefined : '対応していない URL です'))].filter(Boolean);
    const image = await text('代表図の画像ファイル（パス）', '', false, (x) => (fs.existsSync(x) ? undefined : 'ファイルがありません'));
    d.slug = slugify(await text('ファイル名（URL にもなります。英数字）', d.slug || slugify(`${d.title} ${d.date.slice(0, 4)}`).slice(0, 60), true, (x) => (!slugify(x) ? '英数字で入力してください' : fs.existsSync(path.join(PAPERS_DIR, `${slugify(x)}.md`)) ? '同じ名前の論文があります' : undefined)));
    if (image) {
      const name = `${d.slug}${path.extname(image).toLowerCase()}`;
      fs.copyFileSync(image, path.join(CONTENT, 'images', name), fs.constants.COPYFILE_EXCL);
      d.image = `../images/${name}`;
    }
  }
  const file = path.join(PAPERS_DIR, `${d.slug}.md`);
  fs.writeFileSync(file, render(d), { flag: 'wx' });
  const paper = readPaper(file);
  if (tty) {
    writeKeywords(paper, await chooseKeywords(paper));
    p.outro(`${path.relative('.', file)} を作りました。要旨は本文に書けます。「npm run dev」で確認できます。`);
  } else {
    console.log(`作成: ${path.relative('.', file)}\nキーワード候補: ${suggestKeywords(paper).map((s) => label(s.keyword)).join(', ') || 'なし'}\n「npm run keywords -- suggest ${d.slug}」で設定できます。${d.date && fiscalYear(d.date) === null ? `\n注意: 月が分からず年度が決まりません。date を月まで書くか、fiscalYear（年度）を追加してください。` : ''}`);
  }
}

if (import.meta.main ?? process.argv[1] === import.meta.filename) {
  main().catch((err) => {
    console.error(`エラー: ${err.code === 'EEXIST' ? `${err.path ?? err.dest} は既にあります` : err.message}`);
    process.exitCode = 1;
  });
}
