import type { CatalogProduct } from './catalog'

export const demoRateDrops = [
  { productId: 83, discountPercent: 12 },
  { productId: 84, discountPercent: 8 },
] as const

export function getDemoRateDrop(productId: number) {
  return demoRateDrops.find((item) => item.productId === productId)
}

export function getDemoUnitPrice(product: CatalogProduct) {
  const rateDrop = getDemoRateDrop(product.id)
  return rateDrop ? Number((product.price * (1 - rateDrop.discountPercent / 100)).toFixed(2)) : product.price
}
