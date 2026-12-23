import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { glob } from 'node:fs/promises'

await build({
  configFile: false,
  build: {
    ssr: 'src/render.tsx',
    outDir: 'node_modules/.cache/home-ssr',
    copyPublicDir: false,
    rolldownOptions: { output: { entryFileNames: 'render.mjs' } },
  },
})
const { render } = await import('./node_modules/.cache/home-ssr/render.mjs')
for await (const file of glob(['**/index.html', '404.html'], { cwd: 'dist' })) {
  const path = '/' + file.replaceAll('\\', '/').replace('index.html', '')
  const template = await readFile('dist/' + file, 'utf8')
  const content = render(path)
  if (!content.includes('<h1')) throw Error('Missing heading for ' + path)
  await writeFile(
    'dist/' + file,
    template.replace(
      '<div id="root"></div>',
      () => '<div id="root">' + content + '</div>',
    ),
  )
}
