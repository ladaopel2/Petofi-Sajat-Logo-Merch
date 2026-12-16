import { useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Account, { accountRoutes } from './pages/Account';
import type { DemoUser } from './pages/Account';
import { latestProducts } from './data/products';
import { categories, footerLinks } from './data/navigation';

const readRoute = () => window.location.hash.slice(1) || '/';
export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [user, setUser] = useState<DemoUser | null>(null);
  useEffect(() => {
    const update = () => { setRoute(readRoute()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const title = latestProducts.find(product => route === '/termek/' + product.id)?.name
    ?? categories.find(([slug]) => route === '/kategoria/' + slug)?.[1]
    ?? footerLinks.find(([slug]) => route === '/' + slug)?.[1]
    ?? ({ '/fiok': 'Fiók', '/kosar': 'Kosár', '/termekek': 'Összes termék' } as Record<string, string>)[route];
  return <div className="shell"><div className="notice">Oktatási célú demonstráció – valós vásárlás nem lehetséges.</div><Header />{route === '/' ? <Home /> : accountRoutes.includes(route) ? <Account key={route} route={route} user={user} onLogin={setUser} onLogout={() => setUser(null)} /> : <main className="container"><h1>{title ?? '404 – Az oldal nem található'}</h1>{route === '/aszf' ? <p><a href={import.meta.env.BASE_URL + 'documents/PrintORA_ASZF_v1.pdf'}>ÁSZF dokumentumtervezet (PDF)</a></p> : title ? <p>Ez az oldal fejlesztés alatt áll.</p> : null}<a href="#/">Vissza a főoldalra</a></main>}<Footer /></div>;
}