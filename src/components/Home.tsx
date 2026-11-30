import { useMemo, useState } from 'react';
import { BOOKS } from '../data/books';
import { SKILLS, LEVELS, WEAK_SKILLS, type SkillId, type Level } from '../data/types';
import { GOALS } from '../data/curriculum';
import { ENTRIES, TOTAL_TASKS, GENRE_GROUPS, search, type Filters } from '../lib/catalog';
import { load, save } from '../lib/storage';
import { Catalog } from './Catalog';
import { Monitoring } from './Monitoring';
import { LogoFull } from './Logo';

const EMPTY: Filters = { grade: 3, q: '', part: 0, quarter: 0, goal: '', section: '', genre: '', skill: 0, level: '' };
const GRADES = [3, 4];

export function Home({ open }: { open: (id: string) => void }) {
  const [f, setF] = useState<Filters>(() => ({ ...EMPTY, ...load<Partial<Filters>>('filters', {}) }));
  const grade = f.grade || 3;
  const set = (p: Partial<Filters>) => { const n = { ...f, ...p }; setF(n); save('filters', n); };
  const setGrade = (g: number) => set({ ...EMPTY, grade: g });
  const results = useMemo(() => search(f), [f]);
  const book = BOOKS.find((b) => b.grade === grade);
  const active = f.q || f.part || f.quarter || f.goal || f.section || f.genre || f.skill || f.level;
  const parts = book ? [...new Set(book.sections.map((s) => s.part))] : [];
  const gradeEntries = ENTRIES.filter((e) => e.book.grade === grade);
  const hasQuarters = !!book?.sections.some((s) => s.quarter);

  return (
    <main>
      <section className="hero band">
        <div className="hero-text">
          <p className="kicker">Мұғалімге арналған әдістемелік цифрлық ресурс</p>
          <h1>Оқу сауаттылығын дамыту платформасы</h1>
          <p className="lead">
            3 және 4-сыныптың «Әдебиеттік оқу» оқулықтарындағы барлық мәтін және әр мәтінге арналған 4–5 тапсырма бір бетте.
            Жауап кілті, күрделілік деңгейі мен тексерілетін дағды – мұғалімге ғана көрінеді.
          </p>
          <a className="bbzhm-note" href="#bbzhm">
            <span className="bbzhm-tag">ББЖМ-2025</span>
            <span>
              Қызылорда облысының 4-сыныптарында оқу сауаттылығы бойынша табыстылық – <b>50,9%</b> (ҚР бойынша – 53,9%).
              Ең төмен нәтиже – жоғары деңгейдегі тапсырмаларда (<b>43,8%</b>): мәтін түрін анықтау, сөздің мағынасын түсіну, мәтіндерді салыстыру.
              Платформадағы тапсырмалар дәл осы әлсіз дағдыларды дамытуға бағытталған.
            </span>
          </a>
          <div className="stats">
            <div><b>{gradeEntries.length}</b><span>мәтін</span></div>
            <div><b>{gradeEntries.reduce((n, e) => n + e.text.tasks.length, 0)}</b><span>тапсырма</span></div>
            <div><b>{book?.sections.length ?? 0}</b><span>тарау</span></div>
            <div><b>13</b><span>дағды</span></div>
          </div>
          <div className="authorcard">
            <span className="avatar" aria-hidden="true">СШ</span>
            <span>
              <b>Сагинова Шолпан</b>
              <small>№225 орта мектебі, бастауыш пәні мұғалімі</small>
            </span>
          </div>
        </div>
        <HeroArt />
      </section>

      <section className="band tight">
        <div className="grade-row" role="radiogroup" aria-label="Сынып таңдау">
          <span className="label">Сынып:</span>
          {GRADES.map((g) => {
            const has = BOOKS.some((b) => b.grade === g);
            return (
              <button key={g} role="radio" aria-checked={grade === g} disabled={!has}
                className={'chip grade' + (grade === g ? ' on' : '')} onClick={() => setGrade(g)}>
                {g}-сынып{!has && <small> · жақында</small>}
              </button>
            );
          })}
        </div>

        {book && parts.map((p) => {
          const secs = book.sections.filter((s) => s.part === p);
          const onPart = f.part === p;
          return (
            <div key={p} className="partblock">
              <div className="parthead">
                <h2>{p}-бөлім</h2>
                <span className="muted">{secs[0].texts[0].lesson}–{secs[secs.length - 1].texts[secs[secs.length - 1].texts.length - 1].lesson}-сабақтар · {secs.reduce((n, s) => n + s.texts.length, 0)} мәтін</span>
                <button className={'chip sm' + (onPart ? ' on' : '')} onClick={() => { set({ part: onPart ? 0 : p, section: '' }); document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' }); }}>
                  {onPart ? 'Барлығын көрсету' : `${p}-бөлім мәтіндері`}
                </button>
              </div>
              <div className="sections">
                {secs.map((s) => {
                  const ts = s.texts;
                  const on = f.section === s.id;
                  const idx = book.sections.indexOf(s) + 1;
                  return (
                    <button key={s.id} className={'sec' + (on ? ' on' : '')} style={{ ['--c' as string]: s.color }}
                      onClick={() => { set({ section: on ? '' : s.id, part: 0 }); document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' }); }}>
                      <span className="secnum">{idx}-тарау{s.quarter ? ` · ${s.quarter}-тоқсан` : ''}</span>
                      <b>{s.title}</b>
                      <span className="secmeta">{ts[0].lesson}–{ts[ts.length - 1].lesson}-сабақтар · {ts.length} мәтін · {ts.reduce((n, t) => n + t.tasks.length, 0)} тапсырма</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      <section className="band" id="katalog">
        <div className="cat-head">
          <h2>Мәтіндер каталогы</h2>
          <p className="muted">{results.length} мәтін табылды</p>
        </div>
        <div className="filters">
          <label className="searchbox">
            <span className="sr">Іздеу</span>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <input type="search" placeholder="Мәтін атауы, автор, сабақ немесе мәтіндегі сөз..." value={f.q} onChange={(e) => set({ q: e.target.value })} />
          </label>
          {parts.length > 1 && <select aria-label="Кітап бөлімі" value={f.part} onChange={(e) => set({ part: Number(e.target.value), section: '' })}>
            <option value={0}>Барлық бөлім</option>
            {parts.map((p) => <option key={p} value={p}>{p}-бөлім</option>)}
          </select>}
          {hasQuarters && <select aria-label="Тоқсан" value={f.quarter} onChange={(e) => set({ quarter: Number(e.target.value), section: '' })}>
            <option value={0}>Барлық тоқсан</option>
            {[...new Set((book?.sections ?? []).map((s) => s.quarter).filter(Boolean))].map((q) => <option key={q} value={q}>{q}-тоқсан</option>)}
          </select>}
          <select aria-label="Тарау" value={f.section} onChange={(e) => set({ section: e.target.value })}>
            <option value="">Барлық тарау</option>
            {(book?.sections ?? []).filter((s) => (!f.part || s.part === f.part) && (!f.quarter || s.quarter === f.quarter)).map((s) => <option key={s.id} value={s.id}>{s.part}-б. · {s.title}</option>)}
          </select>
          <select aria-label="Жанр" value={f.genre} onChange={(e) => set({ genre: e.target.value })}>
            <option value="">Барлық жанр</option>
            {GENRE_GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
          <select aria-label="Дағды" value={f.skill} onChange={(e) => set({ skill: Number(e.target.value) as SkillId | 0 })}>
            <option value={0}>Барлық дағды</option>
            {(Object.keys(SKILLS) as unknown as SkillId[]).map((k) => <option key={k} value={k}>{k}. {SKILLS[k].name}{WEAK_SKILLS.includes(Number(k) as SkillId) ? ' ★' : ''}</option>)}
          </select>
          {hasQuarters && <select aria-label="Оқу мақсаты" value={f.goal} onChange={(e) => set({ goal: e.target.value })}>
            <option value="">Барлық оқу мақсаты</option>
            {Object.keys(GOALS).filter((g) => g.startsWith(grade + '.')).map((g) => <option key={g} value={g}>{g} – {GOALS[g].slice(0, 48)}…</option>)}
          </select>}
          <select aria-label="Деңгей" value={f.level} onChange={(e) => set({ level: e.target.value as Level | '' })}>
            <option value="">Барлық деңгей</option>
            {(Object.keys(LEVELS) as Level[]).map((k) => <option key={k} value={k}>{LEVELS[k]}</option>)}
          </select>
          {active && <button className="btn ghost" onClick={() => set({ ...EMPTY, grade })}>Тазалау</button>}
        </div>
        <Catalog entries={results} open={open} query={f.q} />
      </section>

      <TeacherInfo pickSkill={(sk) => { set({ ...EMPTY, grade, skill: sk }); document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' }); }} />
    </main>
  );
}

function TeacherInfo({ pickSkill }: { pickSkill: (s: SkillId) => void }) {
  return (
    <section className="band info" id="adistemelik">
      <h2>Мұғалімге: платформамен қалай жұмыс істеуге болады?</h2>
      <div className="info-grid">
        <div className="card">
          <h3>Сабақта</h3>
          <ol>
            <li>Каталогтан сабақ мәтінін ашыңыз – мәтін мен тапсырмалар бір бетте.</li>
            <li>Экранға шығарғанда «А+» батырмасымен әріп өлшемін үлкейтіңіз.</li>
            <li>Оқушылар орындап болған соң «Жауаптарды көрсету» батырмасын басыңыз.</li>
            <li>«Тапсырмаларды көшіру» арқылы жұмыс парағына қойып, басып шығаруға болады.</li>
          </ol>
        </div>
        <div className="card">
          <h3>Тапсырмалар құрылымы</h3>
          <p>Әр тапсырма оқу бағдарламасындағы 3-сыныптың оқу мақсатына (тоқсанына сай) байланыстырылған – жауап кілтінде коды көрсетілген. </p>
          <p>Әр мәтінге 4–5 тапсырма, форматтары алмасып отырады. Күрделілік: жеңіл ≈ 30%, орташа ≈ 50%, күрделі ≈ 20%.</p>
          <p className="muted small">Бұл – ББЖМ-ның ресми үлгісі емес, оқу сауаттылығын дамытуға арналған ББЖМ форматындағы жаттығулар.</p>
        </div>
        <div className="card">
          <h3>Мәтіндер туралы</h3>
          <p>Халық ауыз әдебиеті, билер мен жыраулардың сөздері және классиктердің (Абай, Ы. Алтынсарин, А. Байтұрсынұлы, Ж. Аймауытов, С. Сейфуллин, М. Дулатұлы, М. Жұмабаев, Ж. Жабаев, Б. Майлин) шығармалары толық берілген.</p>
          <p className="muted small">Авторлық құқықпен қорғалған қазіргі авторлардың шығармалары үшін мазмұн желісі мен оқулық беті көрсетілген; толық мәтінді оқулықтан өзіңіз қоса аласыз – ол тек сіздің браузеріңізде сақталады.</p>
        </div>
      </div>
      <Monitoring pickSkill={pickSkill} />
      <h3 className="skills-h">Тексерілетін 13 дағды</h3>
      <p className="muted small">★ – 2025 жылғы ББЖМ (4-сынып, оқу сауаттылығы) нәтижесінде әлсіз шыққан дағдылар: мәтін түрі мен құрылымы, негізгі ой, салыстыру, сөздік қор. Осы дағдыларға арналған тапсырмалар әр мәтінге қосылды.</p>
      <ol className="skills">
        {(Object.keys(SKILLS) as unknown as SkillId[]).map((k) => <li key={k}><b>{SKILLS[k].name}{WEAK_SKILLS.includes(Number(k) as SkillId) ? ' ★' : ''}</b><span>Оқушы {SKILLS[k].descriptor}.</span></li>)}
      </ol>
    </section>
  );
}

function HeroArt() {
  return (
    <div className="hero-art">
      <LogoFull />
    </div>
  );
}
