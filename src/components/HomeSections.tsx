import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleDot, Layers3, PackageCheck, ScanLine, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { productPath, type CatalogProduct, productFamilies, type ProductFamily } from '../data/catalog'
import { getDemoRateDrop, getDemoUnitPrice } from '../data/rateDrops'
import WhatsAppCatalogLink from './WhatsAppCatalogLink'

const audiences = [
  { id: 'manufacturers', number: '01', name: 'Manufacturers', title: 'Make what’s next.', text: 'Connect your capabilities with businesses looking to bring products to life.', action: 'Explore manufacturing', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1100&q=85', alt: 'Engineer working at a modern manufacturing facility' },
  { id: 'retailers', number: '02', name: 'Retailers', title: 'Source with intent.', text: 'Discover products and explore wholesale sourcing for your assortment.', action: 'Discover products', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85', alt: 'Thoughtfully merchandised independent retail store' },
  { id: 'brands', number: '03', name: 'Brands & D2C', title: 'Build your next idea.', text: 'Explore contract manufacturing for product development and production.', action: 'Explore product making', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1100&q=85', alt: 'Product development still life with bottles and botanicals' },
  { id: 'businesses', number: '04', name: 'Businesses', title: 'Source at scale.', text: 'Find a considered path to bulk sourcing and business procurement.', action: 'Find sourcing options', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85', alt: 'Organized warehouse shelves ready for dispatch' },
]

const solutions = [
  { icon: <ScanLine />, no: '01', title: 'Ready to ship', text: 'Browse Factori’s ready-stock catalog for business, retail and institutional buying.', href: '#products', label: 'Browse products' },
  { icon: <Layers3 />, no: '02', title: 'Contract manufacturing', text: 'Develop a product under your brand with custom specifications and production support.', href: '#manufacturing', label: 'Make to spec' },
  { icon: <PackageCheck />, no: '03', title: 'Launch your store', text: 'Explore a branded online storefront backed by a product catalog and fulfilment option.', href: '#contact', label: 'Explore store launch' },
]

export function Hero({ onBrowse }: { onBrowse: () => void }) {
  return <section className="hero" id="top">
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-line" /> Factory-direct wholesale</div>
      <h1>Source<br /><em>at scale.</em></h1>
      <div className="hero-bottom">
        <div><h2>Ready stock now.<br />Production when you need it.</h2><p>Find products for business buying, then move into bulk sourcing or made-to-order production.</p></div>
        <div className="hero-actions"><button className="button button-lime" onClick={onBrowse}>Browse wholesale catalog <ArrowUpRight size={16} /></button><a className="text-link" href="#bulk-order">Request a bulk quote <ArrowRight size={16} /></a></div>
      </div>
      <a href="#ecosystem" className="scroll-cue"><ArrowDown size={15} /> Scroll to explore</a>
    </div>
    <div className="hero-visual" aria-label="Industrial supply and manufacturing">
      <div className="hero-image" />
      <div className="hero-stamp"><span>READY STOCK</span><b>+</b><span>BULK PRODUCTION</span><i>F.</i></div>
      <div className="hero-caption"><span>FACTORY DIRECT / BUSINESS SUPPLY</span><span>Ready stock / Made to order</span></div>
    </div>
  </section>
}

export function Ecosystem() {
  return <section className="section ecosystem" id="ecosystem">
    <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> One ecosystem, many ways forward</div><h2>Built around the<br /><em>business</em> you’re building.</h2></div><p>Different ambitions. Shared momentum. Find the path that meets your business where it is.</p></div>
    <div className="audience-grid">{audiences.map((item) => <article className="audience-card" id={item.id} key={item.number}>
      <a className="audience-image" href={item.id === 'retailers' ? '#products' : item.id === 'manufacturers' || item.id === 'brands' ? '#manufacturing' : '#solutions'} aria-label={item.action}><img src={item.image} alt={item.alt} loading="lazy" /><span className="card-arrow"><ArrowUpRight size={18} /></span><span className="audience-no">{item.number} / 04</span></a>
      <div className="audience-copy"><span className="micro-label">{item.name}</span><h3>{item.title}</h3><p>{item.text}</p><a className="text-link" href={item.id === 'retailers' ? '#products' : '#solutions'}>{item.action} <ArrowRight size={15} /></a></div>
    </article>)}</div>
  </section>
}

export function Solutions() {
  return <section className="section solutions" id="solutions">
    <div className="solutions-top"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The Factori platform</div><h2>One place to<br /><em>move forward.</em></h2></div><p className="solutions-intro">Buy ready stock, make to your specification or explore a store of your own. Choose the route that fits your next move.</p></div>
    <div className="solution-list">{solutions.map((item) => <a className="solution-row" href={item.href} key={item.no}><span className="solution-icon">{item.icon}</span><span className="solution-no">{item.no}</span><span className="solution-main"><strong>{item.title}</strong><small>{item.text}</small></span><span className="solution-action">{item.label} <ArrowUpRight size={16} /></span></a>)}</div>
    <p className="illustrative-note">For the current product range, availability and full terms, visit <a href="https://factori.com/" target="_blank" rel="noreferrer">Factori.com ↗</a></p>
  </section>
}

export function ProductDiscovery({ products, loading, error, query, family, onFamilyChange, onAddToCart, onBulkQuote, onShare, onSampleRequest }: { products: CatalogProduct[]; loading: boolean; error: string; query: string; family: ProductFamily | 'All'; onFamilyChange: (family: ProductFamily | 'All') => void; onAddToCart: (product: CatalogProduct) => void; onBulkQuote: (product: CatalogProduct) => void; onShare: (product: CatalogProduct) => void; onSampleRequest: (product: CatalogProduct) => void }) {
  const [visibleCount, setVisibleCount] = useState(12)
  const visibleProducts = products.slice(0, visibleCount)
  useEffect(() => setVisibleCount(12), [family, query])
  return <section className="section product-section" id="products">
    <div className="section-heading product-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> Source your next best seller</div><h2>Shop the <em>catalog.</em></h2></div><div className="product-aside"><p>Explore product families, compare the sample listings, then choose a ready-stock or made-to-order path.</p><a className="text-link" href="#retailers">Buying for a business? <ArrowRight size={15} /></a></div></div>
    <div className="catalog-toolbar"><div className="filter-row" aria-label="Filter products"><button className={family === 'All' ? 'filter-chip active' : 'filter-chip'} onClick={() => onFamilyChange('All')} aria-pressed={family === 'All'}>All products</button>{productFamilies.map((category) => <button key={category} className={family === category ? 'filter-chip active' : 'filter-chip'} onClick={() => onFamilyChange(category)} aria-pressed={family === category}>{category}</button>)}</div><span className="demo-tag"><CircleDot size={12} /> DummyJSON sample catalog</span></div>
    {query && <p className="search-status">Showing matches for <strong>“{query}”</strong> <span>{products.length} results</span></p>}
    {loading ? <div className="product-grid product-grid-loading" aria-label="Loading demo products">{Array.from({ length: 8 }, (_, index) => <div className="product-skeleton" key={index}><span /><i /><i /></div>)}</div> : error ? <div className="catalog-message"><strong>Sample catalog unavailable</strong><p>{error} Check your connection and reload to try again.</p></div> : products.length === 0 ? <div className="catalog-message"><strong>No products found</strong><p>Try another search or choose a different product family.</p></div> : <div className="product-grid">{visibleProducts.map((product, index) => { const rateDrop = getDemoRateDrop(product.id); const unitPrice = getDemoUnitPrice(product); return <article className="product-card" key={product.id}><div className={`product-image product-image-${index % 4}`}><img src={product.thumbnail} alt={product.title} loading={index < 4 ? 'eager' : 'lazy'} /><span className="product-tag">{rateDrop ? 'Demo rate drop' : 'Sample item'}</span><button className="product-share" aria-label={`Share ${product.title}`} onClick={() => onShare(product)}><Share2 size={15} /></button><button className="quick-add" aria-label={`Add ${product.title} to demo cart`} onClick={() => onAddToCart(product)}>+ Add to cart</button></div><div className="product-meta"><div><span className="product-family">{product.family}</span><Link className="product-title-link" to={productPath(product)}><h3>{product.title}</h3></Link><p className={rateDrop ? 'product-api-price rate-drop-card-price' : 'product-api-price'}>{rateDrop && <del>${product.price.toFixed(2)}</del>} ${unitPrice.toFixed(2)} <small>{rateDrop ? 'illustrative demo rate' : 'illustrative sample price'}</small></p></div><span className="product-rating"><span>★</span> {product.rating.toFixed(1)}</span></div><div className="product-bulk-meta"><span>PLANNING TIERS</span><strong>100 / 500 / 1,000 units</strong></div><button className="bulk-card-link" onClick={() => onBulkQuote(product)}>Request a bulk quote <ArrowRight size={13} /></button><button className="sample-card-link" onClick={() => onSampleRequest(product)}>Touch before you buy · request sample</button><WhatsAppCatalogLink products={[product]} className="card-whatsapp-link">Send to a partner</WhatsAppCatalogLink></article> })}</div>}
    {!loading && !error && visibleProducts.length < products.length && <button className="catalog-more" onClick={() => setVisibleCount((count) => count + 12)}>Load more products <span>{visibleProducts.length} / {products.length}</span> <ArrowRight size={15} /></button>}
    <p className="product-disclaimer">Demo-only products, ratings and USD prices from DummyJSON. They are not Factori inventory, quotes, stock or prices.</p>
  </section>
}

export function Manufacturing() {
  return <section className="manufacturing" id="manufacturing"><div className="manufacturing-image"><img src="https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1500&q=88" alt="Manufacturing floor with industrial machinery" loading="lazy" /><span className="image-index">A closer look / 02</span></div><div className="manufacturing-copy"><div className="eyebrow"><span className="eyebrow-line" /> For ideas in the making</div><h2>From first sketch<br />to <em>finished good.</em></h2><p>For brands and D2C businesses, contract manufacturing can be part of the journey from product idea to production. Explore the possibilities and find the right next conversation.</p><a className="button button-dark" href="#contact">Explore contract manufacturing <ArrowUpRight size={16} /></a><div className="manufacturing-foot"><span>MADE FOR WHAT’S NEXT</span><span>01 — PRODUCT DEVELOPMENT</span></div></div></section>
}

export function HowItWorks() {
  const steps = [{ no: '01', title: 'Tell us where you’re headed', text: 'Start with your business, product idea or sourcing need.' }, { no: '02', title: 'Explore your path', text: 'See which part of the Factori ecosystem fits your next move.' }, { no: '03', title: 'Take the next step', text: 'Connect with the right opportunity for your business.' }]
  return <section className="section how-section" id="how-it-works"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> A simpler starting point</div><h2>Three steps.<br /><em>More possibility.</em></h2></div><p>A clear way to explore where making, sourcing and growth could take you.</p></div><div className="steps-grid">{steps.map((step) => <article className="step" key={step.no}><span className="step-no">{step.no}<span /></span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>
}

export function WhyFactori() {
  return <section className="why-section"><div className="why-mark">F.</div><div className="why-content"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The idea behind Factori</div><h2>Commerce works<br />better <em>connected.</em></h2><p>Factori brings manufacturers, retailers, brands and business buyers into one broader commerce conversation — with room to make, source and grow.</p><div className="why-points"><span><Check size={15} /> For different kinds of businesses</span><span><Check size={15} /> Across making and sourcing</span><span><Check size={15} /> A network with room to grow</span></div></div><span className="why-index">MAKE / SOURCE / GROW</span></section>
}

export function Proof() {
  return <section className="section proof-section"><div className="proof-heading"><div className="eyebrow"><span className="eyebrow-line" /> Built in good company</div><h2>Better, <em>together.</em></h2><p>Space for the people and partnerships shaping what comes next.</p></div><div className="proof-demo"><span className="proof-demo-label"><CircleDot size={13} /> Demo placeholders</span><div className="proof-logos"><span>PARTNER<br />LOGO</span><span>MAKER<br />MARK</span><span>RETAIL<br />PARTNER</span><span>BRAND<br />COLLAB</span><span>COMMUNITY<br />PARTNER</span></div><p>Placeholder marks only — no customer or partner relationships are represented.</p></div></section>
}

export function FinalCTA() {
  return <section className="final-cta" id="contact"><div className="cta-orbit orbit-one" /><div className="cta-orbit orbit-two" /><div className="eyebrow"><span className="eyebrow-line" /> Make. Source. Grow.</div><h2>Ready for what’s<br /><em>next?</em></h2><p>Tell us where your business is headed.</p><a className="button button-lime" href="mailto:hello@factori.com?subject=Factori%20network%20enquiry">Start a conversation <ArrowUpRight size={16} /></a><span className="cta-aside">FOR MAKERS, BUYERS<br />& BUILDERS</span></section>
}
