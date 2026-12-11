import { ArrowUpRight } from 'lucide-react'

const groups = [
  { title: 'Explore', links: [['Platform', '/#solutions'], ['How it works', '/#how-it-works'], ['Product discovery', '/#products']] },
  { title: 'Your business', links: [['Manufacturers', '/#manufacturers'], ['Retailers', '/#retailers'], ['Brands & D2C', '/#brands'], ['Business buyers', '/#businesses']] },
  { title: 'Get in touch', links: [['Contact Factori', '/#contact'], ['Join the network', '/#contact']] },
]

export default function SiteFooter() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a className="wordmark wordmark-footer" href="/#top">factori<span>®</span></a><p>Connecting the people<br />who make commerce move.</p><a className="footer-contact" href="mailto:contact@factori.com">Start a conversation <ArrowUpRight size={15} /></a></div>{groups.map((group) => <div className="footer-group" key={group.title}><span className="footer-label">{group.title}</span>{group.links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>)}<div className="footer-note"><span className="footer-label">A note on this prototype</span><p>Product listings, prices and ratings are demo data. Client names link to Factori’s public client page.</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Factori · Prototype concept</span><span>Make. Source. Grow.</span><a href="/#top">Back to top ↑</a></div></footer>
}
