import { readdir, readFile, writeFile } from 'node:fs/promises'

const root = new URL('../dist/products/', import.meta.url)
const dirs = await readdir(root, { withFileTypes: true })
const decode = (value) => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>')
const get = (html, expression) => {
  const value = html.match(expression)?.[1]
  return value ? decode(value) : ''
}
const cache = []
for (const entry of dirs.filter((item) => item.isDirectory())) {
  const id = Number(entry.name.match(/-(\d+)$/)?.[1])
  if (!Number.isFinite(id)) continue
  const html = await readFile(new URL(`${entry.name}/index.html`, root), 'utf8')
  const title = get(html, /<meta property="og:image:alt" content="([^"]*)"/)
  const description = get(html, /<meta name="description" content="([^"]*)"/)
  const image = get(html, /<meta property="og:image" content="([^"]*)"/)
  if (title && description && image) cache.push({ id, title, description, image })
}
await writeFile(new URL('../src/data/catalog-seo.json', import.meta.url), `${JSON.stringify(cache, null, 2)}\n`)
console.log(`Saved ${cache.length} local sample product share records.`)
