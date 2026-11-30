import type { Entry } from '../lib/catalog';

export function Catalog({ entries, open, query }: { entries: Entry[]; open: (id: string) => void; query: string }) {
  if (!entries.length) {
    return (
      <div className="empty">
        <b>Ештеңе табылмады</b>
        <p>«{query}» сұранысы бойынша мәтін жоқ. Басқа сөзбен іздеп көріңіз немесе сүзгілерді тазалаңыз.</p>
      </div>
    );
  }
  return (
    <div className="cards">
      {entries.map(({ text: t, section: s }) => (
        <article key={t.id} className="tcard" style={{ ['--c' as string]: s.color }}>
          <div className="tcard-top">
            <span className="lesson">{t.lesson}-сабақ</span>
            <span className="genre">{t.genre}</span>
          </div>
          <h3><a href={'#t-' + t.id} onClick={(e) => { e.preventDefault(); open(t.id); }}>{t.title}</a></h3>
          <p className="author">{t.author ? t.author : t.source ? t.source : 'Халық ауыз әдебиеті'}{t.translator ? ` · аударған ${t.translator}` : ''}</p>
          <dl className="tmeta">
            <div><dt>{s.part}-бөлім</dt><dd>{s.title}</dd></div>
            <div><dt>Тапсырма</dt><dd>{t.tasks.length}</dd></div>
            <div><dt>Оқулық</dt><dd>б. {t.pages}</dd></div>
          </dl>
          <button className="btn primary" onClick={() => open(t.id)}>Мәтінді ашу</button>
        </article>
      ))}
    </div>
  );
}
