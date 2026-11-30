import { useEffect, useState } from 'react';
import type { Text } from '../data/types';
import { type Entry, ENTRIES } from '../lib/catalog';
import { load, save } from '../lib/storage';
import { TaskList } from './TaskList';
import { TeacherPanel } from './TeacherPanel';

export function TextView({ entry, open, home }: { entry: Entry; open: (id: string) => void; home: () => void }) {
  const { text: t, section: s, index } = entry;
  const [size, setSize] = useState(() => load('fontSize', 19));
  useEffect(() => save('fontSize', size), [size]);
  const prev = ENTRIES[index - 1];
  const next = ENTRIES[index + 1];

  return (
    <main className="reader" style={{ ['--c' as string]: s.color, ['--fs' as string]: size + 'px' }}>
      <div className="band tight crumbs">
        <button className="btn ghost back" onClick={home}>← Каталог</button>
        <span className="muted">{entry.book.grade}-сынып · {s.part}-бөлім{s.quarter ? ` · ${s.quarter}-тоқсан` : ''} › {s.title} › {t.lesson}-сабақ: {t.lessonTitle}</span>
      </div>

      <section className="band text-head">
        <div>
          <p className="kicker">{t.lesson}-сабақ · {t.genre}</p>
          <h1>{t.title}</h1>
          <p className="author big">
            {t.author ?? t.source ?? 'Халық ауыз әдебиеті'}
            {t.translator && <span> · аударған {t.translator}</span>}
            {t.author && t.source && <span> · {t.source}</span>}
          </p>
        </div>
        <div className="sizer" role="group" aria-label="Әріп өлшемі">
          <button className="btn ghost" onClick={() => setSize(Math.max(15, size - 2))} aria-label="Кішірейту">A−</button>
          <span>{size}</span>
          <button className="btn ghost" onClick={() => setSize(Math.min(32, size + 2))} aria-label="Үлкейту">A+</button>
        </div>
      </section>

      <section className="band text-wrap">
        <article className="textcard">
          <TextBody t={t} part={s.part} />
          {t.glossary && (
            <aside className="gloss">
              <h3>Сөздік</h3>
              <dl>{t.glossary.map(([w, m]) => <div key={w}><dt>{w}</dt><dd>{m}</dd></div>)}</dl>
            </aside>
          )}
          {t.note && <p className="note">{t.note}</p>}
          <p className="pageref">Оқулық, {s.part}-бөлім, {t.pages}-бет</p>
        </article>
      </section>

      <TaskList t={t} />
      <TeacherPanel t={t} />

      <nav className="band pager" aria-label="Мәтіндер арасында жылжу">
        {prev ? <button className="btn ghost" onClick={() => open(prev.text.id)}>← {prev.text.title}</button> : <span />}
        {next ? <button className="btn ghost" onClick={() => open(next.text.id)}>{next.text.title} →</button> : <span />}
      </nav>
    </main>
  );
}

/** **қалың** белгісін өңдеу */
function rich(line: string) {
  return line.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith('**') ? <b key={i}>{p.slice(2, -2)}</b> : <span key={i}>{p}</span>));
}

function TextBody({ t, part }: { t: Text; part: number }) {
  const [own, setOwn] = useState<string>(() => load('text:' + t.id, ''));
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(own);
  useEffect(() => { const v = load('text:' + t.id, ''); setOwn(v); setDraft(v); setEditing(false); }, [t.id]);

  if (t.body) {
    if (t.poem) {
      const stanzas = t.body.split(/\n\s*\n/);
      return <div className="body poem">{stanzas.map((st, i) => <p key={i}>{st.split('\n').map((l, j) => <span key={j} className="line">{rich(l)}</span>)}</p>)}</div>;
    }
    return (
      <div className="body prose">
        {t.body.split('\n').map((l, i) => (l.startsWith('[') ? <p key={i} className="ed">{l.replace(/^\[|\]$/g, '')}</p> : <p key={i}>{rich(l)}</p>))}
      </div>
    );
  }

  return (
    <div className="body">
      <div className="copyright">
        <b>Толық мәтін – оқулықтың {part}-бөлімі, {t.pages}-бетінде.</b>
        <span>Шығарма авторлық құқықпен қорғалғандықтан, платформада толық көшірілмеген. Төменде – мұғалімге арналған мазмұн желісі; тапсырмалар оқулықтағы мәтінге негізделген.</span>
      </div>
      {own && !editing && (
        <div className={'own' + (t.poem || t.genre === 'Өлең' ? ' poem' : ' prose')}>
          <div className="own-head"><b>Оқулықтан қосылған мәтін</b><button className="btn ghost sm" onClick={() => setEditing(true)}>Өзгерту</button></div>
          {own.split(/\n/).map((l, i) => <p key={i}>{l || ' '}</p>)}
        </div>
      )}
      <h3 className="sum-h">Мазмұн желісі</h3>
      <ol className="summary">{t.summary?.map((x, i) => <li key={i}>{x}</li>)}</ol>
      {!own && !editing && <button className="btn soft" onClick={() => setEditing(true)}>+ Оқулықтан толық мәтінді қосу</button>}
      {editing && (
        <div className="editor">
          <label htmlFor={'own-' + t.id}>Мәтінді оқулықтан қойыңыз. Ол тек осы браузерде сақталады.</label>
          <textarea id={'own-' + t.id} rows={10} value={draft} onChange={(e) => setDraft(e.target.value)} />
          <div className="row">
            <button className="btn primary" onClick={() => { save('text:' + t.id, draft.trim()); setOwn(draft.trim()); setEditing(false); }}>Сақтау</button>
            <button className="btn ghost" onClick={() => { setDraft(own); setEditing(false); }}>Бас тарту</button>
            {own && <button className="btn ghost danger" onClick={() => { save('text:' + t.id, ''); setOwn(''); setDraft(''); setEditing(false); }}>Өшіру</button>}
          </div>
        </div>
      )}
    </div>
  );
}
