import { ArrowUpRight } from 'lucide-react'

const clients = ['Amazon', 'Apollo Hospitals', 'Aprilia', 'Asian Paints', 'Bajaj Chetak', 'Bharat Petroleum', 'Blue Dart', 'Decathlon Sports India', 'Indian Coast Guard', 'ISRO', 'JSW Colouron Plus', 'PhonePe', 'Samsung', 'Tata Motors Xcelion', 'Tata Projects', 'Wipro']

export default function ClientMarquee() {
  return <section className="client-section" aria-labelledby="client-heading">
    <div className="client-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> Our trusted clientele / selected from the public directory</div><h2 id="client-heading">Trusted by industry leaders.<br /><em>Built for impact.</em></h2><p>Organizations listed across retail, technology, healthcare, government and industry.</p></div><a className="text-link" href="https://factori.com/clients" target="_blank" rel="noreferrer">Explore all clients <ArrowUpRight size={15} /></a></div>
    <div className="client-marquee" aria-label={`Organizations listed on Factori.com: ${clients.join(', ')}`}>
      <div className="client-track">{[...clients, ...clients].map((client, index) => <span className={`client-mark client-mark-${index % clients.length}`} key={`${client}-${index}`} aria-hidden={index >= clients.length}><b>{client.slice(0, 1)}</b><strong>{client}</strong></span>)}</div>
    </div>
    <div className="client-sector-row"><span>RETAIL & E-COMMERCE</span><span>TECHNOLOGY</span><span>HEALTHCARE</span><span>GOVERNMENT</span><span>INDUSTRIALS</span><span>BANKING & FINANCE</span></div>
    <p className="client-note">Client names are drawn from Factori’s public directory. Styling is illustrative text, not official logo artwork or an endorsement.</p>
  </section>
}
