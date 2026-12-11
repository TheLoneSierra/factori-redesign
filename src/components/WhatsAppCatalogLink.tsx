import { ArrowUpRight, Send } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import { buildWhatsAppUrl, type CatalogShareLine } from '../data/catalogShare'

export default function WhatsAppCatalogLink({ products, quantity = 100, unitPrice, extra, children = 'Share B2B sheet', className = '' }: { products: CatalogProduct[]; quantity?: number; unitPrice?: number; extra?: string; children?: string; className?: string }) {
  const lines: CatalogShareLine[] = products.map((product) => ({ product, quantity, unitPrice }))
  return <a className={`whatsapp-catalog-link ${className}`} href={buildWhatsAppUrl(lines, extra)} target="_blank" rel="noreferrer"><Send size={14} /> {children} <ArrowUpRight size={13} /></a>
}
