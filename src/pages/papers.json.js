// 研究室サイトなど外部から業績データを使うための書き出し
import { library } from '../lib/data.js';
export async function GET({ site }) {
  const { papers } = await library();
  return Response.json(papers.map((p) => ({
    id: p.id, url: site ? new URL(p.href, site).href : p.href, title: p.title, date: p.date, fiscalYear: p.fiscalYear, type: p.type, status: p.status, authors: p.authors, venue: p.venue, detail: p.detail, location: p.location,
    conferences: p.conferences.map((c) => c.id), keywords: p.keywords.map((k) => k.en), projects: p.projects.map((x) => x.id), organizations: p.organizations.map((o) => o.id),
    doi: p.doi, pdf: p.pdf, links: p.links, slides: p.slides.map((s) => s.url), awards: p.entry.data.awards,
  })));
}
