import { ArrowUpRight, CircleDot, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SiteFooter from '../components/SiteFooter'
import StorefrontSubnav from '../components/StorefrontSubnav'
import WhatsAppAlertLink from '../components/WhatsAppAlertLink'
import { productPath, type CatalogProduct } from '../data/catalog'
import type { StockSnapshot } from '../data/stock'
import { useCatalog } from '../hooks/useCatalog'
import { useLiveStock } from '../hooks/useLiveStock'
import '../components/storefront.css'
import '../components/commerce-features.css'
import '../components/product-pages.css'

export default function LiveStockBoardPage() {
  const { products, loading, error } = useCatalog()
  const { stock, connection } = useLiveStock(products)
  const [query, setQuery] = useState('')
  useEffect(() => {
    document.title = 'Live Stock Board Demo — Factori'
    const description = document.head.querySelector('meta[name="description"]')
    description?.setAttribute('content', 'Explore the Factori prototype live stock board with explicitly simulated inventory values and WhatsApp request links.')
    document.head.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,follow')
    return () => {
      document.title = 'Factori — Make. Source. Grow.'
      document.head.querySelector('meta[name="robots"]')?.setAttribute('content', 'index,follow,max-image-preview:large')
    }
  }, [])
  const byId = useMemo(() => new Map(products.map((product) => [product.id, product])), [products])
  const rows = useMemo(() => stock.map((item) => ({ ...item, product: byId.get(item.productId) })).filter((item): item is StockSnapshot & { product: CatalogProduct } => {
    const product = item.product
    return product !== undefined && product.title.toLowerCase().includes(query.toLowerCase())
  }), [stock, byId, query])
  return <>
    <StorefrontSubnav />
    <main className="stock-board-page" id="stock-board">
      <section className="stock-board-hero">
        <div className="stock-board-kicker"><span className="eyebrow-line" /> WHOLESALE AVAILABILITY / DEMO</div>
        <div className="stock-board-title-row"><div><h1>Live stock<br /><em>board.</em></h1><p>Watch an inventory feed take shape. In this prototype, each change is simulated unless a real SSE endpoint is configured.</p></div><div className="stock-board-live"><i className={`live-dot live-dot-${connection}`} /><span>{connection === 'live' ? 'CONNECTED TO SSE' : connection === 'connecting' ? 'CONNECTING TO SSE' : connection === 'offline' ? 'FEED OFFLINE' : 'SIMULATED FEED'}</span><small>Updates every 6.5 seconds</small></div></div>
        <form className="stock-search" role="search" onSubmit={(event) => event.preventDefault()}><Search size={17} /><input aria-label="Search sample stock" placeholder="Search product name…" value={query} onChange={(event) => setQuery(event.target.value)} /><span>{rows.length} demo SKUs</span></form>
      </section>
      <section className="stock-table-section" aria-label="Sample stock board">
        <div className="stock-board-label"><span><CircleDot size={13} /> Sample inventory snapshot</span><span>Not connected to Factori inventory</span></div>
        {loading ? <p className="product-loading">Loading the demo catalog…</p> : error ? <p className="product-loading">{error}</p> : rows.length === 0 ? <p className="product-loading">No matching products.</p> : <div className="stock-list">{rows.map((item) => <article className="stock-row" key={item.productId}>
          <Link className="stock-row-product" to={productPath(item.product)}><img src={item.product.thumbnail} alt="" loading="lazy" /><span><small>{item.product.family} / DEMO SKU {item.product.id}</small><strong>{item.product.title}</strong><em>Open product details <ArrowUpRight size={12} /></em></span></Link>
          <div className="stock-row-value"><small>ILLUSTRATIVE UNITS</small><strong>{item.quantity.toLocaleString()}</strong><span>{item.quantity > 0 ? 'Sample availability' : 'Sample unavailable'}</span></div>
          <div className="stock-row-value"><small>ILLUSTRATIVE PRICE</small><strong>${item.price.toFixed(2)}</strong><span>demo sample / USD</span></div>
          <div className="stock-alerts"><WhatsAppAlertLink product={item.product} condition="restock" compact /><WhatsAppAlertLink product={item.product} condition="price drop" compact /></div>
        </article>)}</div>}
        <div className="stock-board-footnote"><strong>Prototype feed, not a promise of stock.</strong> The sample values on this page are generated for demonstration. No Factori inventory, product price, reservation or automated WhatsApp notification is represented. Connect a verified inventory service before launch.</div>
      </section>
      <section className="stock-integration-note"><div><span className="eyebrow"><span className="eyebrow-line" /> Ready for a real feed</span><h2>Bring inventory<br />closer to <em>intent.</em></h2></div><p>Set <code>VITE_STOCK_EVENTS_URL</code> to an authorized Server-Sent Events endpoint. The browser listens for messages shaped like <code>{'{ productId, quantity, price }'}</code>. Automated WhatsApp notifications need a server-side opt-in record and WhatsApp Business webhook integration.</p><a className="text-link" href="https://factori.com/live-stock-board" target="_blank" rel="noreferrer">Compare with Factori’s live board <ArrowUpRight size={14} /></a></section>
    </main>
    <SiteFooter />
  </>
}
