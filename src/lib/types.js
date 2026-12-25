/** 論文の種別（content/papers/*.md の type に書く値と、画面に出す名前） */
export const TYPES = { journal: '論文誌・ジャーナル', international: '国際会議', domestic: '国内研究会', survey: 'サーベイ論文', preprint: 'プレプリント', book: '書籍・解説', thesis: '学位論文', patent: '特許', other: 'その他' };

/** 日付が表すもの */
const DATE_NAMES = { journal: '公開日', preprint: '公開日', book: '発行日', thesis: '発行年月', patent: '出願日' };
export const dateName = (types) => types.map((t) => DATE_NAMES[t]).find(Boolean) ?? '発表日';

