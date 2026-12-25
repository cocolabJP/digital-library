// スライド・動画の URL を埋め込み用 URL に変換する
import fs from 'node:fs';
import path from 'node:path';

const CACHE_FILE = path.resolve('content/embeds.json');
// /slideshow/<名前>/<数字ID> 形式は公式の oEmbed が受け付けないため、ID を使う形に直す
const slideshareUrl = (u) => { const id = new URL(u).pathname.match(/^\/slideshow\/[^/]+\/(\d+)/)?.[1]; return id ? `https://www.slideshare.net/slideshow/embed_code/${id}` : u; };
const OEMBED = [
  [/(^|\.)slideshare\.net$/, (u) => `https://www.slideshare.net/api/oembed/2?format=json&url=${encodeURIComponent(slideshareUrl(u))}`],
  [/(^|\.)speakerdeck\.com$/, (u) => `https://speakerdeck.com/oembed.json?url=${encodeURIComponent(u)}`],
  [/(^|\.)docswell\.com$/, (u) => `https://www.docswell.com/service/oembed?format=json&url=${encodeURIComponent(u)}`],
];
const NAMES = [[/slideshare\.net$/, 'SlideShare'], [/speakerdeck\.com$/, 'Speaker Deck'], [/docswell\.com$/, 'ドクセル'], [/docs\.google\.com$/, 'Google スライド'], [/canva\.com$/, 'Canva'], [/youtu\.be$|youtube(-nocookie)?\.com$/, 'YouTube'], [/vimeo\.com$/, 'Vimeo']];
const provider = (host) => NAMES.find(([re]) => re.test(host))?.[1] ?? host.replace(/^www\./, '');

/** 通信なしで判定できるもの。スライド共有サービスの通常ページは needsLookup を返す。 */
export function parseEmbed(input) {
  const pasted = String(input).trim();
  const src = pasted.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i)?.[1].replace(/&amp;/g, '&');
  const url = src ?? pasted;
  if (/^\/[^/].*\.pdf$/i.test(url)) return { kind: 'pdf', src: url, url, ratio: 4 / 3, provider: 'PDF' };
  let u;
  try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  const host = u.hostname;
  const name = provider(host);
  const is = (d) => host === d || host.endsWith(`.${d}`);

  if (is('youtu.be') || is('youtube.com') || is('youtube-nocookie.com')) {
    const id = is('youtu.be') ? u.pathname.slice(1).split('/')[0] : (u.searchParams.get('v') ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)?.[1]);
    if (!/^[\w-]{11}$/.test(id ?? '')) return null;
    const start = parseInt(u.searchParams.get('t') ?? u.searchParams.get('start') ?? '', 10);
    return { kind: 'video', src: `https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ''}`, url: `https://www.youtube.com/watch?v=${id}`, ratio: 16 / 9, provider: name };
  }
  if (is('vimeo.com')) {
    const id = u.pathname.match(/(\d+)/)?.[1];
    return id ? { kind: 'video', src: `https://player.vimeo.com/video/${id}`, url, ratio: 16 / 9, provider: name } : null;
  }
  if (is('slideshare.net') && /\/embed_code\/(key\/)?\w+/.test(u.pathname)) return { kind: 'slide', src: url.replace(/^http:/, 'https:'), url, ratio: 595 / 485, provider: name };
  if (is('speakerdeck.com') && u.pathname.startsWith('/player/')) return { kind: 'slide', src: url, url, ratio: 16 / 9, provider: name };
  if (is('docswell.com') && /\/embed\/?$/.test(u.pathname)) return { kind: 'slide', src: url, url, ratio: 16 / 9, provider: name };
  if (host === 'docs.google.com' && u.pathname.startsWith('/presentation/')) {
    const id = u.pathname.match(/^\/presentation\/d\/((?:e\/)?[\w-]+)/)?.[1];
    return id ? { kind: 'slide', src: `https://docs.google.com/presentation/d/${id}/embed`, url, ratio: 16 / 9.6, provider: name } : null;
  }
  if (OEMBED.some(([re]) => re.test(host)) && u.pathname.split('/').filter(Boolean).length >= 2) return { kind: 'slide', url, provider: name, needsLookup: true };
  if (/\.pdf$/i.test(u.pathname)) return { kind: 'pdf', src: url, url, ratio: 4 / 3, provider: 'PDF' };
  // 埋め込みコードとして貼られたものは、そのまま使う
  if (src) return { kind: 'slide', src: url, url, ratio: 16 / 9, provider: name };
  return null;
}

/** 新しいタブで開くことを示すアイコン（読み上げ用の説明つき） */
export const NEW_TAB = '<svg class="icon ext" viewBox="0 0 24 24" role="img" aria-label="新しいタブで開きます"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

const readCache = () => { try { return JSON.parse(fs.readFileSync(CACHE_FILE, 'utf8')); } catch { return {}; } };
const pending = new Map();

async function lookup(url) {
  const hit = readCache()[url];
  if (hit) return hit;
  const [, endpoint] = OEMBED.find(([re]) => re.test(new URL(url).hostname));
  const res = await fetch(endpoint(url), { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const j = await res.json();
  const src = j.html?.match(/src=["']([^"']+)["']/)?.[1].replace(/&amp;/g, '&').replace(/^\/\//, 'https://');
  if (!src?.startsWith('https://')) throw new Error('埋め込みURLが応答に含まれていません');
  const entry = { src, title: j.title, ratio: j.width && j.height ? +(j.width / j.height).toFixed(4) : +(j.ratio ?? 16 / 9).toFixed(4) };
  // 取得結果は保存し、次回以降のビルドを通信なしで行えるようにする
  const next = { ...readCache(), [url]: entry };
  fs.writeFileSync(CACHE_FILE, JSON.stringify(Object.fromEntries(Object.entries(next).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
  return entry;
}

/** 埋め込めないときは src なしで返す（表示側はリンクになる） */
export async function resolveEmbed(input) {
  const e = parseEmbed(input);
  if (!e?.needsLookup) return e;
  if (!pending.has(e.url)) pending.set(e.url, lookup(e.url).catch((err) => {
    pending.delete(e.url);
    console.warn(`[slides] ${e.url} の埋め込み情報を取得できませんでした（${err.message}）。リンクとして表示します。`);
    return null;
  }));
  const found = await pending.get(e.url);
  return { kind: e.kind, url: e.url, provider: e.provider, ...(found ?? {}) };
}

const attr = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const NOUN = { slide: 'スライド', video: '動画', pdf: 'PDF' };

export function embedHtml(e, { title, url = (u) => u } = {}) {
  const name = title ?? e.title ?? NOUN[e.kind];
  const open = `<a href="${attr(url(e.url))}" target="_blank" rel="noopener">${e.kind === 'pdf' ? 'PDFを開く' : `${e.provider}で開く`}${NEW_TAB}</a>`;
  if (!e.src) return `<p class="embed-missing">${attr(name)} ${open}</p>`;
  return `<figure class="embed embed-${e.kind}"><div class="embed-frame" style="aspect-ratio:${e.ratio}"><iframe src="${attr(url(e.src))}" title="${attr(name)}" loading="lazy" allowfullscreen allow="fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><figcaption>${open}</figcaption></figure>`;
}
