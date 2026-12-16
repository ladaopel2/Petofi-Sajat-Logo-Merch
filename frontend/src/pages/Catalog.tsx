import { useStore, publicProducts } from '../data/admin';
import { useState } from 'react';
import type { Category } from '../data/products';
import ProductCard from '../components/home/ProductCard';
import './home.css';
import './catalog.css';

const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export default function Catalog({ category }: { category?: Category }) {
  const store=useStore(); const categories=store.categories; const products=publicProducts(store);
  const [query, setQuery] = useState('');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [sort, setSort] = useState('default');
  const title = categories.find(([slug]) => slug === category)?.[1] ?? 'Összes termék';
  const invalid = min !== '' && max !== '' && Number(min) > Number(max);
  const filtered = products.filter(p => (!category || p.category === category)
    && normalize(p.name + ' ' + p.description).includes(normalize(query.trim()))
    && (min === '' || p.price >= Number(min)) && (max === '' || p.price <= Number(max)));
  if (sort === 'price-asc') filtered.sort((a,b) => a.price-b.price);
  if (sort === 'price-desc') filtered.sort((a,b) => b.price-a.price);
  if (sort === 'name-asc') filtered.sort((a,b) => a.name.localeCompare(b.name,'hu'));
  if (sort === 'name-desc') filtered.sort((a,b) => b.name.localeCompare(a.name,'hu'));
  const reset = () => { setQuery(''); setMin(''); setMax(''); setSort('default'); };
  return <main className="container catalog-page">
    <nav aria-label="Morzsanavigáció" className="catalog-breadcrumb"><a href="#/">Főoldal</a> / {category ? <><a href="#/termekek">Összes termék</a> / {title}</> : title}</nav>
    <h1>{title}</h1><p>Bemutató termékek és árak, nem valódi készlet.</p>
    <nav className="catalog-categories" aria-label="Termékkategóriák"><a href="#/termekek" aria-current={!category ? 'page' : undefined}>Összes termék</a>{categories.map(([slug,name]) => <a key={slug} href={'#/kategoria/'+slug} aria-current={category===slug?'page':undefined}>{name}</a>)}</nav>
    <section className="catalog-filters" aria-label="Keresés és szűrés">
      <label>Keresés<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Termék neve vagy leírása" /></label>
      <label>Minimum ár (Ft)<input type="number" min="0" step="1" value={min} onChange={e=>setMin(e.target.value===''?'':String(Math.max(0,Number(e.target.value))))} /></label>
      <label>Maximum ár (Ft)<input type="number" min="0" step="1" value={max} onChange={e=>setMax(e.target.value===''?'':String(Math.max(0,Number(e.target.value))))} /></label>
      <label>Rendezés<select value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Alapértelmezett</option><option value="price-asc">Ár: növekvő</option><option value="price-desc">Ár: csökkenő</option><option value="name-asc">Név: A–Z</option><option value="name-desc">Név: Z–A</option></select></label>
      <button type="button" className="home-button" onClick={reset}>Szűrők törlése</button>
    </section>
    {invalid ? <p role="alert">A minimum ár nem lehet nagyobb a maximum árnál.</p> : <><p role="status">{filtered.length} termék</p>{filtered.length ? <div className="catalog-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <section className="catalog-empty"><h2>Nincs találat</h2><p>Próbálj más keresést vagy árhatárt.</p><button className="home-button" onClick={reset}>Szűrők törlése</button></section>}</>}
  </main>;
}
