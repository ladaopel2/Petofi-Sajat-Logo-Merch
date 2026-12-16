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
import Admin from './pages/Admin';
import { StoreContext, initialStore, publicProducts } from './data/admin';
import { footerLinks } from './data/navigation';

const readRoute = () => window.location.hash.slice(1) || '/';
export default function App() {
  const [store,setStore]=useState(initialStore);
  const {categories}=store; const products=publicProducts(store);
  const [route, setRoute] = useState(readRoute);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [order,setOrder]=useState<DemoOrder|null>(null);
  const finishOrder=useCallback(()=>{
    if(order?.status!=='pending')return;
    setOrder({...order,status:order.fail?'error':'success'});
    setStore(s=>({...s,orders:[{id:order.id,total:order.total,count:order.count,status:order.fail?'Sikertelen':'Új'},...s.orders],products:order.fail?s.products:s.products.map(p=>({...p,stock:Math.max(0,(p.stock??0)-cart.filter(i=>i.productId===p.id).reduce((n,i)=>n+i.quantity,0))}))}));
    if(!order.fail)setCart([]);
    window.location.hash=order.fail?'/rendeles/sikertelen':'/rendeles/sikeres';
  },[order,cart]);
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
  return <StoreContext.Provider value={store}><div className="shell"><div className="notice">Oktatási célú demonstráció – valós vásárlás nem lehetséges.</div><Header />{route === '/admin' ? <Admin store={store} setStore={setStore}/> : route === '/' ? <Home /> : accountRoutes.includes(route) ? <Account key={route} route={route} user={user} onLogin={setUser} onLogout={() => setUser(null)} /> : (route === '/termekek' || category) ? <Catalog key={route} category={category?.[0]} /> : checkoutRoutes.includes(route) ? <Checkout key={route} route={route} cart={cart} order={order} onQuantity={(id,n)=>setCart(items=>items.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(99,n,(products.find(p=>p.id===i.productId)?.stock??0)-items.filter(j=>j.id!==id&&j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)))}:i))} onRemove={id=>setCart(items=>items.filter(i=>i.id!==id))} onStart={next=>{if(order?.status==='pending')return;const unavailable=cart.some(i=>cart.filter(j=>j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)>(products.find(p=>p.id===i.productId)?.stock??0));setOrder({...next,fail:next.fail||unavailable});window.location.hash='/rendeles/feldolgozas';}}/> : product ? <ProductDetail key={product.id} product={product} onAdd={item=>{if(cart.filter(i=>i.productId===item.productId).reduce((n,i)=>n+i.quantity,0)+item.quantity>(product.stock??0))return false;setCart(items=>[item,...items]);return true;}} /> : <main className="container"><h1>{title ?? '404 – Az oldal nem található'}</h1>{route === '/aszf' ? <p><a href={import.meta.env.BASE_URL + 'documents/PrintORA_ASZF_v1.pdf'}>ÁSZF dokumentumtervezet (PDF)</a></p> : title ? <p>Ez az oldal fejlesztés alatt áll.</p> : null}<a href="#/">Vissza a főoldalra</a></main>}<Footer /></div></StoreContext.Provider>;
}