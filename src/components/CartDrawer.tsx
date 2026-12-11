import { useEffect } from 'react'
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import { buildWhatsAppUrl, type CatalogShareLine } from '../data/catalogShare'
import { getDemoUnitPrice } from '../data/rateDrops'

type Props = { products: CatalogProduct[]; open: boolean; onClose: () => void; onRemove: (productId: number) => void }

export default function CartDrawer({ products, open, onClose, onRemove }: Props) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose, open])

  if (!open) return null
  const total = products.reduce((sum, product) => sum + getDemoUnitPrice(product), 0)
  const quantities = new Map<number, { product: CatalogProduct; quantity: number }>()
  for (const product of products) {
    const current = quantities.get(product.id)
    quantities.set(product.id, { product, quantity: (current?.quantity ?? 0) + 1 })
  }
  const shareLines: CatalogShareLine[] = [...quantities.values()].map(({ product, quantity }) => ({ product, quantity, unitPrice: getDemoUnitPrice(product) }))

  return <div className="cart-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="cart-drawer-header"><div><span className="micro-label">DEMO STORE</span><h2 id="cart-title">Your cart <span>({products.length})</span></h2></div><button className="cart-close" aria-label="Close cart" onClick={onClose}><X size={20} /></button></div>
      {products.length === 0 ? <div className="cart-empty"><span><ShoppingBag size={25} /></span><h3>Your cart is taking a breather.</h3><p>Browse the sample catalog and add a product to see how the cart works.</p><button className="button button-dark" onClick={onClose}>Browse products <ArrowRight size={15} /></button></div> : <>
        <div className="cart-items">{products.map((product, index) => <article className="cart-item" key={`${product.id}-${index}`}><img src={product.thumbnail} alt="" /><div className="cart-item-copy"><span>{product.family}</span><h3>{product.title}</h3><strong>${getDemoUnitPrice(product).toFixed(2)}</strong></div><button aria-label={`Remove ${product.title}`} className="remove-item" onClick={() => onRemove(product.id)}><Trash2 size={15} /></button></article>)}</div>
        <div className="cart-summary"><div><span>Sample subtotal</span><strong>${total.toFixed(2)}</strong></div><p>USD sample prices from the demo API. This cart does not place an order.</p><a className="whatsapp-catalog-link cart-share-link" href={buildWhatsAppUrl(shareLines)} target="_blank" rel="noreferrer"><ShoppingBag size={14} /> Share B2B catalog sheet <ArrowRight size={14} /></a><small className="cart-share-note">WhatsApp opens a formatted item list with product links and photo URLs. MOQ and all commercial terms still need confirmation.</small><button className="button button-dark" disabled>Checkout unavailable in prototype <ArrowRight size={15} /></button><button className="continue-shopping" onClick={onClose}>Continue browsing</button></div>
      </>}
    </aside>
  </div>
}
