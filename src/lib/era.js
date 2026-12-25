// 岡山大学に着任した時期。一覧・受賞・統計は、ここを境に前と後を分けて見せる。年度で比べるので、4月以外にはできない
export const ERA = { fiscalYear: 2024, label: '2024年4月 岡山大学に着任', after: '2024年4月以降', before: '2024年3月以前' };
export const isAfter = (x) => x.fiscalYear >= ERA.fiscalYear;

/** 新しい順に並んだ年度ごとのまとまりに、境界の位置（着任前の最初のまとまり）の印を付ける */
export function withEra(groups) {
  const at = groups.findIndex(([fy]) => fy < ERA.fiscalYear);
  return groups.map(([fy, list], i) => ({ fy, list, era: at > 0 && i === at }));
}
