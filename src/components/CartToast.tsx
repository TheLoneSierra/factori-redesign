import { Check, ShoppingBag, X } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'

type Props = { product: CatalogProduct; onViewCart: () => void; onDismiss: () => void }

export default function CartToast({ product, onViewCart, onDismiss }: Props) {
  return <div className="cart-toast" role="status" aria-live="polite" aria-atomic="true">
    <span className="toast-check"><Check size={16} strokeWidth={2.5} /></span>
    <img src={product.thumbnail} alt="" />
    <div className="toast-copy"><span>Added to your demo cart</span><strong>{product.title}</strong></div>
    <button className="toast-view" onClick={onViewCart}><ShoppingBag size={14} /> View cart</button>
    <button className="toast-close" aria-label="Dismiss notification" onClick={onDismiss}><X size={16} /></button>
  </div>
}
