import { useState } from 'react';
const slides = [
  { title: 'Fő kampánycím', description: 'Rövid leírás a kiemelt ajánlatról, kollekcióról vagy kampányról.', href: '#/termekek' },
  { title: 'Egyedi termékek', description: 'Tedd személyessé kedvenc termékeidet.', href: '#/kategoria/egyedi' },
  { title: 'Ajándékötletek', description: 'Találd meg a hozzád illő ajándékot.', href: '#/kategoria/ajandekutalvany' },
];
export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const move = (delta: number) => setIndex(value => (value + delta + slides.length) % slides.length);
  const slide = slides[index];
  return <section className="home-hero" aria-label="Kiemelt ajánlatok" aria-roledescription="carousel" onKeyDown={event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); move(event.key === 'ArrowLeft' ? -1 : 1); }
  }}>
    <div className="hero-slide" aria-live="polite">
      <div className="hero-copy"><h1>{slide.title}</h1><p>{slide.description}</p><a className="home-button" href={slide.href}>Vásárlás most</a></div>
      <div className="image-placeholder hero-image" role="img" aria-label="Kampánykép helye">HERO kép</div>
    </div>
    <div className="carousel-controls"><button type="button" onClick={() => move(-1)} aria-label="Előző ajánlat">‹</button><div className="carousel-dots">{slides.map((item, i) => <button type="button" key={item.title} aria-label={i + 1 + '. ajánlat'} aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}><span /></button>)}</div><button type="button" onClick={() => move(1)} aria-label="Következő ajánlat">›</button></div>
  </section>;
}