import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// 公開先は GitHub Pages（https://dl.cocolab.jp/）。docs/ に書き出してコミットする。独自ドメインは public/CNAME で指定している。
// 別の場所で公開するときは環境変数で変更できます。
//   SITE_URL=https://example.jp SITE_BASE=/library npm run build
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://dl.cocolab.jp',
  base: process.env.SITE_BASE ?? '/',
  outDir: './docs',
  trailingSlash: 'always',
  // localhost と 127.0.0.1 のどちらでも開けるようにする（このパソコンの中だけで、外部には公開されない）
  server: { host: '127.0.0.1' },
  // 引用符やハイフンを自動変換しない（論文題名・要旨を原文のまま表示するため）
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  devToolbar: { enabled: false },
});
