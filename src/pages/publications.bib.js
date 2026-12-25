import { library } from '../lib/data.js';
export async function GET() {
  const { papers } = await library();
  return new Response(papers.filter((p) => p.bibtex).map((p) => p.bibtex.trim()).join('\n\n') + '\n', { headers: { 'Content-Type': 'application/x-bibtex; charset=utf-8' } });
}
