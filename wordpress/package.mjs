import { readFile, mkdir, writeFile, glob } from 'node:fs/promises'
import { zipSync, strToU8 } from 'fflate'
import { services } from '../src/data/home.ts'
import { business } from '../src/data/business.ts'

const theme = {}
const plugin = {}
const names = {
  '': 'Home', about: 'About', contact: 'Contact',
  testimonials: 'Testimonials', ryan: 'Connect with Ryan',
  'service-areas': 'Service Areas', 'completed-work': 'Completed Work',
  'privacy-policy': 'Privacy Policy', '404': 'Page Not Found',
  ...Object.fromEntries(services.map(s => [s.path.slice(1,-1), s.title])),
}
const pages = {}
for (const [path, name] of Object.entries(names)) {
  const file = path === '404' ? '404.html' : (path ? path + '/' : '') + 'index.html'
  const html = await readFile('dist/' + file, 'utf8')
  const root = html.match(/<div id="root">([\s\S]+)<\/div>\s*<\/body>/)?.[1]
  if (!root || root.includes('[TO CONFIRM]')) throw Error('Check page ' + file)
  const title = html.match(/<title>(.*?)<\/title>/)[1]
  const description = html.match(/name="description" content="([^"]+)"/)?.[1] || ''
  if (!path) {
    theme['assets.json'] = strToU8(JSON.stringify({
      script: html.match(/type="module"[^>]*src="\/(assets\/[^"]+)"/)[1],
      style: html.match(/rel="stylesheet"[^>]*href="\/(assets\/[^"]+)"/)[1],
    }))
  }
  // Keep page URLs unchanged. WordPress supplies the actual theme directory and REST URL.
  let fragment = root.replaceAll('src="/','src="__IR_ASSETS__/')
    .replaceAll('rel="preload" as="image" href="/','rel="preload" as="image" href="__IR_ASSETS__/')
    .replaceAll('action="/api/estimate"', 'action="__IR_REST__"')
  const view = 'views/' + (path || 'home') + '.html'
  const page = {name, title, description, view}
  if (path.startsWith('services/')) {
    const intro = fragment.match(/<p id="service-intro">([\s\S]*?)<\/p>/)
    const image = fragment.match(/<figure[^>]*>(<img[^>]+>)<\/figure>/)
    if (!intro || !image) throw Error('Missing service content ' + file)
    page.intro = intro[1].trim().replace(/\s+/g,' ')
    page.image = image[1]
    fragment = fragment.replace(intro[0], '__IR_INTRO__').replace(image[1], '__IR_IMAGE__')
  }
  theme[view] = strToU8(fragment)
  pages[path] = page
}
theme['pages.json'] = strToU8(JSON.stringify(pages))
theme['privacy.html'] = await readFile('src/data/privacy-policy.html')
plugin['settings.json'] = strToU8(JSON.stringify({
  recipient: business.email, services: services.map(s => s.title),
}))
for await (const item of glob('**/*.*', {cwd:'dist'})) {
  const file = item.replaceAll('\\','/')
  if (file.endsWith('.html') || ['interior.svg','kitchen.svg','ryan.webp'].includes(file)) continue
  const data = await readFile('dist/' + file)
  theme['static/' + file] = file.endsWith('.css')
    ? strToU8(data.toString().replace(/url\((['"]?)\/(?!\/)/g,'url($1../'))
    : data
}
for (const font of ['inter','lexend','roboto-slab']) {
  theme['licenses/' + font + '.txt'] = await readFile('node_modules/@fontsource-variable/' + font + '/LICENSE')
}
await mkdir('release', {recursive:true})
for (const [dir,slug,files] of [['theme','infinite-renovations',theme],['plugin','infinite-estimates',plugin]]) {
  for await (const file of glob('*.*',{cwd:'wordpress/' + dir})) {
    files[file] = await readFile('wordpress/' + dir + '/' + file)
  }
  const zip = zipSync({[slug]: files},{level:6})
  await writeFile('release/' + slug + '.zip', zip)
  console.log(slug, Object.keys(files).length, 'files,', zip.length, 'bytes')
}
