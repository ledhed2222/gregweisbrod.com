import react from '@vitejs/plugin-react'
import { marked } from 'marked'
import { Plugin, defineConfig } from 'vite'

import { PAGES } from './src/routes/pages.ts'
import { POSTS } from './src/routes/posts.ts'

const SITE_ORIGIN = 'https://gregweisbrod.com'

function renderSitemap(): string {
  const paths = [
    ...PAGES.map(({ path }) => path),
    ...POSTS.map(({ slug }) => `/blog/${slug}`),
  ]
  const urls = paths
    .map((path) => `  <url>\n    <loc>${SITE_ORIGIN}${path}</loc>\n  </url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

function sitemap(): Plugin {
  return {
    name: 'sitemap',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== '/sitemap.xml') {
          next()
          return
        }
        res.setHeader('Content-Type', 'application/xml')
        res.end(renderSitemap())
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: renderSitemap(),
      })
    },
  }
}

// Compiles each .md import to its HTML string at build time, so the parser
// never ships to the browser.
function markdown(): Plugin {
  return {
    name: 'markdown',
    async transform(code, id) {
      if (!id.endsWith('.md')) {
        return null
      }
      const html = await marked.parse(code)
      return { code: `export default ${JSON.stringify(html)}`, map: null }
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), markdown(), sitemap()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'build',
  },
})
