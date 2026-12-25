#!/usr/bin/env node
// 名簿（content/members.csv）と論文の著者名を照らし合わせる。使い方は `npm run members -- --help`
import fs from 'node:fs';
import path from 'node:path';
import { COAUTHOR, csvLine, directory, parseCsv, parseMembers, similarMembers, splitAuthor } from '../src/lib/members.js';
import { CONTENT, readPapers } from '../src/lib/vocabulary.js';

const HELP = `使い方: npm run members -- [コマンド]

  （なし）          名簿に無い著者と、同姓同名の人を表示
  add               名簿に無い著者をまとめて名簿の末尾に追加（表記ゆれの疑いがある人は除く）
  add "名前" ...    指定した著者だけを追加`;
const FILE = path.join(CONTENT, 'members.csv');
const JA = /[\u3040-\u30ff\u3400-\u9fff\u{20000}-\u{2ffff}]/u;

try {
  const [command, ...wanted] = process.argv.slice(2);
  if (['-h', '--help'].includes(command)) { console.log(HELP); process.exit(); }
  if (command && command !== 'add') throw new Error(`「${command}」というコマンドはありません。\n\n${HELP}`);
  const text = fs.readFileSync(FILE, 'utf8');
  const members = parseMembers(text);
  const people = directory(members);

  const strangers = new Map();
  for (const p of readPapers()) {
    const authors = [p.data.authors ?? []].flat().flatMap((a) => a.split(/[,，、]/)).map((a) => a.trim()).filter(Boolean);
    for (const { name, member } of people.authors(authors, `content/papers/${p.slug}.md`)) if (!member) strangers.set(name, [...(strangers.get(name) ?? []), p.slug]);
  }

  if (command === 'add') {
    const unknown = wanted.filter((n) => !strangers.has(n));
    if (unknown.length) throw new Error(`「${unknown.join('」「')}」は、名簿に登録済みか、論文の著者にいません。`);
    const names = wanted.length ? wanted : [...strangers.keys()].filter((n) => !similarMembers(n, members).length);
    if (names.length) {
      const header = parseCsv(text.replace(/^\ufeff/, ''))[0];
      const eol = text.includes('\r\n') ? '\r\n' : '\n';
      const lines = names.map((n) => csvLine(header.map((h) => (h === (JA.test(n) ? '氏名' : '英語名') ? n : h === '区分' ? COAUTHOR : ''))));
      fs.writeFileSync(FILE, text.replace(/(\r?\n)*$/, eol) + lines.join(eol) + eol);
      console.log(`名簿に追加しました: ${names.join('、')}`);
      for (const n of names) strangers.delete(n);
    } else console.log('追加する著者はいませんでした。');
  }

  if (strangers.size) {
    console.log(`\n名簿に無い著者 ${strangers.size}名`);
    for (const [n, slugs] of strangers) {
      const near = similarMembers(n, members);
      console.log(`  ${n}（${slugs.join(', ')}）${near.length ? `\n    → ${near.map((m) => `「${m.name}」さん（${m.id}）`).join('・')}の表記ゆれなら、名簿の「別表記」に書き足してください。別の人なら npm run members -- add "${n}"` : ''}`);
    }
  } else if (!command) console.log(`論文の著者は全員、名簿にいます（名簿は${members.length}名）。`);

  const same = Map.groupBy(members.flatMap((m) => [...new Set(m.names)].map((n) => [n, m])), ([n]) => n);
  for (const [n, list] of same) if (list.length > 1 && !command) console.log(`\n同姓同名: ${n} … 論文に「${n}」とだけ書くと ${list[0][1].id} になります。ほかの人は ${list.slice(1).map(([, m]) => `「${n}@${m.id}」`).join('')} と書いてください。`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
