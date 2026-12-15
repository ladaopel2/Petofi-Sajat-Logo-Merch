import { categories } from '../../data/navigation';
export default function CategoryGrid() {
  return <section aria-labelledby="categories-title"><h2 id="categories-title">Termékeink</h2><ul className="home-categories">{categories.map(([slug, name]) => <li key={slug}><a href={'#/kategoria/' + slug}>{slug === 'egyedi' ? 'Egyedi termékek' : name}</a></li>)}</ul></section>;
}