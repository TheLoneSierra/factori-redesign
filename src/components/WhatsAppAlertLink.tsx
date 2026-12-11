import { ArrowUpRight, MessageCircle } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import { productPath } from '../data/catalog'

export type AlertCondition = 'restock' | 'price drop'

export function whatsAppAlertUrl(product: CatalogProduct, condition: AlertCondition) {
  const number = (import.meta.env.VITE_WHATSAPP_BUSINESS_NUMBER as string | undefined)?.replace(/\D/g, '') ?? ''
  const path = number ? `/${number}` : '/'
  const url = new URL(`https://wa.me${path}`)
  url.searchParams.set('text', `Hi Factori, please let me know by WhatsApp when this sample listing ${condition === 'restock' ? 'is restocked' : 'has a price drop'}: ${product.title} — ${new URL(productPath(product), window.location.origin)}`)
  return url.toString()
}

export default function WhatsAppAlertLink({ product, condition, compact = false }: { product: CatalogProduct; condition: AlertCondition; compact?: boolean }) {
  return <a className={compact ? 'whatsapp-alert whatsapp-alert-compact' : 'whatsapp-alert'} href={whatsAppAlertUrl(product, condition)} target="_blank" rel="noreferrer" aria-label={`Ask Factori on WhatsApp to notify you about ${product.title} ${condition}`}>
    <MessageCircle size={15} /> {compact ? (condition === 'restock' ? 'Restock alert' : 'Price alert') : `Notify on WhatsApp: ${condition}`} <ArrowUpRight size={13} />
  </a>
}
