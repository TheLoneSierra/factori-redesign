import { Activity, Boxes, Layers, ShoppingCart } from 'lucide-react'
import { productFamilies } from '../data/catalog'
import type { CatalogProduct } from '../data/catalog'
import { useLiveStock } from '../hooks/useLiveStock'

export default function WholesaleMetrics({ products, loading, cartCount }: { products: CatalogProduct[]; loading: boolean; cartCount: number }) {
  const { updates, connection } = useLiveStock(products)
  const metrics = [
    { icon: Boxes, label: 'Demo catalog items', value: loading ? '—' : products.length.toLocaleString() },
    { icon: Layers, label: 'Product families', value: productFamilies.length.toString() },
    { icon: Activity, label: 'Stock feed updates', value: updates.toLocaleString() },
    { icon: ShoppingCart, label: 'Cart units', value: cartCount.toLocaleString() },
  ]
  return <section className="wholesale-metrics" aria-label="Prototype wholesale dashboard metrics">
    <div className="wholesale-metrics-top"><span><i className={connection === 'live' ? 'live-dot live-dot-live' : 'live-dot'} /> {connection === 'live' ? 'SSE FEED CONNECTED' : 'DEMO WHOLESALE DASHBOARD'}</span><small>Illustrative data · not Factori business statistics</small></div>
    <div className="wholesale-metrics-grid">{metrics.map(({ icon: Icon, label, value }) => <div className="wholesale-metric" key={label}><Icon size={16} aria-hidden="true" /><strong>{value}</strong><span>{label}</span></div>)}</div>
  </section>
}
