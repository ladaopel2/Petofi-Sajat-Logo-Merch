import type { Product } from '../../data/products';
export default function ProductCard({ product }: { product: Product }) {
  return <article className="home-product"><a href={'#/termek/' + product.id}><div className="image-placeholder product-image" role="img" aria-label={product.name + ' – termékkép helye'}>Termékkép</div><h3>{product.name}</h3><p>{product.description}</p><strong>{product.price.toLocaleString('hu-HU')} Ft</strong></a></article>;
}