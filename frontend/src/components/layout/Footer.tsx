import { footerLinks } from '../../data/navigation';
import './layout.css';

export default function Footer() {
  return <footer className="container footer">
    <div className="footer-grid">
      <div className="footer-brand"><a className="logo" href="#/">PrintORA</a><p>Pontos cím: később kerül megadásra.</p><p><strong>Fizetési mód: Utánvét</strong></p></div>
      {[footerLinks.slice(0, 4), footerLinks.slice(4)].map((links, index) => <nav key={index} aria-label={index === 0 ? 'Jogi és vállalati információk' : 'Vásárlói információk'}><ul>{links.map(([slug, name]) => <li key={slug}><a href={'#/' + slug}>{name}</a></li>)}</ul></nav>)}
    </div>
    <p className="copyright">© {new Date().getFullYear()} PrintORA. Minden jog fenntartva.</p>
  </footer>;
}