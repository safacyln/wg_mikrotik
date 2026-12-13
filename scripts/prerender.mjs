// Build sonrası: her araç için statik HTML, sitemap.xml ve 404.html üretir.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { render, ROUTES, SITE_URL } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const today = new Date().toISOString().slice(0, 10)
const OG_IMAGE = `${SITE_URL}/og-image.png`

function jsonLd(route) {
  const url = SITE_URL + route.path
  const graph = [
    {
      '@type': route.id === 'home' ? 'CollectionPage' : 'WebApplication',
      name: route.title.split(' | ')[0],
      description: route.description,
      url,
      inLanguage: 'tr-TR',
      ...(route.id === 'home'
        ? {}
        : {
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' },
          }),
      publisher: {
        '@type': 'Organization',
        name: 'LogiSafe Bilgi Teknolojileri',
        url: 'https://logisafe.net.tr/',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'LogiSafe', item: 'https://logisafe.net.tr/' },
        { '@type': 'ListItem', position: 2, name: 'Ücretsiz Araçlar', item: SITE_URL + '/' },
        ...(route.id === 'home'
          ? []
          : [{ '@type': 'ListItem', position: 3, name: route.navLabel, item: url }]),
      ],
    },
  ]
  if (route.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: route.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
}

function head(route, { noindex = false } = {}) {
  const url = SITE_URL + route.path
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="LogiSafe Araçları" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="theme-color" content="#0a0d13" />`,
    noindex ? '' : `<script type="application/ld+json">${jsonLd(route)}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

for (const route of ROUTES) {
  const html = template
    .replace('<!--seo-head-->', head(route))
    .replace('<!--app-html-->', render(route.id))
  const out = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path, 'index.html')
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log('prerendered', route.path)
}

// 404: ana sayfa içeriği + noindex (Cloudflare Pages 404 kodu ile servis eder)
const home = ROUTES.find((r) => r.id === 'home')
writeFileSync(
  join(dist, '404.html'),
  template
    .replace('<!--seo-head-->', head({ ...home, title: 'Sayfa bulunamadı | LogiSafe Araçları' }, { noindex: true }))
    .replace('<div id="root"><!--app-html--></div>', '<div id="root"></div>'),
)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
writeFileSync(join(dist, 'sitemap.xml'), sitemap)
rmSync(ssrDir, { recursive: true, force: true })
console.log('sitemap.xml + 404.html written')
