// A static site for GitHub Pages at the root of roymishael.github.io. No UI framework: Astro components render HTML
// at build time and the few interactive parts are small vanilla scripts.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeRaw from 'rehype-raw';
import rehypeArticle from './src/lib/rehype-article.mjs';

export default defineConfig({
  site: 'https://roymishael.github.io',
  base: '/',
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    // The remark and rehype pipeline, so a work page can lay out its Markdown body as the case study essay.
    processor: unified({
      // Typographic replacements would also turn double hyphens into dashes, which the site never uses.
      smartypants: false,
      // Raw HTML in an article (a figure, a styled list) becomes real elements first, then the essay layout applies.
      rehypePlugins: [rehypeRaw, rehypeArticle],
    }),
  },
  server: { host: '127.0.0.1', port: 4400 },
  devToolbar: { enabled: false },
});
