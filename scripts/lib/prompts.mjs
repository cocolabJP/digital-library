// 対話入力の共通部品
import * as p from '@clack/prompts';
import { addKeyword, label, loadKeywords, newTermCandidates, resolveKeyword, similarKeywords, suggestKeywords } from '../../src/lib/vocabulary.js';

export async function ask(prompt) {
  const v = await prompt;
  if (p.isCancel(v)) { p.cancel('中断しました。'); process.exit(130); }
  return typeof v === 'string' ? v.trim() : v;
}

export async function createKeyword(name) {
  const isJa = /[^\x00-\x7f]/.test(name);
  for (;;) {
    const en = await ask(p.text({ message: '英語名', initialValue: isJa ? '' : name, placeholder: 'Sound Localization', validate: (v) => (!/[a-z0-9]/i.test(v ?? '') ? '英数字で入力してください' : undefined) }));
    const same = resolveKeyword(en);
    if (same) { p.log.info(`既存の「${label(same)}」を使います`); return same; }
    const ja = await ask(p.text({ message: '日本語名（なければ空欄）', initialValue: isJa ? name : '', defaultValue: '' }));
    try {
      const k = addKeyword({ en, ja: ja || undefined });
      p.log.success(`語彙集に追加: ${label(k)}`);
      return k;
    } catch (err) { p.log.warn(err.message); }
  }
}

/** 提案から選ぶ → 語彙全体から探す・新しく加える、の順にキーワードを決める */
export async function chooseKeywords(paper, current = []) {
  p.intro(paper.data.title);
  const found = suggestKeywords(paper);
  const names = [...new Set([...current, ...found.map((s) => s.keyword.en)])];
  const why = new Map(found.map((s) => [s.keyword.en, s.hit ? `本文に「${s.hit}」` : '似た論文で使用']));
  let chosen = names.length ? await ask(p.multiselect({
    message: '付けるキーワード（スペースで選択、Enterで決定）',
    options: names.map((n) => ({ value: n, label: label(resolveKeyword(n) ?? { en: n }), hint: current.includes(n) ? '設定済み' : why.get(n) })),
    initialValues: current, required: false, maxItems: 14,
  })) : [];
  const fresh = newTermCandidates(paper);
  if (fresh.length) p.log.info(`語彙集に無い頻出語（追加の参考）: ${fresh.join(', ')}`);
  for (;;) {
    const q = await ask(p.text({ message: 'ほかに追加するキーワード（既存を検索・新規も可。なければ空欄でEnter）', defaultValue: '' }));
    if (!q) return [...new Set(chosen)];
    const exact = resolveKeyword(q);
    const near = exact ? [exact] : [...new Set([...loadKeywords().filter((k) => label(k).toLowerCase().includes(q.toLowerCase())).slice(0, 8), ...similarKeywords(q)])];
    const pick = exact ? exact.en : await ask(p.select({ message: `「${q}」`, options: [...near.map((k) => ({ value: k.en, label: label(k), hint: '既存' })), { value: '+', label: `「${q}」を新しいキーワードとして追加する` }, { value: '-', label: 'やめる' }] }));
    if (pick === '-') continue;
    const name = pick === '+' ? (await createKeyword(q)).en : pick;
    chosen = [...chosen, name];
    p.log.success(`選択: ${name}`);
  }
}
