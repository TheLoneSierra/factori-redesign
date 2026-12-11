import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const out = path.resolve('dist')
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const defaultOrigin = vercelHost ? `https://${vercelHost}` : 'http://localhost:5173'
const origin = (process.env.VITE_SITE_URL || defaultOrigin).replace(/\/$/, '')
const catalogUrl = 'https://dummyjson.com/products?limit=0&select=id,title,description,category,price,rating,thumbnail,images'
const familyCategories = new Set([
  'mens-shirts', 'mens-shoes', 'tops', 'womens-dresses', 'womens-shoes', 'womens-bags',
  'furniture', 'home-decoration', 'kitchen-accessories', 'beauty', 'skin-care', 'fragrances',
  'laptops', 'smartphones', 'tablets', 'mobile-accessories', 'mens-watches', 'womens-watches',
  'womens-jewellery', 'sunglasses', 'sports-accessories', 'groceries',
])
let products = []
let usingCache = false
try {
  const response = await fetch(catalogUrl, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  products = (await response.json()).products
} catch (error) {
  products = JSON.parse(await readFile(path.resolve('src/data/catalog-seo.json'), 'utf8'))
  usingCache = true
  console.warn(`Using the local sample catalog cache because DummyJSON could not be reached (${error instanceof Error ? error.message : 'network error'}).`)
}
const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const slugify = (value) => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const html = await readFile(path.join(out, 'index.html'), 'utf8')
const setHeadTag = (source, expression, tag) => expression.test(source)
  ? source.replace(expression, tag)
  : source.replace('</head>', `    ${tag}\n  </head>`)

const homeUrl = `${origin}/`
const homeHtml = setHeadTag(html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escape(homeUrl)}" />`), /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escape(homeUrl)}" />`)
await writeFile(path.join(out, 'index.html'), homeHtml)

await rm(path.join(out, 'products'), { recursive: true, force: true })
const urls = [homeUrl]
const selectedProducts = usingCache ? products : products.filter((item) => familyCategories.has(item.category))
for (const product of selectedProducts) {
  const slug = `${slugify(product.title)}-${product.id}`
  const route = `/products/${slug}/`
  const url = `${origin}${route}`
  const image = product.images?.[0] || product.thumbnail || product.image
  const title = `${product.title} — Factori sample catalog`
  const description = `View ${product.title}, an illustrative demo product listing. Stock, ratings and price shown are sample data, not a Factori offer.`
  let productHtml = html
    .replace('<title>Factori — Make. Source. Grow.</title>', `<title>${escape(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(description)}" />`)
    .replace('<meta name="robots" content="index,follow,max-image-preview:large" />', '<meta name="robots" content="noindex,follow,max-image-preview:large" />')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${escape(url)}" />`)
    .replace('<meta property="og:type" content="website" />', '<meta property="og:type" content="product" />')
    .replace('<meta property="og:site_name" content="Factori — Make. Source. Grow." />', '<meta property="og:site_name" content="Factori demo catalog" />')
    .replace('<meta property="og:title" content="Factori — Make. Source. Grow." />', `<meta property="og:title" content="${escape(title)}" />`)
    .replace('<meta property="og:description" content="Connecting manufacturers, retailers and brands through a smarter commerce ecosystem." />', `<meta property="og:description" content="${escape(description)}" />`)
    .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escape(image)}" />`)
    .replace('<meta name="twitter:title" content="Factori — Make. Source. Grow." />', `<meta name="twitter:title" content="${escape(title)}" />`)
    .replace('<meta name="twitter:description" content="Connecting manufacturers, retailers and brands through a smarter commerce ecosystem." />', `<meta name="twitter:description" content="${escape(description)}" />`)
    .replace(/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${escape(image)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escape(url)}" />`)
    .replace('<div id="root"></div>', `<div id="root"><main><h1>${escape(product.title)}</h1><p>${escape(description)}</p><img src="${escape(image)}" alt="${escape(product.title)}" /></main></div>`)
  productHtml = setHeadTag(productHtml, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escape(url)}" />`)
  productHtml = setHeadTag(productHtml, /<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escape(product.title)}" />`)
  const directory = path.join(out, 'products', slug)
  await mkdir(directory, { recursive: true })
  await writeFile(path.join(directory, 'index.html'), productHtml)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escape(url)}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile(path.join(out, 'sitemap.xml'), sitemap)
await writeFile(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`Generated ${selectedProducts.length} share-preview product pages and a ${urls.length}-URL sitemap using ${origin}.`)
