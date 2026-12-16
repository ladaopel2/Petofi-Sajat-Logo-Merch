import { useStore, publicProducts } from '../data/admin';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Product, ProductKind } from '../data/products';
import type { CartItem } from '../data/cart';
import ProductCard from '../components/home/ProductCard';
import './home.css';
import './product-detail.css';

function kindOf(p: Product): ProductKind {
  if (p.kind) return p.kind;
  if (p.category === 'polok' || p.category === 'puloverek') return 'clothing';
  if (p.category === 'ajandekutalvany') return 'voucher';
  if (p.category === 'telefontokok' || p.category === 'iroeszkozok' || p.id === 'penztarca') return 'color';
  return 'simple';
}
const money = (n: number) => n.toLocaleString('hu-HU') + ' Ft';
export default function ProductDetail({ product, onAdd }: { product: Product; onAdd: (item: CartItem) => boolean }) {
  const store=useStore(); const categories=store.categories; const products=publicProducts(store);
  const kind = kindOf(product);
  const sizes = product.sizes ?? (kind === 'clothing' ? ['S','M','L','XL','XXL'] : []);
  const colors = product.colors ?? (kind === 'clothing' || kind === 'color' ? ['Fekete','Fehér','Piros'] : []);
  const [size,setSize] = useState('');
  const [color,setColor] = useState('');
  const [quantity,setQuantity] = useState(1);
  const [artwork,setArtwork] = useState<File | null>(null);
  const [preview,setPreview] = useState('');
  const [text,setText] = useState('');
  const [font,setFont] = useState('Arial');
  const [ink,setInk] = useState('#211D21');
  const [error,setError] = useState('');
  const [message,setMessage] = useState('');
  const [view,setView] = useState(0);
  useEffect(() => {
    if (!artwork) { setPreview(''); return; }
    const url = URL.createObjectURL(artwork);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [artwork]);
  const category = categories.find(([slug])=>slug===product.category);
  const related = products.filter(p=>p.id!==product.id).sort((a,b)=>Number(b.category===product.category)-Number(a.category===product.category)).slice(0,4);
  function chooseFile(file?: File) {
    setArtwork(null); setError(''); setMessage('');
    if (!file) return;
    if (!['image/png','image/svg+xml'].includes(file.type) || file.size > 5*1024*1024 || !file.size) { setError('PNG vagy SVG fájlt válassz, legfeljebb 5 MB méretben.'); return; }
    setArtwork(file);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMessage(''); setError('');
    if ((sizes.length && !size) || (colors.length && !color)) { setError('Válaszd ki a szükséges méretet és színt.'); return; }
    if (kind==='image' && !artwork) { setError('Válassz egy képfájlt.'); return; }
    if (kind==='text' && !text.trim()) { setError('Add meg a feliratot.'); return; }
    if (!Number.isInteger(quantity) || quantity<1 || quantity>Math.min(99,product.stock??99)) { setError('A mennyiség legyen pozitív egész szám, legfeljebb az elérhető készlet és 99 darab.'); return; }
    const added=onAdd({id:crypto.randomUUID(), productId:product.id,name:product.name,unitPrice:product.price,quantity,size:size||undefined,color:color||undefined,artwork:kind==='image'?artwork??undefined:undefined,personalization:kind==='text'?{text:text.trim(),font,color:ink}:undefined});
    if(!added){setError('Nincs elegendő készlet.');return;}
    setMessage('A termék bekerült a demó kosárba.');
  }
  return <main className="container detail-page">
    <nav aria-label="Morzsanavigáció"><a href="#/">Főoldal</a> / <a href={'#/kategoria/'+product.category}>{category?.[1]}</a> / {product.name}</nav>
    <div className="detail-layout">
      <section aria-label="Termékkép és előnézet">
        <div className="detail-preview" style={{background:color==='Fekete'?'#211D21':color==='Piros'?'#C10206':'#DFE2DB',color:color==='Fekete'||color==='Piros'?'#FFFBF2':'#211D21'}}>
          {kind==='image' && preview ? <img src={preview} alt="Feltöltött minta előnézete" onError={()=>{setArtwork(null);setError('A kép nem jeleníthető meg. Válassz másik fájlt.');}}/> : kind==='text' && text ? <span className="detail-print" style={{fontFamily:font,color:ink}}>{text}</span> : <span>{product.name} – {view===0?'elölnézet':'részletnézet'} (helyőrző)</span>}
        </div>
        <div className="detail-thumbs">{['Elölnézet','Részletnézet'].map((label,i)=><button type="button" key={label} aria-pressed={view===i} onClick={()=>setView(i)}>{label}</button>)}</div>
        <p className="detail-note">Szemléltető előnézet, nem gyártási látványterv.</p>
      </section>
      <section><h1>{product.name}</h1><p>{product.description}</p><p className="detail-price">{money(product.price)}</p><p className="detail-note">Demóár, adóval együtt.</p>
        <form className="detail-form" onSubmit={submit} onChange={()=>setMessage('')}>
          {!!colors.length && <label>Szín<select required value={color} onChange={e=>setColor(e.target.value)}><option value="">Válassz színt</option>{colors.map(c=><option key={c}>{c}</option>)}</select></label>}
          {!!sizes.length && <><label>Méret<select required value={size} onChange={e=>setSize(e.target.value)}><option value="">Válassz méretet</option>{sizes.map(s=><option key={s}>{s}</option>)}</select></label><a href="#/merettablazat" target="_blank" rel="noopener noreferrer">Mérettáblázat</a></>}
          {kind==='image' && <><label>Saját minta (PNG vagy SVG, max. 5 MB)<input type="file" accept=".png,.svg,image/png,image/svg+xml" onChange={e=>chooseFile(e.target.files?.[0])}/></label><p className="detail-note">A fájl csak a böngésző memóriájában marad. Ne használj bizalmas képet.</p></>}
          {kind==='text' && <><label>Felirat<textarea required maxLength={60} value={text} onChange={e=>setText(e.target.value)}/></label><label>Betűtípus<select value={font} onChange={e=>setFont(e.target.value)}>{['Arial','Georgia','monospace'].map(f=><option key={f}>{f}</option>)}</select></label><label>Felirat színe<input type="color" value={ink} onChange={e=>setInk(e.target.value)}/></label></>}
          {kind==='voucher' && <p>Névérték: {money(product.price)}. Bemutató utalvány, nem váltható be.</p>}
          <label>Mennyiség<input type="number" min="1" max={Math.min(99,product.stock??99)} step="1" required value={quantity||''} onChange={e=>setQuantity(Number(e.target.value))}/></label>
          <strong>Összesen: {money(product.price*(Number.isInteger(quantity)&&quantity>=1&&quantity<=99?quantity:0))}</strong>
          {error && <p role="alert" className="detail-error">{error}</p>}
          <p>Készlet: {product.stock??0} db (demó)</p><button disabled={!product.stock} className="home-button" type="submit">Kosárba helyezés</button>
          <p role="status">{message}</p>{message && <a href="#/kosar">Kosár megtekintése</a>}
        </form>
      </section>
    </div>
    <section className="detail-info"><h2>Termékleírás</h2><p>{product.description}</p><h2>Technikai információk</h2><p>Kategória: {category?.[1]}. A pontos anyagösszetétel, méretek és készletadatok később kerülnek megadásra.</p></section>
    <section><h2>Kapcsolódó termékek</h2><div className="detail-related">{related.map(p=><ProductCard key={p.id} product={p}/>)}</div></section>
  </main>;
}
