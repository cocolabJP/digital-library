// キーワード語彙集（content/keywords.yml）の読み込み・名寄せ・候補提案
import fs from 'node:fs';
import path from 'node:path';
import { parse, parseDocument } from 'yaml';

export const CONTENT = path.resolve(process.env.CONTENT_DIR ?? 'content');
export const KEYWORDS_FILE = path.join(CONTENT, 'keywords.yml');
export const PAPERS_DIR = path.join(CONTENT, 'papers');

export const fold = (s) => String(s).normalize('NFKC').toLowerCase().replace(/[\s_\-‐–—/]+/g, ' ').trim();
export const slugify = (s) =>
  String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const label = (k) => (k.ja ? `${k.en}（${k.ja}）` : k.en);
const names = (k) => [k.id, k.en, k.ja, label(k), ...(k.ja?.split(/[,、]\s*/) ?? []), ...(k.aliases ?? [])].filter(Boolean);

let cache;
export function loadKeywords() {
  const mtime = fs.statSync(KEYWORDS_FILE).mtimeMs;
  if (cache?.mtime !== mtime) cache = { mtime, list: parse(fs.readFileSync(KEYWORDS_FILE, 'utf8')) ?? [] };
  return cache.list;
}

/** 英語名・日本語名・別名・ID のどれで書かれていても語彙の1件に解決する */
export function resolveKeyword(name, list = loadKeywords()) {
  const key = fold(name);
  // 正式名を別名より優先する（例: "Eye Tracking" が他の語の別名でも正式名が勝つ）
  return list.find((k) => [k.id, k.en, k.ja, label(k)].some((n) => n && fold(n) === key)) ?? list.find((k) => names(k).some((n) => fold(n) === key));
}

export function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const t = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = t;
    }
  }
  return row[b.length];
}

/** 綴りが近い、または一方が他方を含む既存キーワード */
export function similarKeywords(name, list = loadKeywords(), limit = 3, min = 0.65) {
  const q = fold(name);
  return list
    .map((k) => {
      const score = Math.max(...names(k).map((n) => {
        const f = fold(n);
        const near = 1 - distance(q, f) / Math.max(q.length, f.length);
        const short = Math.min(q.length, f.length);
        return (q.includes(f) || f.includes(q)) && short >= (/[a-z]/.test(q) ? 4 : 2) ? Math.max(near, 0.7) : near;
      }));
      return { keyword: k, score };
    })
    .filter((x) => x.score >= min)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.keyword);
}

export function addKeyword({ en, ja, aliases = [], id }) {
  const list = loadKeywords();
  const clash = [en, ja, ...aliases].filter(Boolean).map((n) => [n, resolveKeyword(n, list)]).find(([, k]) => k);
  if (clash) throw new Error(`「${clash[0]}」は既存のキーワード「${label(clash[1])}」と重複しています`);
  const entry = { id: id || slugify(en), en, ...(ja && { ja }), ...(aliases.length && { aliases }) };
  if (!entry.id) throw new Error('英語名から ID を作れません。英語名を英数字で指定するか --id を付けてください');
  if (list.some((k) => k.id === entry.id)) throw new Error(`ID「${entry.id}」は既に使われています`);
  const doc = parseDocument(fs.readFileSync(KEYWORDS_FILE, 'utf8'));
  // 英語名のアルファベット順を保って挿入する
  const at = list.findIndex((k) => k.en.localeCompare(en, 'en') > 0);
  const node = doc.createNode(entry);
  if (at < 0) doc.contents.items.push(node);
  else doc.contents.items.splice(at, 0, node);
  fs.writeFileSync(KEYWORDS_FILE, doc.toString({ lineWidth: 0 }));
  cache = undefined;
  return entry;
}

/* ---- 論文ファイル ---- */
export function readPaper(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${path.relative('.', file)}: 先頭に --- で囲んだ情報（front matter）がありません`);
  const doc = parseDocument(m[1]);
  if (doc.errors.length) throw new Error(`${path.relative('.', file)}: ${doc.errors[0].message}`);
  return { file, slug: path.basename(file, '.md'), doc, data: doc.toJS() ?? {}, body: m[2] };
}
export const readPapers = () => fs.readdirSync(PAPERS_DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort().map((f) => readPaper(path.join(PAPERS_DIR, f)));

export function writeKeywords(paper, keywords) {
  const { doc, body, file } = paper;
  const node = doc.createNode(keywords);
  node.flow = false;
  if (doc.has('keywords')) doc.set('keywords', node);
  else doc.add(doc.createPair('keywords', node));
  if (doc.get('bibtex', true)) doc.get('bibtex', true).type = 'BLOCK_LITERAL';
  fs.writeFileSync(file, `---\n${doc.toString({ lineWidth: 0 })}---\n${body.startsWith('\n') ? '' : '\n'}${body}`);
}

/* ---- 候補の提案 ---- */
const STOP = new Set('a an and are as at based be been by can for from has have in into is it its of on or our over such than that the their these this those to toward towards using via was we were which while with within without show shows shown propose proposed proposes method methods system systems study paper approach result results use used user users data model models evaluate evaluation experiment experiments performance accuracy new two three one also both however analysis'.split(' '));
const JA = /[\u3400-\u9fff\u30a0-\u30ff々ー]+/g;

function tokens(text) {
  const t = text.normalize('NFKC').toLowerCase();
  const out = (t.match(/[a-z][a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map((w) => (w.length > 4 ? w.replace(/(ies|es|s)$/, '') : w));
  for (const run of t.match(JA) ?? []) for (let i = 0; i < run.length - 1; i++) out.push(run.slice(i, i + 2));
  return out;
}
const bodyText = (p) => p.body.replace(/https?:\/\/\S+/g, ' ').replace(/^#+ .*$/gm, ' ');
const vector = (p) => {
  const v = new Map();
  const add = (list, w) => list.forEach((t) => v.set(t, (v.get(t) ?? 0) + w));
  add(tokens(p.data.title ?? ''), 3);
  add(tokens(bodyText(p)), 1);
  return v;
};

function matcher(name) {
  const n = name.normalize('NFKC').toLowerCase();
  if (/[^\x00-\x7f]/.test(n)) return (t) => t.split(n).length - 1;
  const re = new RegExp(`(?<![a-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]+')}(?:s|es)?(?![a-z0-9])`, 'g');
  return (t) => (t.match(re) ?? []).length;
}

/**
 * 既存キーワードから論文に合いそうなものを順位付けする。
 * 1) 題名・本文にキーワード名や別名が出てくるか  2) 内容が似た既存論文に付いているか
 */
export function suggestKeywords(paper, { papers = readPapers(), list = loadKeywords(), limit = 12 } = {}) {
  const others = papers.filter((p) => p.slug !== paper.slug);
  const docs = others.map((p) => ({ p, v: vector(p), kw: new Set((p.data.keywords ?? []).map((k) => resolveKeyword(k, list)?.id)) }));
  const df = new Map();
  for (const { v } of docs) for (const t of v.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  const idf = (t) => Math.log((docs.length + 1) / ((df.get(t) ?? 0) + 1));
  const weigh = (v) => {
    const w = new Map([...v].map(([t, n]) => [t, (1 + Math.log(n)) * idf(t)]));
    const len = Math.hypot(...w.values()) || 1;
    return new Map([...w].map(([t, x]) => [t, x / len]));
  };
  const me = weigh(vector(paper));
  const mine = new Set(paper.data.projects ?? []);
  const near = docs
    .map(({ p, v, kw }) => {
      const w = weigh(v);
      let s = 0;
      for (const [t, x] of me) s += x * (w.get(t) ?? 0);
      if ((p.data.projects ?? []).some((x) => mine.has(x))) s += 0.15;
      return { s, kw };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, 8);
  const total = near.reduce((n, x) => n + x.s, 0) || 1;

  const title = (paper.data.title ?? '').normalize('NFKC').toLowerCase();
  const text = bodyText(paper).normalize('NFKC').toLowerCase();
  return list
    .map((k) => {
      let inTitle = 0;
      let inBody = 0;
      let hit;
      for (const n of new Set(names(k).filter((n) => n.length > 1 && n !== k.id))) {
        const f = matcher(n);
        const a = f(title);
        const b = f(text);
        if (a + b && !hit) hit = n;
        inTitle += a;
        inBody += b;
      }
      const similar = near.reduce((n, x) => n + (x.kw.has(k.id) ? x.s : 0), 0) / total;
      const score = 0.35 * Math.min(1, inTitle) + 0.35 * (inBody ? Math.min(1, 0.4 + 0.2 * Math.log2(inBody)) : 0) + 0.8 * similar;
      return { keyword: k, score, hit, similar };
    })
    .filter((x) => x.score >= 0.15)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** 語彙に無い、本文に繰り返し出てくる語句（新規キーワードの種） */
export function newTermCandidates(paper, { list = loadKeywords(), limit = 8 } = {}) {
  const text = `${paper.data.title ?? ''}. ${paper.data.title ?? ''}. ${bodyText(paper)}`.normalize('NFKC');
  const count = new Map();
  const add = (t, w = 1) => count.set(t, (count.get(t) ?? 0) + w);
  for (const m of text.matchAll(/[\u4e00-\u9fff\u30a0-\u30ff々ー]{4,14}/g)) if (!/^[ー・]|本研究|本稿|提案手法|手法|可能性|有効性|結果$/.test(m[0])) add(m[0]);
  // 語彙名の一部でしかない断片（"bluetooth low" など）は候補にしない
  const known = list.flatMap((k) => names(k).map(fold));
  for (const s of text.split(/[.,;:()\u3000-\u303f\uff00-\uffef]|[^\x00-\x7f]/)) {
    const w = s.trim().split(/\s+/).filter(Boolean);
    for (let n = 2; n <= 3; n++) for (let i = 0; i + n <= w.length; i++) {
      const g = w.slice(i, i + n);
      if (g.every((x) => /^[A-Za-z][A-Za-z-]+$/.test(x) && !STOP.has(x.toLowerCase()))) add(g.join(' ').toLowerCase());
    }
  }
  const terms = [...count].filter(([t, n]) => n >= 3 && !known.some((x) => x.includes(fold(t).replace(/s$/, ''))));
  return terms
    .filter(([t, n]) => !terms.some(([u, m]) => u !== t && u.includes(t) && m >= n))
    .sort((a, b) => b[1] * b[0].length - a[1] * a[0].length)
    .slice(0, limit)
    .map(([t]) => t);
}

const KANA_KANJI = /[ぁ-んァ-ヶ一-龠]/;
/** 一覧とワードクラウドで使う短い名前。日本語名を優先し、併記された略語や英語は省く。 */
export function shortName(k) {
  const parts = (k.ja ?? '').split(/[,、]\s*/).filter(Boolean);
  return parts.find((x) => KANA_KANJI.test(x)) ?? [...parts, k.en].sort((a, b) => a.length - b.length)[0];
}
/** 短い名前のほかの呼び名（英語名・略語） */
export function otherNames(k) {
  const short = shortName(k);
  return [k.en, ...(k.ja ?? '').split(/[,、]\s*/)].filter((x) => x && x !== short).join(' / ');
}
