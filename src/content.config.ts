import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { fiscalYearProblem, normalizeDate } from './lib/dates.js';
import { parseMembers } from './lib/members.js';
import { TYPES } from './lib/types.js';
import { resolveKeyword, similarKeywords, label } from './lib/vocabulary.js';

const date = z.union([z.string(), z.number(), z.date()]).transform((v, ctx) => {
  const d = normalizeDate(v);
  if (!d) ctx.addIssue({ code: 'custom', message: `日付「${v}」を読み取れません。2026-09-15 / 2026-09 / 2026 のいずれかで書いてください。` });
  return d ?? '';
});
const many = z.union([z.string(), z.number(), z.array(z.union([z.string(), z.number()]))]).nullish()
  .transform((v) => (v == null ? [] : [v].flat().map((x) => String(x).trim()).filter(Boolean)));
const people = z.union([z.string(), z.array(z.string())]).nullish()
  .transform((v) => (v == null ? [] : Array.isArray(v) ? v : v.split(/[,，、]/)).map((x) => x.trim()).filter(Boolean));
const keywords = many.transform((names, ctx) => {
  const ids = names.map((name) => {
    const k = resolveKeyword(name);
    if (k) return k.id;
    const near = similarKeywords(name).map(label);
    ctx.addIssue({ code: 'custom', message: `キーワード「${name}」は語彙集にありません。${near.length ? `近い既存キーワード: ${near.join(' / ')}。` : ''}「npm run keywords -- sync」で置き換え・追加できます。` });
    return '';
  });
  return [...new Set(ids)];
});
const type = z.enum(Object.keys(TYPES) as [keyof typeof TYPES]);
const link = z.object({ label: z.string(), url: z.string() });
const slide = z.union([z.string(), z.object({ url: z.string(), title: z.string().optional() })]).transform((s) => (typeof s === 'string' ? { url: s, title: undefined } : s));

const award = z.object({ name: z.string(), date: date.optional(), event: z.string().optional(), by: z.string().optional(), recipients: z.string().optional(), url: z.string().optional() });

const papers = defineCollection({
  loader: glob({ base: './content/papers', pattern: ['*.md', '!_*.md'] }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date,
    fiscalYear: z.number().int().optional(),
    type: z.union([type, z.array(type).min(1)]).transform((t) => [t].flat()),
    status: z.enum(['in-press', 'just-accepted', 'to-be-updated']).optional(),
    draft: z.boolean().default(false),
    authors: people,
    venue: z.string().nullish(),
    detail: z.string().nullish(),
    location: z.string().nullish(),
    conferences: many,
    keywords,
    projects: many,
    organizations: many,
    collaborative: z.boolean().default(false),
    doi: z.string().nullish().transform((d) => d?.replace(/^(https?:\/\/(dx\.)?doi\.org\/|doi:)/i, '')),
    pdf: z.string().nullish(),
    links: z.array(link).nullish().transform((v) => v ?? []),
    slides: z.union([slide.transform((s) => [s]), z.array(slide)]).nullish().transform((v) => v ?? []),
    awards: z.array(award).nullish().transform((v) => v ?? []),
    image: image().optional(),
    bibtex: z.string().nullish(),
  }).strict().superRefine((p, ctx) => {
    const message = p.date && fiscalYearProblem(p.date, p.fiscalYear);
    if (message) ctx.addIssue({ code: 'custom', path: ['fiscalYear'], message });
  }),
});

const projects = defineCollection({
  loader: glob({ base: './content/projects', pattern: ['*.md', '!_*.md'] }),
  schema: ({ image }) => z.object({ title: z.string(), image: image().optional(), keywords }).strict(),
});
const profiles = defineCollection({ loader: glob({ base: './content/members', pattern: ['*.md', '!_*.md'] }), schema: z.object({}) });
// 名簿の誤りは例外にせずデータとして渡し、library() で投げる。開発中もブラウザに説明が出るようにするため
const members = defineCollection({
  loader: file('content/members.csv', { parser: (text) => { try { return parseMembers(text); } catch (e) { return [{ id: 'problem', problem: (e as Error).message }]; } } }),
  schema: z.record(z.string(), z.any()),
});

const yaml = (path: string) => file(path, { parser: (text) => (parse(text) ?? []).map((x: any, i: number) => ({ id: String(i), ...x })) });
const organizations = defineCollection({
  loader: yaml('content/organizations.yml'),
  schema: ({ image }) => z.object({ id: z.string(), en: z.string(), ja: z.string().optional(), url: z.string().optional(), links: z.array(link).default([]), image: image().optional() }).strict(),
});
const conferences = defineCollection({
  loader: yaml('content/conferences.yml'),
  schema: ({ image }) => z.object({ id: z.string(), name: z.string().optional(), series: z.string().optional(), start: date.optional(), end: date.optional(), place: z.string().optional(), url: z.string().optional(), image: image().optional() }).strict(),
});
const keywordList = defineCollection({
  loader: yaml('content/keywords.yml'),
  schema: z.object({ id: z.string().regex(/^[a-z0-9-]+$/), en: z.string(), ja: z.string().optional(), aliases: z.array(z.string()).default([]) }).strict(),
});
const awards = defineCollection({ loader: yaml('content/awards.yml'), schema: award.extend({ id: z.string(), title: z.string().optional(), date }) });

export const collections = { papers, projects, members, profiles, organizations, conferences, keywords: keywordList, awards };
