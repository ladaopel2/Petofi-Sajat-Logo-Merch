import { useStore, publicProducts } from '../../data/admin';
import ProductCard from './ProductCard';
export default function LatestProducts() {
  const latestProducts=publicProducts(useStore()).slice(0,6);
  return <section aria-labelledby="latest-title"><h2 id="latest-title">Legújabb termékek</h2><div className="home-products">{latestProducts.map(product => <ProductCard key={product.id} product={product} />)}</div><div className="all-products"><a className="home-button" href="#/termekek">Összes termék megtekintése</a></div></section>;
}