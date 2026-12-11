import type { CatalogProduct } from './catalog'

function normalize(value: string) {
  return value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
}

function editDistance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0))
  for (let i = 0; i <= a.length; i++) rows[i][0] = i
  for (let j = 0; j <= b.length; j++) rows[0][j] = j

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost)
    }
  }
  return rows[a.length][b.length]
}

function isAdjacentTranspose(a: string, b: string) {
  if (a.length !== b.length) return false
  let mismatch = -1
  for (let index = 0; index < a.length; index++) {
    if (a[index] !== b[index]) {
      if (mismatch !== -1) return mismatch + 1 === index && a[mismatch] === b[index] && a[index] === b[mismatch]
      mismatch = index
    }
  }
  return false
}

function tokenScore(queryToken: string, productTokens: string[]) {
  if (queryToken.length < 4) return productTokens.some((token) => token === queryToken || token.startsWith(queryToken)) ? 100 : 0
  let best = 0
  for (const token of productTokens) {
    if (token === queryToken) best = Math.max(best, 100)
    else if (token.startsWith(queryToken)) best = Math.max(best, 85)
    else {
      const queryStem = queryToken.endsWith('s') ? queryToken.slice(0, -1) : queryToken
      const tokenStem = token.endsWith('s') ? token.slice(0, -1) : token
      if (isAdjacentTranspose(queryStem, tokenStem)) best = Math.max(best, 75)
      else {
        const threshold = queryToken.length > 8 ? 2 : 1
        const distance = editDistance(queryStem, tokenStem)
        if (distance <= threshold) best = Math.max(best, 60 - distance * 10)
      }
    }
  }
  return best
}

export function scoreProduct(product: CatalogProduct, query: string) {
  const normalizedQuery = normalize(query)
  if (!normalizedQuery) return 1
  const normalizedContent = normalize(`${product.title} ${product.category} ${product.family}`)
  if (normalizedContent.includes(normalizedQuery)) return 1000

  const queryTokens = normalizedQuery.split(' ').filter(Boolean)
  const productTokens = normalize(`${product.title} ${product.category} ${product.family}`).split(' ')
  const scores = queryTokens.map((token) => tokenScore(token, productTokens))
  return scores.every((score) => score > 0) ? scores.reduce((sum, score) => sum + score, 0) : 0
}

export function searchProducts(products: CatalogProduct[], query: string) {
  if (!query.trim()) return products
  return products
    .map((product) => ({ product, score: scoreProduct(product, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.title.localeCompare(b.product.title))
    .map(({ product }) => product)
}
