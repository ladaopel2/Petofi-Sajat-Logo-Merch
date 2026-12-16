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
import InfoPage from './pages/InfoPage';

const readRoute = () => window.location.hash.slice(1) || '/';
export default function App() {
  const [store,setStore]=useState(initialStore);
  const {categories}=store; const products=publicProducts(store);
  const [route, setRoute] = useState(readRoute);
  const [rawCart, setCart] = useState<CartItem[]>([]);
  const cart=rawCart.map(i=>{const p=products.find(p=>p.id===i.productId);return p?{...i,name:p.name,unitPrice:p.price}:i;});
  const [order,setOrder]=useState<DemoOrder|null>(null);
  const finishOrder=useCallback(()=>{
    if(order?.status!=='pending')return;
    setOrder({...order,status:order.fail?'error':'success'});
    setStore(s=>({...s,orders:[{id:order.id,total:order.total,count:order.count,status:order.fail?'Sikertelen':'Új',lines:order.lines},...s.orders],products:order.fail?s.products:s.products.map(p=>({...p,stock:Math.max(0,(p.stock??0)-order.lines.filter(i=>i.productId===p.id).reduce((n,i)=>n+i.quantity,0))}))}));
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
  return <StoreContext.Provider value={store}><div className="shell"><div className="notice">Oktatási célú demonstráció – valós vásárlás nem lehetséges.</div><Header />{order?.status==='pending' ? <Checkout key="pending" route="/rendeles/feldolgozas" cart={cart} order={order} onQuantity={()=>{}} onRemove={()=>{}} onStart={()=>{}}/> : route === '/admin' ? <Admin store={store} setStore={setStore}/> : route === '/' ? <Home /> : accountRoutes.includes(route) ? <Account key={route} route={route} user={user} orders={store.orders} onLogin={setUser} onLogout={() => setUser(null)} /> : (route === '/termekek' || category) ? <Catalog key={route} category={category?.[0]} /> : checkoutRoutes.includes(route) ? <Checkout key={route} route={route} cart={cart} order={order} onQuantity={(id,n)=>setCart(items=>items.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(99,n,(products.find(p=>p.id===i.productId)?.stock??0)-items.filter(j=>j.id!==id&&j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)))}:i))} onRemove={id=>setCart(items=>items.filter(i=>i.id!==id))} onStart={next=>{if(order?.status==='pending')return;const unavailable=cart.some(i=>cart.filter(j=>j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)>(products.find(p=>p.id===i.productId)?.stock??0));setOrder({...next,fail:next.fail||unavailable});window.location.hash='/rendeles/feldolgozas';}}/> : product ? <ProductDetail key={product.id} product={product} onAdd={item=>{if(cart.filter(i=>i.productId===item.productId).reduce((n,i)=>n+i.quantity,0)+item.quantity>(product.stock??0))return false;setCart(items=>[item,...items]);return true;}} /> : <InfoPage key={route} route={route}/> }<Footer /></div></StoreContext.Provider>;
}