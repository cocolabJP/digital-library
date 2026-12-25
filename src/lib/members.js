// 名簿（content/members.csv）の読み込みと、論文の著者名から人を引く処理
import { distance, fold, slugify } from './vocabulary.js';

export const COAUTHOR = '共著者';
const COLUMNS = { ID: 'id', 氏名: 'ja', 英語名: 'en', 別表記: 'aliases', 区分: 'group', 肩書き: 'role', 所属: 'affiliation', URL: 'url', ページ: 'page' };
const PAGE = { '': true, あり: true, なし: false };

/** 名前の照合に使うキー。空白・全角半角・大文字小文字の違いは無視する */
export const nameKey = (s) => fold(s).replace(/ /g, '');

export function parseCsv(text) {
  const rows = [[]];
  let cell = '';
  let quoted = false;
  const endCell = () => { rows.at(-1).push(cell.trim()); cell = ''; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && !cell.trim()) { cell = ''; quoted = true; }
    else if (c === ',') endCell();
    else if (c === '\n') { endCell(); rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  if (quoted) throw new Error('" で始まる欄が閉じていません。');
  endCell();
  return rows;
}
export const csvLine = (cells) => cells.map((c) => (/[",\r\n]/.test(c) ? `"${c.replaceAll('"', '""')}"` : c)).join(',');

/** 名簿の本文を人の一覧に変える。COLUMNS に無い列は、名簿の管理用としてサイトには渡さない */
export function parseMembers(text) {
  const fail = (message) => { throw new Error(`content/members.csv: ${message}`); };
  if (text.includes('\ufffd')) fail('文字コードが UTF-8 ではありません。Excel では「CSV UTF-8（コンマ区切り）」を選んで保存してください。');
  let rows;
  try { rows = parseCsv(text.replace(/^\ufeff/, '')); } catch (e) { fail(e.message); }
  const header = rows[0];
  const missing = Object.keys(COLUMNS).filter((c) => !header.includes(c));
  if (missing.length) fail(`1行目に列「${missing.join('」「')}」がありません。`);
  const seen = new Map();
  return rows.slice(1).flatMap((cells, i) => {
    if (!cells.some(Boolean)) return [];
    const line = `${i + 2}行目`;
    const row = Object.fromEntries(Object.entries(COLUMNS).map(([name, key]) => [key, cells[header.indexOf(name)] ?? '']));
    const { ja, en } = row;
    if (!ja && !en) fail(`${line}: 氏名か英語名のどちらかを書いてください。`);
    if (row.id && !/^[a-z0-9-]+$/.test(row.id)) fail(`${line}: ID「${row.id}」には半角の英小文字・数字・ハイフンだけが使えます。`);
    if (!(row.page in PAGE)) fail(`${line}: ページは空欄か「なし」にしてください（「${row.page}」と書かれています）。`);
    if (row.url && !/^https?:\/\//.test(row.url)) fail(`${line}: URL は https:// から書いてください（「${row.url}」と書かれています）。`);
    const id = row.id || slugify(en) || ja.replace(/[\s/／]+/g, '');
    if (seen.has(id)) fail(`${line}: ID「${id}」が${seen.get(id)}と重なっています。ID の列に別の値を書いてください。`);
    seen.set(id, line);
    const aliases = row.aliases.split(/[;；]/).map((x) => x.trim()).filter(Boolean);
    return [{ ...row, id, order: i, name: ja || en, sub: ja ? en : '', names: [ja, en, ...aliases].filter(Boolean), group: row.group || COAUTHOR, page: PAGE[row.page] }];
  });
}

/** 著者欄の「松田裕貴@hiroki-matsuda」を、表示する名前と名簿の ID に分ける */
export const splitAuthor = (raw) => { const [name, id] = raw.split('@').map((x) => x.trim()); return { name, id }; };

export function directory(members) {
  const byId = new Map(members.map((m) => [m.id, m]));
  const byName = new Map();
  for (const m of members) for (const k of new Set(m.names.map(nameKey))) byName.set(k, [...(byName.get(k) ?? []), m]);
  const find = (name) => byName.get(nameKey(name)) ?? [];
  return {
    /** 同姓同名のときは、名簿で上にある人から順に返す */
    find,
    /** 論文の著者欄を人に対応づける。名簿に無い著者は member が undefined になる */
    authors(list, where) {
      const used = new Map();
      return list.map((raw) => {
        const { name, id } = splitAuthor(raw);
        if (id !== undefined && !byId.has(id)) throw new Error(`${where}: 著者「${raw}」の ID「${id}」が名簿（content/members.csv）にありません。`);
        const member = id === undefined ? find(name)[0] : byId.get(id);
        if (member && used.has(member)) {
          const others = find(name).filter((m) => m !== member).map((m) => `${name}@${m.id}`);
          throw new Error(`${where}: 著者「${used.get(member)}」と「${raw}」が、名簿では同じ人（${member.id}）です。${others.length ? `同姓同名の人は「${others.join('」「')}」のように、名前の後に @ID を付けてください。` : ''}`);
        }
        if (member) used.set(member, raw);
        return { name, member };
      });
    },
    /** 受賞者の欄（「、」「,」区切りの文字列）を、名前と区切りに分けて人に対応づける。つなげると元の文字列に戻る */
    mentions: (text) => (text ?? '').split(/([,，、]\s*)/).filter(Boolean).map((text) => ({ text, member: find(text)[0] })),
  };
}

/** 綴りが近い、名簿の人（誤記や表記ゆれの疑い） */
export function similarMembers(name, members) {
  const q = [...nameKey(name)];
  const latin = q.every((c) => c < '\x80');
  const words = (s) => fold(s).split(' ').sort().join('');
  return members.filter((m) => m.names.some((n) => {
    const k = [...nameKey(n)];
    return latin ? words(n) === words(name) || distance(q, k) <= 2 : q.length > 2 && q.length === k.length && distance(q, k) === 1;
  }));
}
