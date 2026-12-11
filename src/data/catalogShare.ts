import { productPath, type CatalogProduct } from './catalog'

export type CatalogShareLine = { product: CatalogProduct; quantity: number; unitPrice?: number }

export function buildCatalogMessage(lines: CatalogShareLine[], origin = window.location.origin, extra?: string) {
  const details = lines.map(({ product, quantity, unitPrice = product.price }, index) => {
    const total = unitPrice * quantity
    const url = new URL(productPath(product), origin).toString()
    const image = product.images[0] || product.thumbnail
    return `${index + 1}. ${product.title}\nPlanning quantity: ${quantity.toLocaleString()} pcs (MOQ to be confirmed)\nDemo unit price: $${unitPrice.toFixed(2)} USD\nEstimated line total: $${total.toFixed(2)} USD\nPhoto: ${image}\nProduct: ${url}`
  }).join('\n\n')
  return `FACTORY BUYING BRIEF · DEMO\n${details}${extra ? `\n\n${extra}` : ''}\n\nIllustrative catalog data only. Confirm actual MOQ, availability, GST and quote with Factori.`
}

export function buildWhatsAppUrl(lines: CatalogShareLine[], extra?: string) {
  const text = buildCatalogMessage(lines, window.location.origin, extra)
  const number = (import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER as string | undefined)?.replace(/\D/g, '') ?? ''
  const url = new URL(`https://wa.me/${number}`)
  url.searchParams.set('text', text)
  return url.toString()
}
