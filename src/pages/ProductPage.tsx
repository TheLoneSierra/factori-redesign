import { ArrowLeft, ArrowUpRight, CircleDot, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { productPath, type CatalogProduct } from '../data/catalog'
import { getDemoRateDrop, getDemoUnitPrice } from '../data/rateDrops'
import { useCatalog } from '../hooks/useCatalog'
import { useLiveStock } from '../hooks/useLiveStock'
import WhatsAppAlertLink from '../components/WhatsAppAlertLink'
import BulkProfitCalculator from '../components/BulkProfitCalculator'
import SampleRequestDialog from '../components/SampleRequestDialog'
import SiteFooter from '../components/SiteFooter'
import StorefrontSubnav from '../components/StorefrontSubnav'
import '../components/storefront.css'
import '../components/commerce-features.css'
import '../components/product-pages.css'

function setMeta(selector: string, attribute: 'content' | 'href', value: string) {
  const element = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector)
  if (element) element.setAttribute(attribute, value)
}

function ProductSEO({ product }: { product: CatalogProduct }) {
  useEffect(() => {
    const title = `${product.title} — Factori sample catalog`
    const description = `View ${product.title}, an illustrative demo product listing. Stock, ratings and price shown are sample data, not a Factori offer.`
    const url = new URL(productPath(product), window.location.origin).toString()
    const image = product.images[0] || product.thumbnail
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[name="robots"]', 'content', 'noindex,follow')
    setMeta('meta[property="og:type"]', 'content', 'product')
    setMeta('meta[property="og:site_name"]', 'content', 'Factori demo catalog')
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[property="og:image"]', 'content', image)
    setMeta('meta[property="og:image:alt"]', 'content', product.title)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('meta[name="twitter:image"]', 'content', image)
    setMeta('link[rel="canonical"]', 'href', url)
    return () => {
      const defaultTitle = 'Factori — Make. Source. Grow.'
      const defaultDescription = 'Connecting manufacturers, retailers and brands through a smarter commerce ecosystem.'
      const homeUrl = new URL('/', window.location.origin).toString()
      const defaultImage = 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&h=630&q=85'
      document.title = defaultTitle
      setMeta('meta[name="description"]', 'content', defaultDescription)
      setMeta('meta[name="robots"]', 'content', 'index,follow,max-image-preview:large')
      setMeta('meta[property="og:type"]', 'content', 'website')
      setMeta('meta[property="og:site_name"]', 'content', defaultTitle)
      setMeta('meta[property="og:title"]', 'content', defaultTitle)
      setMeta('meta[property="og:description"]', 'content', defaultDescription)
      setMeta('meta[property="og:url"]', 'content', homeUrl)
      setMeta('meta[property="og:image"]', 'content', defaultImage)
      setMeta('meta[property="og:image:alt"]', 'content', defaultTitle)
      setMeta('meta[name="twitter:title"]', 'content', defaultTitle)
      setMeta('meta[name="twitter:description"]', 'content', defaultDescription)
      setMeta('meta[name="twitter:image"]', 'content', defaultImage)
      setMeta('link[rel="canonical"]', 'href', homeUrl)
    }
  }, [product])
  return null
}

function ProductContent({ product }: { product: CatalogProduct }) {
  const { stock, connection } = useLiveStock([product])
  const item = stock.find((entry) => entry.productId === product.id)
  const [shareMessage, setShareMessage] = useState('')
  const [sampleRequestOpen, setSampleRequestOpen] = useState(false)
  const rateDrop = getDemoRateDrop(product.id)
  const unitPrice = getDemoUnitPrice(product)
  const share = async () => {
    const url = new URL(productPath(product), window.location.origin).toString()
    try {
      if (navigator.share) await navigator.share({ title: product.title, text: `View ${product.title} in the Factori sample catalog.`, url })
      else { await navigator.clipboard.writeText(url); setShareMessage('Product link copied') }
    } catch (error) { if (error instanceof Error && error.name !== 'AbortError') setShareMessage('Could not share this link') }
  }
  return <>
    <ProductSEO product={product} />
    <StorefrontSubnav />
    <main className="product-page">
      <div className="product-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/#products">Shop</Link><span>/</span><span>{product.title}</span></div>
      <div className="product-detail-grid">
        <div className="product-detail-image"><img src={product.images[0] || product.thumbnail} alt={product.title} /><span>Illustrative listing / DummyJSON</span></div>
        <article className="product-detail-copy">
          <span className="eyebrow"><span className="eyebrow-line" /> {product.family} / Sample catalog</span>
          <h1>{product.title}</h1>
          <p className="product-detail-description">{product.description}</p>
          <p className={rateDrop ? 'product-detail-price product-detail-rate-drop' : 'product-detail-price'}>{rateDrop && <del>${product.price.toFixed(2)}</del>} ${unitPrice.toFixed(2)} <small>{rateDrop ? 'illustrative demo rate · USD' : 'illustrative sample price · USD'}</small></p>
          <div className="product-detail-actions"><button type="button" className="button button-dark" onClick={() => void share()}><Share2 size={15} /> Share product <ArrowUpRight size={15} /></button><button type="button" className="button button-orange" onClick={() => setSampleRequestOpen(true)}>Touch before you buy <ArrowUpRight size={15} /></button><Link className="text-link" to="/#products">Browse catalog <ArrowLeft size={15} /></Link></div>
          {shareMessage && <p className="share-status-inline" role="status">{shareMessage}</p>}
          <div className="stock-product-panel">
            <div className="stock-panel-heading"><span><CircleDot size={13} /> LIVE STOCK BOARD PREVIEW</span><b className={`connection-state connection-${connection}`}>{connection === 'live' ? 'CONNECTED' : connection === 'connecting' ? 'CONNECTING' : connection === 'offline' ? 'OFFLINE' : 'SIMULATED'}</b></div>
            <div className="stock-metrics"><div><small>Sample units</small><strong>{item ? item.quantity.toLocaleString() : '—'}</strong></div><div><small>Sample price</small><strong>${item?.price.toFixed(2) ?? '—'}</strong></div><div><small>Last update</small><strong>{item ? new Date(item.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}</strong></div></div>
            <div className="whatsapp-alert-row"><WhatsAppAlertLink product={product} condition="restock" compact /><WhatsAppAlertLink product={product} condition="price drop" compact /></div>
            <p className="stock-disclaimer">{connection === 'live' ? 'A configured SSE stream is connected. Confirm this feed is authorized and accurate before public use.' : 'The stock and price counters are simulated demo values. WhatsApp opens a prefilled request; automated alerts require a WhatsApp Business API and backend webhook.'}</p>
          </div>
        </article>
      </div>
      <BulkProfitCalculator product={product} />
      <section className="share-preview-note"><span className="eyebrow"><span className="eyebrow-line" /> Made to travel</span><h2>One product link.<br /><em>Image and title included.</em></h2><p>This page has product-specific Open Graph and social preview metadata in its static HTML, for messaging apps and social platforms that read link previews.</p></section>
    </main>
    <SiteFooter />
    {sampleRequestOpen && <SampleRequestDialog product={product} onClose={() => setSampleRequestOpen(false)} />}
  </>
}

export default function ProductPage() {
  const { productSlug = '' } = useParams()
  const { products, loading, error } = useCatalog()
  const id = Number(productSlug.match(/-(\d+)$/)?.[1])
  const product = products.find((entry) => entry.id === id)
  if (loading) return <main className="product-loading">Loading sample product…</main>
  if (error || !product) return <main className="product-loading"><h1>We couldn’t find that sample listing.</h1><p>The demo catalog may have changed. Open the full catalog and try again.</p><Link className="button button-dark" to="/#products">Browse sample products</Link></main>
  return <ProductContent product={product} />
}
