// DOI・BibTeX から論文情報を取り出す
import { normalizeDate } from '../../src/lib/dates.js';
import { slugify } from '../../src/lib/vocabulary.js';

const JA = /[\u3040-\u30ff\u3400-\u9fff]/;
const clean = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export function parseBibtex(text) {
  const head = text.match(/@(\w+)\s*\{\s*([^,\s]+)\s*,/);
  if (!head) throw new Error('BibTeX を読み取れません（@article{key, … の形にしてください）');
  const fields = {};
  let i = head.index + head[0].length;
  while (i < text.length) {
    const m = /^[\s,]*([\w-]+)\s*=\s*/.exec(text.slice(i));
    if (!m) break;
    i += m[0].length;
    let value = '';
    if (text[i] === '{') {
      let depth = 0;
      const from = i + 1;
      do { if (text[i] === '{' && text[i - 1] !== '\\') depth++; if (text[i] === '}' && text[i - 1] !== '\\') depth--; i++; } while (depth && i < text.length);
      if (depth) throw new Error(`BibTeX の ${m[1]} の括弧が閉じていません`);
      value = text.slice(from, i - 1);
    } else if (text[i] === '"') { const end = text.indexOf('"', i + 1); value = text.slice(i + 1, end); i = end + 1; }
    else { value = /^[^,}\s]*/.exec(text.slice(i))[0]; i += value.length; }
    fields[m[1].toLowerCase()] = value.replace(/[{}]/g, '').replace(/\\([&%_#$])/g, '$1').replace(/\s+/g, ' ').trim();
  }
  return { type: head[1].toLowerCase(), key: head[2], fields };
}

const personName = (a) => {
  const [last, first] = a.split(/,\s*/);
  if (!first) return JA.test(a) ? a.replace(/\s+/g, '') : a;
  return JA.test(a) ? last + first : `${first} ${last}`;
};
const detail = ({ volume, number, article, pages }) => [volume && `Vol.${volume}`, number && `No.${number}`, article && `Article No.${article}`, pages && `pp.${pages.replace(/\s*[-–—]+\s*/, '-')}`].filter(Boolean).join(', ');
const MONTHS = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');

export function fromBibtex(text) {
  const { type, key, fields: f } = parseBibtex(text);
  const mi = MONTHS.indexOf((f.month ?? '').slice(0, 3).toLowerCase()) + 1 || Number(f.month) || 0;
  const venue = f.journal ?? f.booktitle ?? f.school ?? f.publisher ?? '';
  return {
    title: f.title ?? '',
    date: normalizeDate(f.date ?? (mi ? `${f.year}-${mi}` : f.year)) ?? '',
    type: type === 'article' ? 'journal' : /thesis/.test(type) ? 'thesis' : JA.test(venue + f.title) ? 'domestic' : 'international',
    authors: (f.author ?? '').split(/\s+and\s+/).filter(Boolean).map(personName),
    venue, detail: detail({ ...f, article: f['article-number'] }),
    doi: (f.doi ?? f.url?.match(/doi\.org\/(10\..+)$/)?.[1] ?? '').replace(/^https?:\/\/doi\.org\//, ''),
    slug: slugify(key.replace(/^bib:/, '').replace(/_/g, '-')), bibtex: text.trim(),
  };
}

const dateParts = (v) => { const p = v?.['date-parts']?.[0]; return p?.[0] ? normalizeDate(p.join('-')) : null; };

export function fromCsl(j, doi) {
  const first = (v) => clean(Array.isArray(v) ? v[0] : v);
  // 国内 DOI（JaLC）は種別が無く、著者が日本語表記とローマ字表記の両方で入っている
  const journal = /journal/.test(j.type ?? '') || (!j.type && /論文誌|ジャーナル|学会誌|Journal|Transactions/i.test(first(j['container-title'])));
  const ja = (j.author ?? []).filter((a) => JA.test(`${a.family}${a.given}`));
  const people = ja.length && ja.length * 2 === j.author.length ? ja : (j.author ?? []);
  const authors = people.map((a) => a.literal ?? a.name ?? (JA.test(`${a.family}${a.given}`) ? `${a.family ?? ''}${a.given ?? ''}` : [a.given, a.family].filter(Boolean).join(' ')));
  const subtitle = first(j.subtitle);
  const main = first(j.title);
  const title = subtitle && !main.includes(subtitle) ? `${main}: ${subtitle}` : main;
  const venue = first(j['container-title']);
  // 論文誌は公開日、会議は開催初日を優先する
  const event = dateParts(j.event?.start) ?? null;
  const date = (journal ? [dateParts(j['published-online']), dateParts(j['published-print']), dateParts(j.issued)] : [event, dateParts(j['published-print']), dateParts(j.issued), dateParts(j['published-online'])]).find(Boolean) ?? '';
  const f = { volume: j.volume, number: j.issue ?? j.number, article: j['article-number'], pages: j.page };
  const year = date.slice(0, 4);
  const word = title.split(/[^A-Za-z0-9]+/).find((w) => w.length > 2 && !/^(the|and|for|with|from|toward|towards|using)$/i.test(w)) ?? 'paper';
  const family = slugify(j.author?.[0]?.family ?? '') || 'cocolab';
  const key = `${family}_${word}_${year}`;
  const names = people.map((a) => a.literal ?? a.name ?? (JA.test(`${a.family}${a.given}`) ? [`${a.family ?? ''}${a.given ?? ''}`] : [a.family, a.given]).filter(Boolean).join(', ')).join(' and ');
  const rows = { author: names, title: `{${title}}`, [journal ? 'journal' : 'booktitle']: venue, volume: f.volume, number: f.number ?? f.article, pages: f.pages?.replace(/-+/, '--'), year, url: `https://doi.org/${doi}`, doi };
  const bibtex = `@${journal ? 'article' : 'inproceedings'}{bib:${key},\n${Object.entries(rows).filter(([, v]) => v).map(([k, v]) => `  ${k}={${v}}`).join(',\n')}\n}`;
  return { title, date, type: journal ? 'journal' : JA.test(title) ? 'domestic' : 'international', authors, venue, detail: detail(f), doi, slug: slugify(key.replace(/_/g, '-')), bibtex, abstract: clean(j.abstract).replace(/^abstract\s*/i, '') };
}

async function japaneseTitle(doi) {
  try {
    const res = await fetch(`https://api.japanlinkcenter.org/dois/${doi}`, { signal: AbortSignal.timeout(15_000) });
    return (await res.json()).data?.title_list?.find((t) => JA.test(t.title))?.title;
  } catch { return undefined; } // 題名は後から直せるので、取得できなくても続ける
}

export async function fromDoi(input) {
  const doi = input.trim().replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:\s*)/i, '');
  if (!/^10\.\d{4,}\/\S+$/.test(doi)) throw new Error(`「${input}」は DOI として読み取れません`);
  const res = await fetch(`https://doi.org/${doi}`, { headers: { Accept: 'application/vnd.citationstyles.csl+json' }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`DOI の情報を取得できませんでした（HTTP ${res.status}）`);
  const csl = await res.json();
  if ((csl.author ?? []).some((a) => JA.test(`${a.family}${a.given}`)) && !JA.test(String(csl.title))) csl.title = (await japaneseTitle(doi)) ?? csl.title;
  return fromCsl(csl, doi);
}
