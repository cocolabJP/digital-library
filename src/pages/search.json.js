import { library } from '../lib/data.js';
export async function GET() {
  const { papers } = await library();
  const text = (p) => [p.title, p.people.flatMap((x) => [x.name, ...(x.member?.names ?? [])]).join(' '), p.venue, p.conferences.map((c) => c.id).join(' '), p.keywords.flatMap((k) => [k.label, ...(k.aliases ?? [])]).join(' '), p.projects.map((x) => x.title).join(' '), p.organizations.map((o) => o.label).join(' '), p.awards.map((a) => a.name).join(' '), p.date, (p.entry.body ?? '').replace(/https?:\/\/\S+|^#+ .*$/gm, ' ')].filter(Boolean).join(' ').normalize('NFKC').toLowerCase().replace(/\s+/g, ' ');
  return Response.json(Object.fromEntries(papers.map((p) => [p.id, text(p)])));
}
