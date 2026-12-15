import { useState } from 'react';
import type { FormEvent } from 'react';
export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }
  return <section className="home-newsletter" aria-labelledby="newsletter-title"><h2 id="newsletter-title">Iratkozz fel hírlevelünkre!</h2><p>Értesülj az újdonságokról és akciókról.</p><form onSubmit={submit} onChange={() => setSubmitted(false)}><div className="newsletter-row"><label className="home-sr-only" htmlFor="newsletter-email">E-mail címed</label><input id="newsletter-email" type="email" placeholder="E-mail címed" required autoComplete="email" /><button className="home-button" type="submit">Feliratkozás</button></div><label className="newsletter-consent"><input type="checkbox" required /> Hozzájárulok a hírlevél küldéséhez.</label><p className="newsletter-note">Demó űrlap, az adatokat nem tároljuk és nem továbbítjuk.</p><p role="status">{submitted ? 'A tesztfeliratkozás sikeres. Valódi feliratkozás nem történt.' : ''}</p></form></section>;
}