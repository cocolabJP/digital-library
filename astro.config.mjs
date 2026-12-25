import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// 公開先は GitHub Pages（https://cocolabjp.github.io/digital-library/）。docs/ に書き出してコミットする。
// 別の場所で公開するときは環境変数で変更できます。
//   SITE_URL=https://example.jp SITE_BASE=/library npm run build
const dev = process.argv.includes('dev'); // 手元の確認（npm run dev）では http://localhost:4321/ のまま開けるようにする
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://cocolabjp.github.io',
  base: process.env.SITE_BASE ?? (dev ? '/' : '/digital-library/'),
  outDir: './docs',
  trailingSlash: 'always',
  // localhost と 127.0.0.1 のどちらでも開けるようにする（このパソコンの中だけで、外部には公開されない）
  server: { host: '127.0.0.1' },
  // 引用符やハイフンを自動変換しない（論文題名・要旨を原文のまま表示するため）
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  devToolbar: { enabled: false },
});
