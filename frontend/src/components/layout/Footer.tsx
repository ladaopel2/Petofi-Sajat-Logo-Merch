import { footerLinks } from '../../data/navigation';
import './layout.css';

export default function Footer() {
  return <footer className="footer">
    <div className="footer-grid">
      <div className="footer-brand"><p>Cím:<br />Később kerül megadásra.</p><p><strong>Az itt rendelt termékek kifizetése csakis utánvéttel lehetséges (tervezett fizetési mód).</strong></p></div>
      <nav className="footer-links" aria-label="Jogi és vásárlói információk">
        {[footerLinks.slice(0, 4), footerLinks.slice(4)].map((links, index) => <ul key={index}>{links.map(([slug, name]) => <li key={slug}><a href={'#/' + slug}>{name}</a></li>)}</ul>)}
      </nav>
      <p className="copyright">© {new Date().getFullYear()} PrintORA. Minden jog fenntartva.</p>
    </div>
    <a className="footer-wordmark" href="#/" aria-label="PrintORA – főoldal">PRINTORA</a>
  </footer>;
}