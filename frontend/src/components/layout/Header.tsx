import { useEffect, useRef, useState } from 'react';
import { categories } from '../../data/navigation';
import './layout.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapper = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (!open) return;
    search.current?.focus();
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const navigate = () => { setOpen(false); setQuery(''); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('hashchange', navigate);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('hashchange', navigate);
    };
  }, [open]);
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const matches = categories.filter(([, name]) => normalize(name).includes(normalize(query.trim())));
  return <header className="container header" ref={wrapper}>
    <a className="logo" href="#/" onClick={() => setOpen(false)}>PRINTORA</a>
    <button ref={toggle} type="button" className="nav-control menu-toggle" aria-label={open ? 'Menü bezárása' : 'Menü megnyitása'} aria-expanded={open} aria-controls="category-menu" onClick={() => setOpen(value => !value)}><span aria-hidden="true">{open ? '×' : '☰'}</span></button>
    <nav id="category-menu" className="category-menu" aria-label="Termékkategóriák" hidden={!open}>
      <label htmlFor="category-search">Keresés</label>
      <input ref={search} id="category-search" type="search" placeholder="Keresés a kategóriák között" value={query} onChange={event => setQuery(event.target.value)} />
      <ul><li><a href="#/termekek" onClick={() => setOpen(false)}>Összes termék</a></li>{matches.map(([slug, name]) => <li key={slug}><a href={'#/kategoria/' + slug} onClick={() => setOpen(false)}>{name}</a></li>)}</ul>
      {matches.length === 0 && <p role="status">Nincs egyező kategória.</p>}
    </nav>
    <div className="header-actions"><a className="nav-control" href="#/fiok" aria-label="Fiók"><span className="account-symbol" aria-hidden="true" /><span>Fiók</span></a><a className="nav-control" href="#/kosar" aria-label="Kosár"><span className="cart-symbol" aria-hidden="true" /><span>Kosár</span></a></div>
  </header>;
}