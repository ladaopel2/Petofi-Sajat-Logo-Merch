import { useState } from 'react';
import type { FormEvent } from 'react';
import './account.css';
import type {ManagedOrder} from '../data/admin';

export type DemoUser = { name: string };
export const accountRoutes = ['/fiok', '/bejelentkezes', '/regisztracio', '/elfelejtett-jelszo'];
type Props = { orders:ManagedOrder[]; route: string; user: DemoUser | null; onLogin: (user: DemoUser) => void; onLogout: () => void };

function Password({ id, label, registration = false }: { id: string; label: string; registration?: boolean }) {
  const [visible, setVisible] = useState(false);
  return <div className="account-field"><label htmlFor={id}>{label}</label><div className="password-row"><input id={id} name={id} type={visible ? 'text' : 'password'} required minLength={registration ? 8 : undefined} autoComplete={registration ? 'new-password' : 'current-password'} /><button type="button" aria-controls={id} aria-pressed={visible} onClick={() => setVisible(v => !v)}>{visible ? 'Elrejtés' : 'Mutatás'}</button></div></div>;
}

export default function Account({ route, user, onLogin, onLogout, orders }: Props) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const register = route === '/regisztracio';
  const reset = route === '/elfelejtett-jelszo';
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(''); setMessage('');
    const form = event.currentTarget;
    const data = new FormData(form);
    if (register && data.get('password') !== data.get('confirm')) {
      setError('A két jelszó nem egyezik.'); return;
    }
    if (register && !String(data.get('name') ?? '').trim()) {
      setError('Kérjük, adj meg egy nevet.'); return;
    }
    form.reset();
    if (reset) { setMessage('A tesztigénylés sikeres. Valódi e-mail nem került kiküldésre.'); return; }
    if (register) { setMessage('A tesztregisztráció sikeres. Valódi fiók nem jött létre.'); return; }
    onLogin({ name: 'Tesztfelhasználó' });
    window.location.hash = '/fiok';
  }
  if (route === '/fiok' && user) return <main className="container account-page"><h1>Saját fiók</h1><p>Üdvözlünk, {user.name}!</p><div className="account-dashboard"><section className="account-panel"><h2>Személyes adatok</h2><p>Név: {user.name}</p><p>Demó munkamenet – valódi hitelesítés nélkül.</p><button className="account-button" onClick={() => { onLogout(); window.location.hash = '/bejelentkezes'; }}>Kijelentkezés</button></section><section className="account-panel"><h2>Rendelési előzmények</h2><p>Az aktuális böngészős demó munkamenet rendelései (nem személyhez kötöttek).</p>{orders.length? <ul>{orders.map(o=><li key={o.id}>{o.id} – {o.status} – {o.total.toLocaleString('hu-HU')} Ft</li>)}</ul>:<p>Még nincs rendelés.</p>}<a href="#/termekek">Termékek böngészése</a></section></div></main>;
  return <main className="container account-page"><section className="account-panel account-form"><h1>{register ? 'Regisztráció' : reset ? 'Elfelejtett jelszó' : 'Bejelentkezés'}</h1><p className="account-note">Oktatási demó. Kérjük, csak kitalált adatokat használj. Az űrlap nem továbbít és nem tárol hitelesítési adatokat.</p><form onSubmit={submit} onChange={() => { setError(''); setMessage(''); }}>
    {register && <div className="account-field"><label htmlFor="name">Teljes név</label><input id="name" name="name" required autoComplete="off" /></div>}
    <div className="account-field"><label htmlFor="email">E-mail-cím</label><input id="email" name="email" type="email" required autoComplete="off" /></div>
    {!reset && <Password id="password" label="Jelszó" registration={register} />}
    {register && <><p className="account-note">Legalább 8 karakter.</p><Password id="confirm" label="Jelszó megerősítése" registration /><label className="account-consent"><input type="checkbox" required /><span>Elfogadom az <a href="#/aszf" target="_blank" rel="noopener noreferrer">ÁSZF-et</a>, és megismertem az <a href="#/adatkezeles" target="_blank" rel="noopener noreferrer">adatkezelési tájékoztatót</a>.</span></label></>}
    {!register && !reset && <a href="#/elfelejtett-jelszo">Elfelejtetted a jelszavad?</a>}
    {error && <p className="account-error" role="alert">{error}</p>}
    <button className="account-button" type="submit">{register ? 'Regisztráció' : reset ? 'Visszaállítás igénylése' : 'Bejelentkezés'}</button>
    <p role="status">{message}</p>
  </form>{register || reset ? <a href="#/bejelentkezes">Vissza a bejelentkezéshez</a> : <p>Nincs még fiókod? <a href="#/regisztracio">Regisztráció</a></p>}</section></main>;
}
