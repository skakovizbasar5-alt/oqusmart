import { MONITORING as M } from '../data/monitoring';
import { SKILLS, type SkillId } from '../data/types';

const pct = (v: number) => v.toFixed(1).replace('.', ',') + '%';

/** Мұғалімге: ББЖМ-2025 нәтижелерінің талдауы және 4-кесте. Дағды белгісін басқанда каталог сол дағды бойынша сүзіледі */
export function Monitoring({ pickSkill }: { pickSkill: (s: SkillId) => void }) {
  const Chips = ({ skills }: { skills: SkillId[] }) => (
    <span className="skchips">
      {skills.map((s) => (
        <button key={s} className="skchip" onClick={() => pickSkill(s)} title="Каталогта осы дағдыға арналған тапсырмаларды көрсету">
          {s}. {SKILLS[s].name}
        </button>
      ))}
    </span>
  );

  return (
    <div className="mon" id="bbzhm">
      <div className="mon-head">
        <div>
          <h3>{M.title}</h3>
          <p className="muted">{M.scope}. Тапсырмаларды орындаудың жалпы табыстылық көрсеткіші.</p>
        </div>
        <div className="mon-bars" role="img" aria-label={`Облыс ${pct(M.region)}, Қазақстан ${pct(M.country)}`}>
          {[['Қызылорда облысы', M.region, 'reg'], ['Қазақстан бойынша', M.country, 'kz']].map(([n, v, c]) => (
            <div key={c as string} className="mbar">
              <span className="mbar-l">{n}</span>
              <span className="mbar-t"><span className={'mbar-f ' + c} style={{ width: `${v}%` }} /></span>
              <b>{pct(v as number)}</b>
            </div>
          ))}
          <p className="small muted">Облыс көрсеткіші республикалық орташадан {pct(M.country - M.region)} төмен.</p>
        </div>
      </div>

      <div className="mon-levels">
        {M.levels.map((l) => (
          <div key={l.name} className="mlevel">
            <div className="mlevel-top"><b>{l.name}</b><span className="mval">{pct(l.value)}</span></div>
            <span className="mbar-t"><span className="mbar-f reg" style={{ width: `${l.value}%` }} /></span>
            <p className="small"><b>Нені тексереді:</b> {l.checks}</p>
            <p className="small"><b>Қиындықтар:</b></p>
            <ul className="small">{l.problems.map((p) => <li key={p}>{p}</li>)}</ul>
            <p className="small"><b>Платформада:</b></p>
            <Chips skills={l.skills} />
          </div>
        ))}
      </div>

      <h4>4-кесте. Төмен және тұрақсыз нәтиже көрсеткен сұрақтар (4-сынып, қазақ тілінде оқыту)</h4>
      <div className="scroll">
        <table className="grid mon-table stack">
          <thead>
            <tr><th>№</th><th>Тақырыбы</th><th>Оқу мақсаты (коды және тұжырымдамасы)</th><th>Білім алушылар қиналған тұстар</th><th>Негізгі мәселе</th><th>Платформадағы дағды</th></tr>
          </thead>
          <tbody>
            {M.table.map((r) => (
              <tr key={r.q}>
                <td className="num">{r.q}</td>
                <td>{r.topic}</td>
                <td><b>{r.goal}</b> – {r.goalText}</td>
                <td>{r.difficulty}</td>
                <td>{r.issue}</td>
                <td><Chips skills={r.skills} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="small muted">Дереккөз: {M.source}. Кестедегі оқу мақсаттары – «Қазақ тілі» пәнінің (2–4-сынып) кодтары. «Платформадағы дағды» бағаны – ОҚУ SMART-тағы сәйкес дағды: оны басқанда каталог сол дағды бойынша сүзіледі.</p>
    </div>
  );
}
