#!/usr/bin/env node
// キーワードの提案・追加・整理。使い方は `npm run keywords` で表示。
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import * as p from '@clack/prompts';
import { PAPERS_DIR, addKeyword, label, loadKeywords, newTermCandidates, readPaper, readPapers, resolveKeyword, similarKeywords, suggestKeywords, writeKeywords } from '../src/lib/vocabulary.js';
import { ask, chooseKeywords, createKeyword } from './lib/prompts.mjs';

const HELP = `使い方: npm run keywords -- <コマンド>

  suggest <論文>         既存キーワードから合いそうなものを提案し、選んで論文に書き込む
          --apply N      対話せず上位N件を追加する
  add "英語名" "日本語名"  語彙集に新しいキーワードを追加（--alias "別名" は複数指定可）
  sync                   論文に書かれた未登録キーワードを、既存語への置き換えか新規追加で解決する
  list [語句]            語彙集と使用件数を表示
  check                  未登録・未使用・よく似たキーワードを点検

<論文> は content/papers/ のファイル名（例: yamashita-stepby-hci220）`;

const { values, positionals } = parseArgs({ allowPositionals: true, options: { apply: { type: 'string' }, alias: { type: 'string', multiple: true }, id: { type: 'string' }, help: { type: 'boolean', short: 'h' } } });
const [command, ...args] = positionals;
const tty = process.stdin.isTTY && process.stdout.isTTY;

function findPaper(name) {
  if (!name) throw new Error('論文のファイル名を指定してください');
  const file = [name, path.join(PAPERS_DIR, name), path.join(PAPERS_DIR, `${name}.md`)].find((f) => f.endsWith('.md') && fs.existsSync(f));
  if (file) return readPaper(file);
  const near = fs.readdirSync(PAPERS_DIR).filter((f) => f.includes(name)).slice(0, 5);
  throw new Error(`論文「${name}」が見つかりません${near.length ? `。候補: ${near.join(', ')}` : ''}`);
}
const unknownIn = (paper) => (paper.data.keywords ?? []).filter((k) => !resolveKeyword(k));
const usage = () => {
  const n = new Map();
  for (const paper of readPapers()) for (const k of paper.data.keywords ?? []) { const id = resolveKeyword(k)?.id; if (id) n.set(id, (n.get(id) ?? 0) + 1); }
  return n;
};

const commands = {
  async suggest() {
    const paper = findPaper(args[0]);
    const current = (paper.data.keywords ?? []).map((k) => resolveKeyword(k)?.en ?? k);
    if (values.apply) {
      const n = Number(values.apply);
      if (!Number.isInteger(n) || n < 1) throw new Error('--apply には1以上の整数を指定してください');
      const picks = suggestKeywords(paper).map((s) => s.keyword.en).filter((k) => !current.includes(k)).slice(0, n);
      writeKeywords(paper, [...current, ...picks]);
      console.log(`${paper.slug} に追加しました: ${picks.join(', ') || 'なし'}`);
    } else if (tty) {
      const chosen = await chooseKeywords(paper, current);
      writeKeywords(paper, chosen);
      p.outro(`${path.relative('.', paper.file)} を更新しました（${chosen.length}件）`);
    } else {
      console.log(paper.data.title);
      console.log(`現在: ${current.join(', ') || 'なし'}\n\n既存キーワードの候補:`);
      for (const s of suggestKeywords(paper)) console.log(`${current.includes(s.keyword.en) ? '✓' : ' '} ${s.score.toFixed(2)}  ${label(s.keyword)}${s.hit ? `  … 本文に「${s.hit}」` : '  … 似た論文で使用'}`);
      const fresh = newTermCandidates(paper);
      if (fresh.length) console.log(`\n語彙集に無い頻出語: ${fresh.join(', ')}`);
    }
  },
  add() {
    const [en, ja] = args;
    if (!en) throw new Error('例: npm run keywords -- add "Sound Localization" "音源定位"');
    const near = similarKeywords(en).concat(ja ? similarKeywords(ja) : []);
    const k = addKeyword({ en, ja, aliases: values.alias, id: values.id });
    console.log(`追加しました: ${label(k)}（id: ${k.id}）`);
    if (near.length) console.log(`参考: よく似た既存キーワードがあります → ${[...new Set(near)].map(label).join(' / ')}`);
  },
  async sync() {
    const todo = readPapers().map((paper) => ({ paper, unknown: unknownIn(paper) })).filter((x) => x.unknown.length);
    if (!todo.length) return console.log('未登録のキーワードはありません。');
    const decided = new Map();
    for (const { paper, unknown } of todo) {
      for (const name of unknown) {
        if (decided.has(name)) continue;
        const near = similarKeywords(name);
        if (!tty) { console.log(`${paper.slug}: 「${name}」${near.length ? ` → 近い既存キーワード: ${near.map(label).join(' / ')}` : ''}`); continue; }
        const pick = await ask(p.select({
          message: `「${name}」は未登録です（${paper.slug}）`,
          options: [...near.map((k) => ({ value: k.en, label: `既存の「${label(k)}」に置き換える` })), { value: '+', label: '新しいキーワードとして追加する' }, { value: '-', label: 'この論文から外す' }],
        }));
        decided.set(name, pick === '+' ? (await createKeyword(name)).en : pick === '-' ? null : pick);
      }
      if (tty) writeKeywords(paper, [...new Set(paper.data.keywords.map((k) => (decided.has(k) ? decided.get(k) : (resolveKeyword(k)?.en ?? k))).filter(Boolean))]);
    }
    if (!tty) process.exitCode = 1;
    else p.outro('すべて解決しました');
  },
  list() {
    const n = usage();
    const q = args[0]?.normalize('NFKC').toLowerCase();
    for (const k of loadKeywords()) if (!q || [label(k), ...(k.aliases ?? [])].join(' ').toLowerCase().includes(q)) console.log(`${String(n.get(k.id) ?? 0).padStart(4)}  ${label(k)}`);
  },
  check() {
    const n = usage();
    const list = loadKeywords();
    const unknown = readPapers().flatMap((paper) => unknownIn(paper).map((k) => `${paper.slug}: ${k}`));
    const none = readPapers().filter((paper) => !paper.data.keywords?.length).map((paper) => paper.slug);
    const pairs = list.flatMap((k, i) => similarKeywords(k.en, list.slice(i + 1).map((o) => ({ ...o, aliases: [] })), 5, 0.8).map((o) => `${label(k)} / ${label(o)}`));
    const show = (title, items) => console.log(`\n${title}: ${items.length}件${items.map((x) => `\n  - ${x}`).join('')}`);
    console.log(`語彙 ${list.length}語`);
    show('未登録のキーワード', unknown);
    show('キーワードが無い論文', none);
    show('使われていないキーワード', list.filter((k) => !n.has(k.id)).map(label));
    show('綴りが似ている組（統合の検討用）', pairs);
    if (unknown.length) process.exitCode = 1;
  },
};

try {
  if (values.help || !commands[command]) { console.log(HELP); if (command && !values.help) process.exitCode = 1; }
  else await commands[command]();
} catch (err) {
  console.error(`エラー: ${err.message}`);
  process.exitCode = 1;
}
