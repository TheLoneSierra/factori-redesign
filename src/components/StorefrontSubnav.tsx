import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function StorefrontSubnav() {
  return <header className="storefront-subnav"><Link to="/" className="wordmark" aria-label="Factori home">factori<span>®</span></Link><nav aria-label="Product navigation"><Link to="/#products"><ArrowLeft size={14} /> Catalog</Link><Link to="/live-stock-board">Live stock board <ArrowUpRight size={14} /></Link><a href="https://factori.com/get-quote" target="_blank" rel="noreferrer">Talk to Factori <ArrowUpRight size={14} /></a></nav></header>
}
