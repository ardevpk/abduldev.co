// Checks a running build: node scripts/check-site.mjs [http://localhost:3000]
const base = process.argv[2] ?? 'http://localhost:3000'
const live = 'https://www.abduldev.co'
const errors = []
const fail = (m) => errors.push(m)
const get = (p, o) => fetch(base + p, { redirect: 'manual', ...o })

const sitemap = await (await get('/sitemap.xml')).text()
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(live, '') || '/')
if (/projects|resume/.test(sitemap)) fail('sitemap lists a hidden page')

const seen = new Set(paths)
const queue = [...paths, '/projects']
const titles = new Map()
for (const path of queue) {
  const res = await get(path)
  if (res.status !== 200) { fail(`${path}: ${res.status}`); continue }
  if (!res.headers.get('content-type')?.includes('text/html')) continue
  const html = await res.text()
  const pick = (re) => html.match(re)?.[1] ?? ''
  const title = pick(/<title>(.*?)<\/title>/)
  const description = pick(/<meta name="description" content="(.*?)"/)
  if (titles.has(title)) fail(`${path}: same title as ${titles.get(title)}`)
  titles.set(title, path)
  if (title.length > 75) fail(`${path}: title is ${title.length} characters`)
  if (description.length > 165) fail(`${path}: description is ${description.length} characters`)
  if ((html.match(/<h1/g) ?? []).length !== 1) fail(`${path}: needs exactly one h1`)
  if (pick(/<link rel="canonical" href="(.*?)"/) !== live + (path === '/' ? '' : path)) fail(`${path}: wrong canonical`)
  if (/pakistan|lahore/i.test(html)) fail(`${path}: mentions country`)
  if (/undefined|\[object/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) fail(`${path}: broken text`)
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)) JSON.parse(json)
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#]*)/g)) {
    if (path !== '/projects' && /^\/projects|resume/.test(href)) fail(`${path}: links to hidden ${href}`)
    if (!seen.has(href)) { seen.add(href); queue.push(href) }
  }
}

const redirect = async (path, to, headers) => {
  const res = await get(path, { headers })
  if (res.status !== 308 || res.headers.get('location') !== to) fail(`${path} → ${res.status} ${res.headers.get('location')}, expected ${to}`)
}
await redirect('/contact', '/#contact')
await redirect('/projects/caravan', '/projects#caravan')
await redirect('/projects/teamai', '/work/multi-agent-ai-platform')
await redirect('/projects/page/3', '/projects')
await redirect('/tags/aws/page/2', '/projects')
for (const p of ['/projects', '/abduldev-resume.pdf']) {
  const res = await get(p)
  if (res.status !== 200 || res.headers.get('x-robots-tag') !== 'noindex') fail(`${p}: must be reachable and noindex`)
}
if ((await get('/nope')).status !== 404) fail('/nope: expected 404')

console.log(errors.length ? errors.join('\n') : `OK, ${queue.length} pages checked`)
process.exit(errors.length ? 1 : 0)
