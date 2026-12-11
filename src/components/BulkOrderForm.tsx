import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, ClipboardList } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'

type Props = { products: CatalogProduct[]; selectedProductId: number | null; onSelectedProductChange: (productId: number | null) => void }

export default function BulkOrderForm({ products, selectedProductId, onSelectedProductChange }: Props) {
  const [mode, setMode] = useState<'ready-stock' | 'custom'>('ready-stock')
  const [quantity, setQuantity] = useState(100)
  const [businessEmail, setBusinessEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [draft, setDraft] = useState(false)
  const minimum = mode === 'custom' ? 300 : 1
  const selectedProduct = products.find((product) => product.id === selectedProductId)

  const handleModeChange = (nextMode: 'ready-stock' | 'custom') => {
    setMode(nextMode)
    setQuantity((current) => nextMode === 'custom' ? Math.max(current, 300) : Math.max(current, 1))
    setDraft(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDraft(true)
  }

  return <section className="bulk-section" id="bulk-order" aria-labelledby="bulk-title">
    <div className="bulk-intro"><div className="eyebrow"><span className="eyebrow-line" /> For larger orders</div><h2 id="bulk-title">Need more than<br /><em>one?</em></h2><p>Build a quote brief around a product and quantity. Factori can confirm the real price, availability and production details.</p><div className="bulk-step-note"><span>01</span><p>Pick a sample product<br />and order route</p><span>02</span><p>Set your quantity<br />and requirements</p><span>03</span><p>Review your brief<br />before contacting Factori</p></div></div>
    <div className="bulk-form-wrap"><div className="bulk-form-head"><span><ClipboardList size={18} /></span><div><strong>Build a bulk quote brief</strong><small>Demo enquiry — no order is placed</small></div></div>
      <form className="bulk-form" onSubmit={handleSubmit}>
        <label>Product<select required value={selectedProductId ?? ''} onChange={(event) => { onSelectedProductChange(event.target.value ? Number(event.target.value) : null); setDraft(false) }}><option value="" disabled>Choose a sample product</option>{products.map((product) => <option value={product.id} key={product.id}>{product.title} · {product.family}</option>)}</select></label>
        <fieldset className="bulk-mode"><legend>How do you want to buy?</legend><label className={mode === 'ready-stock' ? 'mode-choice active' : 'mode-choice'}><input type="radio" name="order-mode" checked={mode === 'ready-stock'} onChange={() => handleModeChange('ready-stock')} /><span><strong>Ready stock</strong><small>Buy available products</small></span></label><label className={mode === 'custom' ? 'mode-choice active' : 'mode-choice'}><input type="radio" name="order-mode" checked={mode === 'custom'} onChange={() => handleModeChange('custom')} /><span><strong>Made to order</strong><small>Custom brand or specification</small></span></label></fieldset>
        <div className="bulk-fields"><label>Quantity<input type="number" min={minimum} step="1" required value={quantity} onChange={(event) => { setQuantity(Number(event.target.value)); setDraft(false) }} /><small>{mode === 'custom' ? 'Factori advertises custom manufacturing from 300 pieces.' : 'Ready-stock ordering is advertised from 1 piece.'}</small></label><label>Work email<input type="email" required placeholder="you@company.com" value={businessEmail} onChange={(event) => { setBusinessEmail(event.target.value); setDraft(false) }} /></label></div>
        <label>Requirements <textarea rows={3} placeholder="Branding, colours, delivery location or timing" value={notes} onChange={(event) => { setNotes(event.target.value); setDraft(false) }} /></label>
        <button className="button button-dark bulk-submit" type="submit">Prepare quote brief <ArrowRight size={16} /></button>
      </form>
      {draft && <div className="quote-preview" role="status" aria-live="polite"><span className="quote-preview-check"><Check size={16} /></span><div><strong>Your brief is ready to review.</strong><p>{selectedProduct?.title} · {quantity} pieces · {mode === 'custom' ? 'Made to order' : 'Ready stock'} · {businessEmail}{notes ? ` · ${notes}` : ''}</p><small>Sample catalog item only. This does not include a quote or place an order.</small><a href="https://factori.com/get-quote" target="_blank" rel="noreferrer">Continue to Factori’s quote form <ArrowRight size={14} /></a></div></div>}
      <p className="bulk-disclaimer">Prices and product availability in this prototype are illustrative demo data. Factori confirms real bulk orders and pricing directly.</p>
    </div>
  </section>
}
