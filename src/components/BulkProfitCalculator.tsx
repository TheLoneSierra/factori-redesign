import { useMemo, useState } from 'react'
import { Calculator, CircleHelp, TrendingUp } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import WhatsAppCatalogLink from './WhatsAppCatalogLink'

const tiers = [
  { min: 100, discount: 0, label: '100+' },
  { min: 500, discount: 5, label: '500+' },
  { min: 1000, discount: 10, label: '1,000+' },
]

export default function BulkProfitCalculator({ product }: { product: CatalogProduct }) {
  const [quantity, setQuantity] = useState(100)
  const [targetPrice, setTargetPrice] = useState(Number((product.price * 1.5).toFixed(2)))
  const [gstRate, setGstRate] = useState(18)
  const tier = [...tiers].reverse().find((item) => quantity >= item.min) ?? tiers[0]
  const unitCost = Number((product.price * (1 - tier.discount / 100)).toFixed(2))
  const totalCost = unitCost * quantity
  const itc = totalCost * gstRate / 100
  const estimatedProfit = (targetPrice - unitCost) * quantity
  const extra = useMemo(() => `Quantity: ${quantity.toLocaleString()} pcs\nAssumed tier discount: ${tier.discount}%\nGST input credit (illustrative ${gstRate}%): $${itc.toFixed(2)}\nTarget selling price before GST: $${targetPrice.toFixed(2)} / unit\nEstimated product profit before other costs: $${estimatedProfit.toFixed(2)}`, [estimatedProfit, gstRate, itc, quantity, targetPrice, tier.discount])

  return <section className="bulk-calculator" aria-labelledby="bulk-calculator-title">
    <div className="bulk-calculator-heading"><span className="bulk-calculator-icon"><Calculator size={18} /></span><div><span className="micro-label">PLAN YOUR BUY</span><h2 id="bulk-calculator-title">Bulk price & margin planner</h2></div><span className="calculator-demo-tag">ILLUSTRATIVE</span></div>
    <div className="bulk-tier-grid" aria-label="Illustrative volume planning tiers">{tiers.map((item) => <div className={item.min === tier.min ? 'bulk-tier active' : 'bulk-tier'} key={item.min}><small>{item.label} units</small><strong>${(product.price * (1 - item.discount / 100)).toFixed(2)} <small>/ unit</small></strong><span>{item.discount}% assumed tier discount</span></div>)}</div>
    <div className="bulk-calculator-inputs"><label className="quantity-slider-label" htmlFor="bulk-quantity"><span>Order quantity</span><strong>{quantity.toLocaleString()} units</strong></label><input id="bulk-quantity" type="range" min="100" max="2000" step="100" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} aria-valuetext={`${quantity} units; ${tier.min}+ planning tier`} /><div className="slider-scale"><span>100</span><span>1,000</span><span>2,000 units</span></div>
      <label className="calculator-number-field"><span>Target selling price per unit <small>(before GST)</small></span><span className="currency-input"><b>$</b><input type="number" min="0" step="0.01" value={targetPrice} onChange={(event) => setTargetPrice(Math.max(0, Number(event.target.value)))} /></span></label>
      <label className="calculator-number-field"><span>Assumed GST rate <small>(confirm for your product)</small></span><span className="currency-input percent-input"><input type="number" min="0" max="28" step="0.5" value={gstRate} onChange={(event) => setGstRate(Math.min(28, Math.max(0, Number(event.target.value))))} /><b>%</b></span></label>
    </div>
    <div className="calculator-results"><div><small>Total product cost <span>(before GST)</span></small><strong>${totalCost.toFixed(2)}</strong></div><div><small>Potential GST input credit <CircleHelp size={12} /></small><strong>${itc.toFixed(2)}</strong></div><div className={estimatedProfit < 0 ? 'profit-negative' : 'profit-positive'}><small><TrendingUp size={13} /> Estimated net profit*</small><strong>${estimatedProfit.toFixed(2)}</strong></div></div>
    <div className="calculator-footnote"><p>*Item-level estimate only: target selling price × quantity minus product cost. Excludes shipping, fees, discounts, returns, sales GST and overhead. GST input credit depends on registration, invoice and eligibility. Tier discounts and all product prices are demo assumptions.</p><WhatsAppCatalogLink products={[product]} quantity={quantity} unitPrice={unitCost} extra={extra}>Send this buying brief</WhatsAppCatalogLink></div>
  </section>
}
