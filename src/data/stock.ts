import type { CatalogProduct } from './catalog'

export type StockSnapshot = { productId: number; quantity: number; price: number; updatedAt: number }
export type StockEvent = { productId: number; quantity?: number; price?: number }

export function initialStock(products: CatalogProduct[]): StockSnapshot[] {
  return products.slice(0, 18).map((product, index) => ({
    productId: product.id,
    quantity: 72 + ((product.id * 31 + index * 47) % 980),
    price: product.price,
    updatedAt: Date.now(),
  }))
}

export function simulateStockTick(stock: StockSnapshot[], products: CatalogProduct[]): StockSnapshot[] {
  if (!stock.length) return stock
  const index = Math.floor(Math.random() * stock.length)
  return stock.map((item, itemIndex) => {
    if (itemIndex !== index) return item
    const product = products.find((entry) => entry.id === item.productId)
    if (!product) return item
    const restock = Math.random() > 0.68
    const priceDrop = !restock && Math.random() > 0.7
    const quantity = Math.max(0, item.quantity + (restock ? 25 + Math.floor(Math.random() * 150) : -(1 + Math.floor(Math.random() * 9))))
    const price = priceDrop ? Math.max(1, Number((item.price * 0.97).toFixed(2))) : item.price
    return { ...item, quantity, price, updatedAt: Date.now() }
  })
}

export function applyStockEvent(stock: StockSnapshot[], event: StockEvent): StockSnapshot[] {
  return stock.map((item) => item.productId === event.productId ? {
    ...item,
    quantity: Number.isFinite(event.quantity) ? Math.max(0, event.quantity!) : item.quantity,
    price: Number.isFinite(event.price) ? Math.max(0, event.price!) : item.price,
    updatedAt: Date.now(),
  } : item)
}
