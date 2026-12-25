// 図の周囲が白ければ全体を見せ（contain）、写真のように端まで絵があれば枠いっぱいに敷く（cover）
import fs from 'node:fs';
import sharp from 'sharp';

const memo = new Map();

export async function thumbFit(image) {
  const file = image?.fsPath?.split('?')[0];
  if (!file || !fs.existsSync(file)) return 'cover';
  const key = `${file}:${fs.statSync(file).mtimeMs}`;
  if (!memo.has(key)) memo.set(key, measure(file));
  return memo.get(key);
}

async function measure(file) {
  const n = 48;
  const { data } = await sharp(file).flatten({ background: '#fff' }).resize(n, n, { fit: 'fill' }).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  let white = 0;
  let edge = 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (x && y && x < n - 1 && y < n - 1) continue;
    const i = (y * n + x) * 3;
    edge++;
    if (Math.min(data[i], data[i + 1], data[i + 2]) > 236) white++;
  }
  return white / edge > 0.7 ? 'contain' : 'cover';
}
