import { useEffect, useState } from 'react';
import { byId } from './lib/catalog';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { TextView } from './components/TextView';

/** Маршрут: #t-<мәтін-id> – мәтін беті; басқасы – басты бет (#katalog, #adistemelik – бөлімдер) */
function readHash() { return decodeURIComponent(location.hash.replace(/^#/, '')); }

export function App() {
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const on = () => setHash(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const entry = hash.startsWith('t-') ? byId(hash.slice(2)) : undefined;

  useEffect(() => {
    if (entry) { window.scrollTo(0, 0); document.title = entry.text.title + ' · ОҚУ SMART'; return; }
    document.title = 'ОҚУ SMART';
    if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
  }, [hash]);

  const go = (h: string) => {
    if (h) location.hash = h;
    else { history.replaceState(null, '', location.pathname + location.search); setHash(''); window.scrollTo(0, 0); }
  };
  const open = (id: string) => go('t-' + id);

  return (
    <>
      <Header onHome={() => go('')} />
      {entry ? <TextView entry={entry} open={open} home={() => go('katalog')} /> : <Home open={open} />}
      <footer className="foot">
        <span><b>ОҚУ SMART</b> · Оқы. Түсін. Талда. Ойлан.</span>
        <span className="footauthor"><b>Сагинова Шолпан</b><br />№225 орта мектебі, бастауыш пәні мұғалімі</span>
        <span className="muted">Дереккөз: «Әдебиеттік оқу», 3-сынып оқулығы, 1 және 2-бөлім. Тапсырмалар – ББЖМ форматындағы дамыту жаттығулары (ресми үлгі емес).</span>
      </footer>
    </>
  );
}
