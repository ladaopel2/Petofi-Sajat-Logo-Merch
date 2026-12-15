import HeroCarousel from '../components/home/HeroCarousel';
import CategoryGrid from '../components/home/CategoryGrid';
import LatestProducts from '../components/home/LatestProducts';
import Newsletter from '../components/home/Newsletter';
import './home.css';
export default function Home() {
  return <main className="container home-page"><HeroCarousel /><CategoryGrid /><LatestProducts /><Newsletter /></main>;
}