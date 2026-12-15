import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';

export default function App() {
  return <div className="shell"><div className="notice">Oktatási célú demonstráció – valós vásárlás nem lehetséges.</div><Header /><Home /><Footer /></div>;
}