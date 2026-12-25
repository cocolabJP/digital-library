// 日付は精度つきの文字列で扱う: "2026" / "2026-09" / "2026-09-15"

export function normalizeDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const text = String(value ?? '').normalize('NFKC').trim();
  const m = text.match(/^(\d{4})(?:\s*[-/.年]\s*(\d{1,2})(?:\s*[-/.月]\s*(\d{1,2})\s*日?|\s*月)?|\s*年)?$/);
  if (!m) return null;
  const [, y, mo, d] = m;
  if (mo && (+mo < 1 || +mo > 12)) return null;
  if (d && (+d < 1 || +d > new Date(Date.UTC(+y, +mo, 0)).getUTCDate())) return null;
  return [y, mo?.padStart(2, '0'), d?.padStart(2, '0')].filter(Boolean).join('-');
}

/** 並べ替え用キー。月日が不明な部分は 00 とみなす。 */
export const sortKey = (date) => (date ? `${date}-00-00`.slice(0, 10) : '0000-00-00');

/** 年度（4月〜翌年3月）。月が不明なら決められないので null を返す。 */
export function fiscalYear(date) {
  const [y, m] = date.split('-').map(Number);
  return m ? (m < 4 ? y - 1 : y) : null;
}

/** 論文に書かれた date と fiscalYear の食い違いを調べ、問題があれば説明を返す */
export function fiscalYearProblem(date, given) {
  const y = Number(date.slice(0, 4));
  const fy = fiscalYear(date);
  if (fy === null) {
    if (given === y || given === y - 1) return null;
    return `日付が「${date}」だけでは年度が決まりません。月が分かれば date に書いてください。分からない場合は fiscalYear を追加してください（${y}年1〜3月なら ${y - 1}、4〜12月なら ${y}）。`;
  }
  return given === undefined || given === fy ? null : `fiscalYear: ${given} が日付と合いません。${date} は${fy}年度です（4月始まり）。fiscalYear の行を消すか、日付を直してください。`;
}

export function formatDate(date) {
  if (!date) return '';
  const [y, m, d] = date.split('-').map(Number);
  return `${y}年${m ? `${m}月` : ''}${d ? `${d}日` : ''}`;
}
