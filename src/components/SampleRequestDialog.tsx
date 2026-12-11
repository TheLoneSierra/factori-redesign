import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, PackageCheck, X } from 'lucide-react'
import type { CatalogProduct } from '../data/catalog'
import { productPath } from '../data/catalog'

export default function SampleRequestDialog({ product, onClose }: { product: CatalogProduct; onClose: () => void }) {
  const [emailDraft, setEmailDraft] = useState('')
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])
  const prepareRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const origin = window.location.origin
    const body = [
      `Product: ${product.title}`,
      `Product page: ${new URL(productPath(product), origin)}`,
      `Sample image: ${product.images[0] || product.thumbnail}`,
      `Business: ${form.get('business')}`,
      `Contact: ${form.get('name')}`,
      `Work email: ${form.get('email')}`,
      `WhatsApp / phone: ${form.get('phone') || 'Not provided'}`,
      `Delivery PIN: ${form.get('pin') || 'Not provided'}`,
      `Sample quantity: ${form.get('quantity')}`,
      `Notes: ${form.get('notes') || 'None'}`,
      '',
      'Please confirm sample availability, cost, and delivery details. This request is not a confirmed order.',
    ].join('\n')
    setEmailDraft(`mailto:contact@factori.com?subject=${encodeURIComponent(`Sample request: ${product.title}`)}&body=${encodeURIComponent(body)}`)
  }

  return <div className="sample-dialog-scrim" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="sample-dialog" role="dialog" aria-modal="true" aria-labelledby="sample-dialog-title">
    <button className="sample-dialog-close" type="button" onClick={onClose} aria-label="Close sample request"><X size={18} /></button>
    <div className="sample-dialog-heading"><span><PackageCheck size={20} /></span><div><div className="eyebrow"><span className="eyebrow-line" /> Touch before you buy</div><h2 id="sample-dialog-title">Request a physical sample.</h2></div></div>
    <p className="sample-product-selected">For <strong>{product.title}</strong> · sample product price is not a sample shipping quote.</p>
    {emailDraft ? <div className="sample-draft-ready" role="status"><strong>Your sample request brief is ready.</strong><p>Review it in your email app, then press Send. Factori must confirm sample availability, cost, and delivery before anything is shipped.</p><a className="button button-orange" href={emailDraft}>Open email draft <ArrowUpRight size={14} /></a></div> : <form className="sample-request-form" onSubmit={prepareRequest}>
      <label>Business / organization<input name="business" autoComplete="organization" required placeholder="Your business name" /></label>
      <div className="sample-form-grid"><label>Your name<input name="name" autoComplete="name" required placeholder="Full name" /></label><label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@business.com" /></label></div>
      <div className="sample-form-grid"><label>Phone / WhatsApp <small>Optional</small><input name="phone" type="tel" autoComplete="tel" placeholder="+91 …" /></label><label>Delivery PIN <small>Optional, 6 digits</small><input name="pin" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="e.g. 560001" /></label></div>
      <div className="sample-form-grid"><label>Sample quantity<input name="quantity" type="number" min="1" max="10" defaultValue="1" required /></label><label>Evaluation notes<input name="notes" placeholder="Colour, finish, fit, etc." /></label></div>
      <button className="button button-orange sample-submit" type="submit">Prepare sample request <ArrowUpRight size={14} /></button>
      <p className="sample-privacy-note">This prototype prepares a draft email to contact@factori.com. It does not send your information, book a sample, or confirm dispatch.</p>
    </form>}
  </section></div>
}
