import { useCallback, useEffect, useState } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Account, { accountRoutes } from './pages/Account';
import type { DemoUser } from './pages/Account';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout, { checkoutRoutes } from './pages/Checkout';
import type { DemoOrder } from './pages/Checkout';
import type { CartItem } from './data/cart';
import { products } from './data/products';
import { categories, footerLinks } from './data/navigation';

const readRoute = () => window.location.hash.slice(1) || '/';
export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [order,setOrder]=useState<DemoOrder|null>(null);
  const finishOrder=useCallback(()=>{
    if(order?.status!=='pending')return;
    setOrder({...order,status:order.fail?'error':'success'});
    if(!order.fail)setCart([]);
    window.location.hash=order.fail?'/rendeles/sikertelen':'/rendeles/sikeres';
  },[order]);
  useEffect(()=>{
    if(order?.status!=='pending')return;
    const timer=window.setTimeout(finishOrder,1200);
    return ()=>window.clearTimeout(timer);
  },[order,finishOrder]);
  const [user, setUser] = useState<DemoUser | null>(null);
  useEffect(() => {
    const update = () => { setRoute(readRoute()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const category = categories.find(([slug]) => route === '/kategoria/' + slug);
  const product = products.find(product => route === '/termek/' + product.id);
  const title = product?.name
    ?? categories.find(([slug]) => route === '/kategoria/' + slug)?.[1]
    ?? footerLinks.find(([slug]) => route === '/' + slug)?.[1]
    ?? ({ '/fiok': 'Fiók', '/kosar': 'Kosár', '/termekek': 'Összes termék' } as Record<string, string>)[route];
  return <div className="shell"><div className="notice">Oktatási célú demonstráció – valós vásárlás nem lehetséges.</div><Header />{route === '/' ? <Home /> : accountRoutes.includes(route) ? <Account key={route} route={route} user={user} onLogin={setUser} onLogout={() => setUser(null)} /> : (route === '/termekek' || category) ? <Catalog key={route} category={category?.[0]} /> : checkoutRoutes.includes(route) ? <Checkout key={route} route={route} cart={cart} order={order} onQuantity={(id,n)=>setCart(items=>items.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(99,n))}:i))} onRemove={id=>setCart(items=>items.filter(i=>i.id!==id))} onStart={next=>{if(order?.status==='pending')return;setOrder(next);window.location.hash='/rendeles/feldolgozas';}}/> : product ? <ProductDetail key={product.id} product={product} onAdd={item=>setCart(items=>[item,...items])} /> : <main className="container"><h1>{title ?? '404 – Az oldal nem található'}</h1>{route === '/aszf' ? <p><a href={import.meta.env.BASE_URL + 'documents/PrintORA_ASZF_v1.pdf'}>ÁSZF dokumentumtervezet (PDF)</a></p> : title ? <p>Ez az oldal fejlesztés alatt áll.</p> : null}<a href="#/">Vissza a főoldalra</a></main>}<Footer /></div>;
}