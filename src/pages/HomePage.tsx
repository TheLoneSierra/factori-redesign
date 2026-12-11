import { useEffect, useMemo, useState } from 'react'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import CartDrawer from '../components/CartDrawer'
import CartToast from '../components/CartToast'
import RateDropStrip from '../components/RateDropStrip'
import BulkOrderForm from '../components/BulkOrderForm'
import ClientMarquee from '../components/ClientMarquee'
import OfferPaths from '../components/OfferPaths'
import WholesaleMetrics from '../components/WholesaleMetrics'
import SampleRequestDialog from '../components/SampleRequestDialog'
import { Ecosystem, FinalCTA, Hero, HowItWorks, Manufacturing, ProductDiscovery, Solutions, WhyFactori } from '../components/HomeSections'
import { type CatalogProduct, type ProductFamily, productPath } from '../data/catalog'
import { searchProducts } from '../data/search'
import { useCatalog } from '../hooks/useCatalog'
import '../components/storefront.css'
import '../components/commerce-features.css'

export default function HomePage() {
  const { products, loading, error } = useCatalog()
  const [query, setQuery] = useState('')
  const [family, setFamily] = useState<ProductFamily | 'All'>('All')
  const [cart, setCart] = useState<CatalogProduct[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [cartNotice, setCartNotice] = useState<{ product: CatalogProduct; key: number } | null>(null)
  const [bulkProductId, setBulkProductId] = useState<number | null>(null)
  const [shareMessage, setShareMessage] = useState('')
  const [sampleProduct, setSampleProduct] = useState<CatalogProduct | null>(null)
  const cartCount = cart.length
  const filteredProducts = useMemo(() => searchProducts(products.filter((product) => {
    const matchesFamily = family === 'All' || product.family === family
    return matchesFamily
  }), query), [family, products, query])

  const browseProducts = () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  const addToCart = (product: CatalogProduct) => {
    setCart((items) => [...items, product])
    setCartNotice({ product, key: Date.now() })
  }

  const addToBulkBrief = (product: CatalogProduct) => {
    setBulkProductId(product.id)
    document.getElementById('bulk-order')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const shareProduct = async (product: CatalogProduct) => {
    const url = new URL(productPath(product), window.location.origin).toString()
    try {
      if (navigator.share) await navigator.share({ title: product.title, text: `View ${product.title} in the Factori demo catalog.`, url })
      else { await navigator.clipboard.writeText(url); setShareMessage('Product link copied') }
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') setShareMessage('Could not share this product link')
    }
  }

  useEffect(() => {
    if (!cartNotice) return
    const timeout = window.setTimeout(() => setCartNotice(null), 4000)
    return () => window.clearTimeout(timeout)
  }, [cartNotice])

  return <>
    <SiteHeader query={query} onQueryChange={setQuery} family={family} onFamilyChange={setFamily} onBrowse={browseProducts} cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />
    <WholesaleMetrics products={products} loading={loading} cartCount={cartCount} />
    <main><Hero onBrowse={browseProducts} /><RateDropStrip products={products} onRequestQuote={addToBulkBrief} /><ProductDiscovery products={filteredProducts} loading={loading} error={error} query={query} family={family} onFamilyChange={setFamily} onAddToCart={addToCart} onBulkQuote={addToBulkBrief} onShare={shareProduct} onSampleRequest={setSampleProduct} /><BulkOrderForm products={products} selectedProductId={bulkProductId} onSelectedProductChange={setBulkProductId} /><OfferPaths /><Ecosystem /><Solutions /><Manufacturing /><HowItWorks /><WhyFactori /><ClientMarquee /><FinalCTA /></main>
    <SiteFooter />
    <CartDrawer products={cart} open={cartOpen} onClose={() => setCartOpen(false)} onRemove={(productId) => setCart((items) => { const index = items.findIndex((item) => item.id === productId); return index === -1 ? items : items.filter((_, itemIndex) => itemIndex !== index) })} />
    {cartNotice && <CartToast product={cartNotice.product} onViewCart={() => { setCartNotice(null); setCartOpen(true) }} onDismiss={() => setCartNotice(null)} />}
    {shareMessage && <div className="share-status" role="status">{shareMessage}</div>}
    {sampleProduct && <SampleRequestDialog product={sampleProduct} onClose={() => setSampleProduct(null)} />}
  </>
}
