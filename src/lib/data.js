// 全コレクションを読み込み、相互の参照を解決する
import { getCollection } from 'astro:content';
import { fiscalYear, sortKey } from './dates.js';
import { directory } from './members.js';
import { thumbFit } from './thumbs.js';
import { TYPES } from './types.js';
import { fold, label } from './vocabulary.js';

export { TYPES };
export const STATUS = { 'in-press': '出版準備中', 'just-accepted': '採択・公開直後', 'to-be-updated': '情報更新予定' };

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** サイト内 URL（公開先のサブパスを付ける） */
export const href = (p) => (/^\/(?!\/)/.test(p) ? base + p : p);

const byDateDesc = (a, b) => sortKey(b.date).localeCompare(sortKey(a.date)) || (a.conferences[0]?.id ?? '').localeCompare(b.conferences[0]?.id ?? '') || a.title.localeCompare(b.title, 'ja');

let memo;
export function library() {
  if (import.meta.env.DEV) return load();
  return (memo ??= load());
}

async function load() {
  const [papersRaw, projectsRaw, orgsRaw, confsRaw, kwRaw, awardsRaw, membersRaw, profilesRaw] = await Promise.all(['papers', 'projects', 'organizations', 'conferences', 'keywords', 'awards', 'members', 'profiles'].map((c) => getCollection(c)));
  const index = (list, make) => new Map(list.map((e) => [e.id, { ...e.data, id: e.id, entry: e, ...make(e), papers: [] }]));
  const keywords = index(kwRaw, (e) => ({ label: label(e.data), href: href(`/keywords/${e.id}/`) }));
  const projects = index(projectsRaw, (e) => ({ href: href(`/projects/${e.id}/`) }));
  const organizations = index(orgsRaw, (e) => ({ label: label(e.data), href: href(`/organizations/${e.id}/`) }));
  // 会議のページは無いので、その会議の論文を検索した一覧へつなぐ
  const search = (name) => href(`/?q=${encodeURIComponent(name)}`);
  const conferences = index(confsRaw, (e) => ({ href: search(e.id) }));

  const find = (map, name, file, kind, hint) => {
    const hit = map.get(name) ?? [...map.values()].find((x) => [x.id, x.title, x.en, x.ja, x.label].some((n) => n && fold(n) === fold(name)));
    if (!hit) throw new Error(`content/papers/${file}.md: ${kind}「${name}」が見つかりません。${hint}`);
    return hit;
  };
  const conference = (name) => {
    if (!conferences.has(name)) conferences.set(name, { id: name, href: search(name), papers: [] });
    return conferences.get(name);
  };

  const problem = membersRaw.find((e) => e.data.problem)?.data.problem;
  if (problem) throw new Error(problem);
  const members = membersRaw.map((e) => ({ ...e.data, href: href(`/members/${e.id}/`), papers: [], awards: [] })).sort((a, b) => a.order - b.order); // Astro は ID 順で返すので、名簿の順に戻す
  const people = directory(members);
  for (const e of profilesRaw) {
    const m = members.find((x) => x.id === e.id);
    if (!m) throw new Error(`content/members/${e.id}.md: 名簿（content/members.csv）に ID「${e.id}」の人がいません。ファイル名を名簿の ID に合わせてください。`);
    m.profile = e;
  }

  const credited = (a) => ({ ...a, people: people.mentions(a.recipients) });
  const papers = papersRaw
    .filter((e) => import.meta.env.DEV || !e.data.draft)
    .map((e) => ({
      ...e.data,
      id: e.id,
      entry: e,
      href: href(`/papers/${e.id}/`),
      people: people.authors(e.data.authors, `content/papers/${e.id}.md`),
      awards: e.data.awards.map(credited),
      year: Number(e.data.date.slice(0, 4)),
      fiscalYear: fiscalYear(e.data.date) ?? e.data.fiscalYear,
      keywords: e.data.keywords.map((k) => keywords.get(k)),
      projects: e.data.projects.map((p) => find(projects, p, e.id, 'プロジェクト', 'content/projects/ のファイル名（.md を除く）で指定してください。')),
      organizations: e.data.organizations.map((o) => find(organizations, o, e.id, '連携機関', 'content/organizations.yml に追加してください。')),
      conferences: e.data.conferences.map(conference),
    }))
    .sort(byDateDesc);
  for (const p of papers) {
    p.authors = p.people.map((x) => x.name);
    for (const { member } of p.people) member?.papers.push(p);
  }
  const strangers = new Set(papers.flatMap((p) => p.people.filter((x) => !x.member).map((x) => x.name)));
  if (strangers.size && !import.meta.env.DEV) console.warn(`[名簿] 個人ページの無い著者が${strangers.size}名います（${[...strangers].join('、')}）。npm run members で確認・追加できます。`);
  // 代表図が無い論文は所属プロジェクトの図、プロジェクトは論文の図で補う
  for (const p of papers) p.thumb = p.image ?? p.projects.find((x) => x.image)?.image;
  for (const p of papers) for (const key of ['keywords', 'projects', 'organizations', 'conferences']) for (const x of p[key]) x.papers.push(p);

  for (const x of projects.values()) x.thumb = x.image ?? x.papers.find((p) => p.image)?.image;
  await Promise.all([...papers, ...projects.values()].map(async (x) => { x.fit = await thumbFit(x.thumb); }));

  const awards = [
    ...papers.flatMap((p) => p.awards.map((a) => ({ ...a, date: a.date ?? p.date, fiscalYear: a.date ? (fiscalYear(a.date) ?? Number(a.date)) : p.fiscalYear, paper: p, title: p.title, href: p.href }))),
    ...awardsRaw.map((e) => ({ ...credited(e.data), fiscalYear: fiscalYear(e.data.date) ?? Number(e.data.date), href: e.data.url })),
  ].sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date)));
  for (const a of awards) for (const m of new Set(a.people.map((x) => x.member))) m?.awards.push(a);

  const used = (m) => [...m.values()];
  return { papers, keywords: used(keywords), projects: used(projects), organizations: used(organizations), conferences: used(conferences), awards, members };
}

/** 引用文（題名の前後を分けて返す） */
export function citation(p) {
  const where = [p.venue, p.detail, p.location].filter(Boolean).join(', ');
  const [y, m] = p.date.split('-');
  const ja = /[ぁ-んァ-ヶ一-龠]/.test(p.title) || p.type.includes('domestic');
  return { before: `${p.authors.join(', ')}: “`, title: p.title, after: `,” ${where}${where ? ', ' : ''}${ja && m ? `${y}年${+m}月` : y}.` };
}

/** 共通のキーワード（珍しいものほど重い）とプロジェクトで関連論文を選ぶ */
export function related(paper, papers, limit = 5) {
  const mine = new Set(paper.keywords);
  return papers
    .filter((p) => p.id !== paper.id)
    .map((p) => {
      const shared = p.keywords.filter((k) => mine.has(k));
      const score = shared.reduce((n, k) => n + 1 / Math.log2(1 + k.papers.length), 0) + (p.projects.some((x) => paper.projects.includes(x)) ? 1.5 : 0);
      return { paper: p, shared, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || byDateDesc(a.paper, b.paper))
    .slice(0, limit);
}

const tally = (list) => {
  const n = new Map();
  for (const x of list) n.set(x, (n.get(x) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1]);
};

/** 詳細ページの横に出す、論文の件数・種別・時期 */
const paperFacts = (papers) => ({
  first: papers.at(-1)?.date,
  last: papers[0]?.date,
  types: Object.entries(TYPES).map(([id, name]) => ({ id, name, n: papers.filter((p) => p.type.includes(id)).length })).filter((t) => t.n),
});

/** 個人ページの横に出す情報 */
export const memberFacts = (m) => {
  const coauthors = tally(m.papers.flatMap((p) => p.people.map((x) => x.member)).filter((x) => x && x !== m && x.page)).map(([member, n]) => ({ member, n }));
  const ranked = coauthors.length > 10 && coauthors[0].n > 1; // 差がつかないうちは順位にせず全員を出す
  return {
    ...paperFacts(m.papers),
    keywords: tally(m.papers.flatMap((p) => p.keywords)).slice(0, 12).map(([k]) => k),
    projects: tally(m.papers.flatMap((p) => p.projects)).map(([x]) => x),
    ranked,
    coauthors: ranked ? coauthors.slice(0, 10) : coauthors,
  };
};

/** プロジェクトページの横に出す情報を、登録済みの論文から集計する */
export function projectFacts(x, { projects, keywords }) {
  const kw = (y) => {
    const n = new Map(tally(y.papers.flatMap((p) => p.keywords)));
    for (const id of y.keywords) { const k = keywords.find((z) => z.id === id); if (k?.papers.length && !n.has(k)) n.set(k, 0); }
    return n;
  };
  const mine = kw(x);
  const near = projects
    .filter((y) => y !== x)
    .map((y) => ({ project: y, score: [...kw(y).keys()].filter((k) => mine.has(k)).reduce((n, k) => n + 1 / Math.log2(1 + k.papers.length), 0) }))
    .sort((a, b) => b.score - a.score || (b.project.papers[0]?.date ?? '').localeCompare(a.project.papers[0]?.date ?? ''));
  const shared = near.filter((y) => y.score > 0).slice(0, 4);
  return {
    ...paperFacts(x.papers),
    keywords: [...mine.keys()].slice(0, 12),
    organizations: tally(x.papers.flatMap((p) => p.organizations)).map(([o]) => o),
    awards: x.papers.flatMap((p) => p.awards.map((a) => ({ ...a, date: a.date ?? p.date, paper: p }))).sort((a, b) => sortKey(b.date).localeCompare(sortKey(a.date))),
    related: (shared.length ? shared : near.slice(0, 3)).map((y) => y.project),
    isRelated: shared.length > 0,
  };
}
