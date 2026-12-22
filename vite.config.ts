import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import estimate from './api/estimate.ts'

const api: Plugin = {
  name: 'estimate-api',
  configureServer(server) {
    server.middlewares.use('/api/estimate', estimate)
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
  },
}
export default defineConfig({
  appType: 'mpa',
  build: {
    rolldownOptions: {
      input: [
        'index.html',
        'about/index.html',
        'services/index.html',
        'completed-work/index.html',
        'service-areas/index.html',
      ],
    },
  },
  plugins: [react(), tailwindcss(), api],
})
