import { ArrowUpRight, Zap } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import { getDemoRateDrop, getDemoUnitPrice } from '../data/rateDrops'

export default function RateDropStrip({ products, onRequestQuote }: { products: CatalogProduct[]; onRequestQuote: (product: CatalogProduct) => void }) {
  const deals = products.filter((product) => getDemoRateDrop(product.id)).slice(0, 2)
  if (!deals.length) return null

  return <section className="rate-drop-section" aria-labelledby="rate-drop-title">
    <div className="rate-drop-head">
      <div><span className="rate-drop-kicker"><Zap size={14} fill="currentColor" /> LIMITED LOT PREVIEW <span>·</span> DEMO RATES</span><h2 id="rate-drop-title">Today’s Factory Rate-Drops <em>(Limited Lot)</em></h2></div>
      <p>Sample markdowns for selected catalog products. Real factory rates and lot availability must be confirmed.</p>
    </div>
    <div className="rate-drop-list">{deals.map((product) => {
      const deal = getDemoRateDrop(product.id)!
      return <article className="rate-drop-card" key={product.id}>
        <img src={product.thumbnail} alt="" loading="lazy" />
        <div className="rate-drop-product"><span>{product.family} <i>DEMO DROP</i></span><strong>{product.title}</strong><div className="rate-drop-prices"><del>${product.price.toFixed(2)}</del><b>${getDemoUnitPrice(product).toFixed(2)} <small>/ unit</small></b><mark>−{deal.discountPercent}%</mark></div></div>
        <button type="button" onClick={() => onRequestQuote(product)}>Quote this item <ArrowUpRight size={14} /></button>
      </article>
    })}</div>
    <p className="rate-drop-disclaimer">Illustrative USD sample prices and discounts only · no live promotion or inventory lot is connected.</p>
  </section>
}
