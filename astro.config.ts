import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import { unified } from '@astrojs/markdown-remark'
import tailwindcss from '@tailwindcss/vite'
import { rehypeLinksNewTab, rehypeMermaidPre } from './packages/blog/rehype.ts'

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || 'https://abdelrhmansersawy.github.io',
  base: process.env.BASE_PATH || undefined,
  redirects: {
    '/opensource': '/projects/#open-source',
    '/projects/fawry-ecommerce': '/projects/#projects',
    '/projects/gitlet': '/projects/#projects',
    '/projects/text-editor': '/projects/#projects',
    '/search': '/blog/',
    '/contact': '/about/#social-networks',
    '/newsletter': '/',
  },
  integrations: [mdx(), sitemap()],
  // Keep HTML whitespace rules: text split across lines keeps its space.
  compressHTML: true,
  markdown: {
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
    processor: unified({
      rehypePlugins: [rehypeMermaidPre, rehypeLinksNewTab],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: { include: ['mermaid'] },
  },
})
