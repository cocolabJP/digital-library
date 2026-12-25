// 統計ページの集計
import { isAfter } from './era.js';

const MAIN = ['journal', 'international', 'domestic'];
/** 岡山大学の研究室の人。卒業・修了生はほかの大学の人もいるので、名簿の所属で見分ける */
const LAB = ['教員・スタッフ', '学生（岡山大学）', 'インターンシップ生'];
export const inLab = (m) => !!m && (LAB.includes(m.group) || (m.group === '卒業・修了生' && !!m.affiliation?.includes('岡山大学')));
/** 岡山大学の研究室ができる前の論文は、著者が今の研究室の人でも数えない */
const ledByLab = (p) => isAfter(p) && inLab(p.people[0]?.member);
/** 受賞は、対象の論文の筆頭著者で見分ける。論文ページが無ければ、受賞者の先頭の人を筆頭とみなす */
const awardedToLab = (a) => ledByLab(a.paper ?? a);

/** 会議のシリーズ名。登録が無ければ、会議名から年や回数を除いて使う */
export const seriesName = (c) => c.series ?? (c.id.replace(/^\d{4}年度/, '').replace(/\s*\d{2,6}$/, '').trim() || c.id);

/** 多い順の上位。最後の順位が同数のときは、同数のものをすべて含める */
export function top(counts, limit) {
  const list = [...counts].map(([key, n]) => ({ key, n })).sort((a, b) => b.n - a.n);
  return list.filter((x) => x.n >= (list[limit - 1]?.n ?? 1));
}
const tally = (list) => { const n = new Map(); for (const x of list) n.set(x, (n.get(x) ?? 0) + 1); return n; };

export function statistics({ papers, awards, projects, keywords, conferences, organizations }, typeNames) {
  const fys = papers.map((p) => p.fiscalYear);
  const first = Math.min(...fys);
  const years = Array.from({ length: Math.max(...fys) - first + 1 }, (_, i) => first + i);

  /** 年度ごとに、parts で分けた件数を数える */
  const stack = (list, parts) => years.map((year) => {
    const mine = list.filter((x) => x.fiscalYear === year);
    const counts = parts.map((part) => mine.filter((x) => part.test(x)).length);
    return { year, n: mine.length, counts };
  });
  const lead = (test) => [{ name: '岡大研究室が筆頭', test }, { name: 'そのほかが筆頭', test: (x) => !test(x) }];
  const others = papers.filter((p) => !p.type.some((t) => MAIN.includes(t)));
  const after = (list) => list.filter(isAfter).length;
  const track = (id, name, list, parts) => ({ id, name, parts: parts.map((p) => p.name), years: stack(list, parts), n: list.length, after: after(list) });
  const perYear = (list) => years.map((y) => list.filter((p) => p.fiscalYear === y).length);

  return {
    years,
    tracks: [
      ...MAIN.map((t) => track(t, typeNames[t], papers.filter((p) => p.type.includes(t)), lead(ledByLab))),
      ...(others.length ? [track('others', 'そのほか（解説・特許など）', others, lead(ledByLab))] : []),
    ].filter((t) => t.n),
    awards: track('awards', '受賞', awards, lead(awardedToLab)),
    projects: projects.filter((x) => x.papers.length).map((x) => {
      const n = perYear(x.papers);
      return { project: x, years: n, from: n.findIndex(Boolean), to: n.findLastIndex(Boolean) };
    }).sort((a, b) => a.from - b.from || a.to - b.to),
    keywords: top(new Map(keywords.map((k) => [k, k.papers.length])), 8).map(({ key, n }) => ({ keyword: key, n, years: perYear(key.papers) })),
    journals: top(tally(papers.filter((p) => p.type.includes('journal') && p.venue).map((p) => p.venue.replace(/\s*[（(][^（()）]*[）)]$/, ''))), 4),
    conferences: top(conferences.reduce((n, c) => n.set(seriesName(c), (n.get(seriesName(c)) ?? 0) + c.papers.length), new Map()), 4),
    organizations: top(new Map(organizations.map((o) => [o, o.papers.length])), 4),
  };
}
