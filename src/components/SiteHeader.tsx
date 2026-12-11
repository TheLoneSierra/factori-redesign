import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, MapPin, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { productFamilies, type ProductFamily } from '../data/catalog'

type Props = {
  query: string
  onQueryChange: (value: string) => void
  family: ProductFamily | 'All'
  onFamilyChange: (family: ProductFamily | 'All') => void
  onBrowse: () => void
  cartCount: number
  onCartOpen: () => void
}

export default function SiteHeader({ query, onQueryChange, family, onFamilyChange, onBrowse, cartCount, onCartOpen }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [pin, setPin] = useState(() => typeof window === 'undefined' ? '' : window.localStorage.getItem('factori-demo-pin') ?? '')
  const [pinDraft, setPinDraft] = useState(pin)
  const [locationOpen, setLocationOpen] = useState(false)
  const [locationStatus, setLocationStatus] = useState('')

  const savePin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalized = pinDraft.replace(/\D/g, '').slice(0, 6)
    if (!/^\d{6}$/.test(normalized)) {
      setLocationStatus('Enter a 6-digit PIN code to save it.')
      return
    }
    setPin(normalized)
    window.localStorage.setItem('factori-demo-pin', normalized)
    setLocationStatus('PIN saved for this browser preview.')
    setLocationOpen(false)
  }

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMenuOpen(false)
    onBrowse()
  }

  const chooseFamily = (value: ProductFamily | 'All') => {
    onFamilyChange(value)
    setMenuOpen(false)
    onBrowse()
  }

  return <>
    <div className="announcement"><span className="announcement-dot" /> Ready-to-ship products from 1 piece <span className="announcement-divider">·</span> same-day dispatch <a href="#products">Browse the catalog <ArrowUpRight size={13} /></a></div>
    <header className="site-header">
      <div className="delivery-location-bar">
        <span className="location-context">ORDER DESTINATION</span>
        <button type="button" className="delivery-location-trigger" aria-expanded={locationOpen} aria-controls="delivery-location-form" onClick={() => { setLocationOpen((open) => !open); setPinDraft(pin); setLocationStatus('') }}><MapPin size={15} /><span>{pin ? `Deliver to ${pin}` : 'Set your delivery PIN'}</span><ArrowUpRight size={13} /></button>
        <span className="location-hint">Check sourcing options for your region</span>
        {locationOpen && <form id="delivery-location-form" className="delivery-location-form" onSubmit={savePin}><label htmlFor="delivery-pin">6-digit delivery PIN</label><input id="delivery-pin" type="text" inputMode="numeric" autoComplete="postal-code" maxLength={6} pattern="[0-9]{6}" placeholder="e.g. 560001" value={pinDraft} onChange={(event) => setPinDraft(event.target.value.replace(/\D/g, '').slice(0, 6))} required /><div><button className="location-save" type="submit"><Check size={13} /> Save PIN</button><button type="button" className="location-cancel" onClick={() => setLocationOpen(false)}>Cancel</button></div><small>This saves a preview preference only. Live serviceability is not connected.</small></form>}
        {locationStatus && <span role="status" className="location-status">{locationStatus}</span>}
      </div>
      <div className="header-top">
        <a className="wordmark" href="#top" aria-label="Factori home">factori<span>®</span></a>
        <form className="header-search" role="search" onSubmit={submitSearch}>
          <Search size={17} strokeWidth={1.7} aria-hidden="true" />
          <input aria-label="Search demo products" placeholder="Search products, categories..." value={query} onChange={(event) => onQueryChange(event.target.value)} />
          <button type="submit">Search</button>
        </form>
        <div className="header-actions">
          <a className="header-account" href="#contact"><UserRound size={17} strokeWidth={1.6} /><span>Account</span></a>
          <a className="button button-dark header-quote" href="#bulk-order">Bulk quote <ArrowUpRight size={15} /></a>
          <button className="cart-button" aria-label={`Open demo cart, ${cartCount} items`} onClick={onCartOpen}><ShoppingBag size={19} strokeWidth={1.6} /><span>Cart</span><b>{cartCount}</b></button>
        </div>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
      <nav className={menuOpen ? 'category-nav is-open' : 'category-nav'} aria-label="Shop categories">
        <button className={family === 'All' ? 'category-link selected' : 'category-link'} onClick={() => chooseFamily('All')}>All products</button>
        {productFamilies.map((item) => <button key={item} className={family === item ? 'category-link selected' : 'category-link'} onClick={() => chooseFamily(item)}>{item}</button>)}
        <span className="category-spacer" />
        <a href="#manufacturing" onClick={() => setMenuOpen(false)}>Contract manufacturing</a>
        <a href="/live-stock-board" onClick={() => setMenuOpen(false)}>Live stock board</a>
        <a href="#ecosystem" onClick={() => setMenuOpen(false)}>For manufacturers</a>
        <a href="#retailers" onClick={() => setMenuOpen(false)}>Retailers</a>
        <a href="#brands" onClick={() => setMenuOpen(false)}>Brands</a>
        <a href="#businesses" onClick={() => setMenuOpen(false)}>Business buyers</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Launch your store <ArrowUpRight size={13} /></a>
      </nav>
    </header>
  </>
}
