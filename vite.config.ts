import { readdirSync } from 'node:fs'

import react from '@vitejs/plugin-react'
import { marked } from 'marked'
import { Plugin, defineConfig } from 'vite'

import { PAGES } from './src/routes/pages.ts'

const POSTS_DIR = new URL('./src/posts/', import.meta.url)

const SITE_ORIGIN = 'https://gregweisbrod.com'

function renderSitemap(): string {
  const paths = [
    ...PAGES.map(({ path }) => path),
    ...readdirSync(POSTS_DIR)
      .filter((file) => file.endsWith('.md'))
      .map((file) => `/blog/${file.slice(0, -'.md'.length)}`),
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

// Each line of the front matter is `key: value`; the value runs to the end
// of the line, so it may contain colons.
async function compilePost(source: string, id: string) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(source)
  if (!match) {
    throw new Error(`${id}: missing --- front matter ---`)
  }
  const meta = Object.fromEntries(
    match[1].split('\n').map((line) => {
      const colon = line.indexOf(':')
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    }),
  )
  const { title, date, summary } = meta
  if (!title || !summary || !/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) {
    throw new Error(
      `${id}: front matter needs title, summary and a YYYY-MM-DD date`,
    )
  }
  const html = await marked.parse(source.slice(match[0].length))
  return { title, date, summary, html }
}

// Compiles each .md import to its front matter plus HTML at build time, so
// the parser never ships to the browser.
function markdown(): Plugin {
  return {
    name: 'markdown',
    async transform(code, id) {
      if (!id.endsWith('.md')) {
        return null
      }
      const post = await compilePost(code, id)
      return { code: `export default ${JSON.stringify(post)}`, map: null }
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
