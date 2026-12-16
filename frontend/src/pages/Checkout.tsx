import { useStore } from '../data/admin';
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { CartItem } from '../data/cart';
import './checkout.css';
export const checkoutRoutes = ['/kosar','/checkout','/rendeles/feldolgozas','/rendeles/sikeres','/rendeles/sikertelen'];
export type DemoOrder = { id: string; total: number; count: number; fail: boolean; lines:{productId:string;quantity:number}[]; status: 'pending'|'success'|'error' };
const money = (n:number) => n.toLocaleString('hu-HU')+' Ft';
const subtotal = (cart:CartItem[]) => cart.reduce((s,i)=>s+i.unitPrice*i.quantity,0);
function ItemOptions({item}:{item:CartItem}) {
 return <div className="shop-options">{item.size && <span>Méret: {item.size}</span>}{item.color && <span>Szín: {item.color}</span>}{item.artwork && <span>Minta: {item.artwork.name}</span>}{item.personalization && <span>Felirat: {item.personalization.text} · {item.personalization.font} · {item.personalization.color}</span>}</div>;
}
function Address({prefix,onZip}:{prefix:string;onZip?:(zip:string)=>void}) {
 return <fieldset className="shop-fields"><legend>{prefix==='shipping'?'Szállítási cím':'Számlázási cím'}</legend>
 <label>Ország<select name={prefix+'Country'}><option>Magyarország</option></select></label>
 <label>Vezetéknév<input name={prefix+'Last'} required maxLength={80}/></label>
 <label>Keresztnév<input name={prefix+'First'} required maxLength={80}/></label>
 <label>Cégnév (opcionális)<input name={prefix+'Company'} maxLength={120}/></label>
 <label>Adószám (opcionális)<input name={prefix+'Tax'} maxLength={30}/></label>
 <label>Irányítószám<input name={prefix+'Zip'} required inputMode="numeric" pattern="[1-9][0-9]{3}" maxLength={4} onChange={e=>onZip?.(e.target.value)}/></label>
 <label>Város<input name={prefix+'City'} required maxLength={100}/></label>
 <label className="shop-wide">Utca, házszám, emelet, ajtó<input name={prefix+'Street'} required maxLength={200}/></label>
 <label>Telefonszám<input name={prefix+'Phone'} type="tel" required pattern={"[+0-9 \\(\\)\\-]{7,25}"}/></label>
 </fieldset>;
}
type Props = {route:string;cart:CartItem[];onQuantity:(id:string,n:number)=>void;onRemove:(id:string)=>void;order:DemoOrder|null;onStart:(order:DemoOrder)=>void};
export default function Checkout({route,cart,onQuantity,onRemove,order,onStart}:Props) {
 const {coupons,products}=useStore();
 const unavailable=cart.some(i=>cart.filter(j=>j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)>(products.find(p=>p.id===i.productId)?.stock??0));
 const [zip,setZip]=useState('');
 const [shipping,setShipping]=useState('');
 const [same,setSame]=useState(true);
 const [code,setCode]=useState('');
 const [voucher,setVoucher]=useState(0);
 const [notice,setNotice]=useState('');
 const [fail,setFail]=useState(false);
 const base=subtotal(cart);
 const discount=voucher?Math.min(base,voucher):0;
 const delivery=shipping==='courier'?1490:shipping==='pickup'?990:0;
 const total=base-discount+delivery;
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(unavailable||!cart.length||!shipping||! /^[1-9][0-9]{3}$/.test(zip))return;
  const data=new FormData(e.currentTarget);
  if([...data.entries()].some(([key,value])=>/Last$|First$|City$|Street$/.test(key)&&!String(value).trim())){setNotice('A kötelező címmezők nem lehetnek üresek.');return;}
  onStart({id:'DEMO-'+crypto.randomUUID().slice(0,8).toUpperCase(),total,count:cart.reduce((s,i)=>s+i.quantity,0),fail,lines:cart.map(({productId,quantity})=>({productId,quantity})),status:'pending'});
 }
 const legal=<p className="shop-small"><a href="#/aszf" target="_blank" rel="noopener noreferrer">ÁSZF</a> · <a href="#/adatkezeles" target="_blank" rel="noopener noreferrer">Adatkezelési tájékoztató</a></p>;
 if(route.startsWith('/rendeles/')){
  const valid=order&&(route==='/rendeles/feldolgozas'?order.status==='pending':route==='/rendeles/sikeres'?order.status==='success':order.status==='error');
  return <main className="container shop-page"><section className="shop-panel shop-result">
   {!valid?<><h1>Nincs ilyen demó rendelés</h1><a href="#/kosar">Vissza a kosárhoz</a></>:order.status==='pending'?<><h1>Rendelés feldolgozása</h1><div className="shop-spinner" aria-hidden="true"/><p role="status">Demó rendelés feldolgozása folyamatban…</p></>:order.status==='success'?<><h1>Sikeres demó rendelés!</h1><p>Azonosító: {order.id}</p><p>{order.count} db · {money(order.total)}</p><p>Nem történt valódi rendelés vagy fizetés.</p><a className="shop-button" href="#/">Vissza a főoldalra</a></>:<><h1>Sikertelen demó rendelés</h1><p>A teszthiba szimulálása sikerült. A kosár tartalma megmaradt.</p><a className="shop-button" href="#/checkout">Újrapróbálkozás</a><a href="#/kosar">Vissza a kosárhoz</a></>}
  </section></main>;
 }
 if(!cart.length)return <main className="container shop-page"><section className="shop-panel shop-result"><h1>A kosarad üres</h1><p>Válassz termékeket a katalógusból!</p><a className="shop-button" href="#/termekek">Vásárlás folytatása</a><a href="#/bejelentkezes">Bejelentkezés</a></section></main>;
 const summary=<><h2>Rendelésösszesítő</h2>{unavailable&&<p role="alert">Egy vagy több termék nem elérhető a kívánt mennyiségben. Módosítsd a kosarat.</p>}{cart.map(i=><div className="shop-summary-item" key={i.id}><strong>{i.name} × {i.quantity}</strong><span>{money(i.unitPrice*i.quantity)}</span><ItemOptions item={i}/></div>)}<p>Részösszeg: {money(base)}</p>{!!voucher&&<p>Demó utalvány: −{money(discount)}</p>}<p>Szállítás: {shipping?money(delivery):'Később kerül kiszámításra'}</p><strong className="shop-total">Összesen: {money(total)}</strong><p className="shop-small">Demóárak, adóval együtt.</p></>;
 if(route==='/kosar')return <main className="container shop-page"><h1>Kosár</h1><div className="shop-layout"><section>{cart.map(i=><article className="shop-item" key={i.id}><div className="shop-image" aria-label="Termékkép helye">Termékkép</div><div><h2><a href={'#/termek/'+i.productId}>{i.name}</a></h2><ItemOptions item={i}/><p>{money(i.unitPrice)} / db</p><p className="shop-small">Demó szállítás: 3–5 munkanap</p><div className="shop-quantity"><button aria-label={i.name+' mennyiség csökkentése'} disabled={i.quantity<=1} onClick={()=>onQuantity(i.id,i.quantity-1)}>−</button><span>{i.quantity} db</span><button aria-label={i.name+' mennyiség növelése'} disabled={i.quantity>=99||cart.filter(j=>j.productId===i.productId).reduce((s,j)=>s+j.quantity,0)>=(products.find(p=>p.id===i.productId)?.stock??0)} onClick={()=>onQuantity(i.id,i.quantity+1)}>+</button></div><button className="shop-remove" onClick={()=>onRemove(i.id)}>Eltávolítás</button></div><strong>{money(i.unitPrice*i.quantity)}</strong></article>)}<a href="#/termekek">Vásárlás folytatása</a></section><aside className="shop-panel">{summary}{legal}<a className="shop-button" href="#/checkout">Tovább a pénztárhoz</a></aside></div></main>;
 return <main className="container shop-page"><h1>Pénztár</h1><p>Oktatási demó – kizárólag kitalált adatokat használj. Az adatok nem kerülnek szerverre vagy tartós tárolásba.</p><a href="#/kosar">Vissza a kosárhoz</a><form className="shop-layout" onSubmit={submit}><div className="shop-panel shop-form"><h2>Kapcsolattartás</h2><label>E-mail-cím<input name="email" type="email" required/></label><Address prefix="shipping" onZip={z=>{setZip(z);setShipping('');}}/><fieldset><legend>Szállítási mód</legend>{/^[1-9][0-9]{3}$/.test(zip)?<><label className="shop-check"><input type="radio" name="delivery" required checked={shipping==='courier'} onChange={()=>setShipping('courier')}/>Házhozszállítás – 1 490 Ft</label><label className="shop-check"><input type="radio" name="delivery" required checked={shipping==='pickup'} onChange={()=>setShipping('pickup')}/>Csomagpont (demó) – 990 Ft</label></>:<p>Először adj meg egy érvényes irányítószámot.</p>}</fieldset><fieldset><legend>Fizetés</legend><label className="shop-check"><input type="radio" checked readOnly name="payment"/>Utánvét (demó, nincs tényleges fizetés)</label></fieldset><fieldset><legend>Számlázás</legend><label className="shop-check"><input type="checkbox" checked={same} onChange={e=>setSame(e.target.checked)}/>Megegyezik a szállítási címmel</label>{!same&&<Address prefix="billing"/>}</fieldset><label className="shop-check"><input type="checkbox" checked={fail} onChange={e=>setFail(e.target.checked)}/>Sikertelen rendelés szimulálása (teszt)</label></div><aside className="shop-panel shop-form">{summary}<label>Ajándékutalvány kódja<input value={code} onChange={e=>{setCode(e.target.value);setVoucher(0);setNotice('');}} placeholder="DEMO5000"/></label><button type="button" className="shop-secondary" onClick={()=>{const ok=coupons.find(c=>c.active&&c.code===code.trim().toUpperCase());setVoucher(ok?.amount??0);setNotice(ok?'Demó utalvány alkalmazva.':'Érvénytelen demó kód.');}}>Beváltás</button><p className="shop-small">Az adminfelületen aktív demó kuponok használhatók.</p><p role="status">{notice}</p><label className="shop-check"><input type="checkbox" required/><span>Elfogadom az <a href="#/aszf" target="_blank" rel="noopener noreferrer">ÁSZF tervezetét</a>.</span></label><label className="shop-check"><input type="checkbox" required/><span>Megismertem az <a href="#/adatkezeles" target="_blank" rel="noopener noreferrer">adatkezelési tájékoztatót</a>.</span></label><button className="shop-button" type="submit" disabled={unavailable||!shipping||order?.status==='pending'}>Demó rendelés leadása</button></aside></form></main>;
}
