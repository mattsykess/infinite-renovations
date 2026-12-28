import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig, type Connect, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import estimate from './api/estimate.ts'
import { services } from './src/data/home.ts'

const pages = [
  'index.html',
  'about/index.html',
  'testimonials/index.html',
  'ryan/index.html',
  'contact/index.html',
  'privacy-policy/index.html',
  ...services.map(({ path }) => path.slice(1) + 'index.html'),
  'completed-work/index.html',
  'service-areas/index.html',
]

// Vite resolves directory URLs before post hooks, then serves HTML after them.
function notFound(load: () => Promise<string>): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const path = req.url?.split('?')[0] ?? ''
    if (path === '/contact' && (req.method === 'GET' || req.method === 'HEAD')) {
      res.writeHead(308, { Location: '/contact/' + req.url!.slice(path.length) })
      return res.end()
    }
    const accept = req.headers.accept ?? '*/*'
    if (
      (req.method !== 'GET' && req.method !== 'HEAD') ||
      pages.some((file) => path === '/' + file) ||
      path.startsWith('/api/') ||
      !(accept.includes('text/html') || accept === '*/*')
    ) return next()
    try {
      const html = await load()
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(req.method === 'HEAD' ? undefined : html)
    } catch (error) {
      next(error)
    }
  }
}

const api: Plugin = {
  name: 'estimate-api',
  configureServer(server) {
    server.middlewares.use('/api/estimate', estimate)
    return () => {
      server.middlewares.use(notFound(async () => {
        const html = await readFile(join(server.config.root, '404.html'), 'utf8')
        return server.transformIndexHtml('/404.html', html)
      }))
    }
  },
  async transformIndexHtml(html, ctx) {
    if (!ctx.server) return html
    const { render } = await ctx.server.ssrLoadModule('/src/render.tsx')
    return html.replace(
      '<div id="root"></div>',
      () =>
        '<div id="root">' +
        render(ctx.path.replace(/index.html$/, '')) +
        '</div>',
    )
  },
  configurePreviewServer(server) {
    server.middlewares.use('/api/estimate', estimate)
    return () => {
      const file = join(server.config.root, server.config.build.outDir, '404.html')
      server.middlewares.use(notFound(() => readFile(file, 'utf8')))
    }
  },
}
export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: [...pages, '404.html'],
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    api,
    {
      name: 'site-favicon',
      transformIndexHtml() {
        return [
          {
            tag: 'link',
            attrs: { rel: 'icon', type: 'image/png', href: '/logo.png' },
            injectTo: 'head',
          },
        ]
      },
    },
  ],
})
