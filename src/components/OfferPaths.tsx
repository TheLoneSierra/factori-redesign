import { ArrowUpRight, Factory, Monitor, Package } from 'lucide-react'

const offers = [
  { icon: <Package />, title: 'Browse products', text: 'Order from 1 piece. Pay online, GST invoice, same-day dispatch.', detail: 'FROM 1 PC', href: '#products' },
  { icon: <Factory />, title: 'Start contract manufacturing', text: 'Your brand, your spec, from 300 pieces. Raw materials supplied, production distributed across partner factories.', detail: 'FROM 300 PCS', href: '#bulk-order' },
  { icon: <Monitor />, title: 'Launch your online store', text: 'Your domain, website, payment gateway and catalogue to sell — live in 30 minutes.', detail: '30 MIN', href: '#contact' },
]

export default function OfferPaths() {
  return <section className="offer-paths" aria-labelledby="offer-paths-title">
    <div className="offer-paths-heading"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Three ways into Factori</div><h2 id="offer-paths-title">Start where<br /><em>you are.</em></h2></div>
    <div className="offer-path-list">{offers.map((offer, index) => <a className="offer-path" href={offer.href} key={offer.title}><span className="offer-icon">{offer.icon}</span><span className="offer-copy"><strong>{offer.title}</strong><small>{offer.text}</small></span><span className="offer-detail">{offer.detail}</span><ArrowUpRight className="offer-arrow" size={18} /><span className="offer-number">0{index + 1}</span></a>)}</div>
    <p className="offer-source">Offer details are shown as presented on Factori.com. Confirm current eligibility and terms with Factori.</p>
  </section>
}
