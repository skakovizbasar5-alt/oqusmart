import { SKILLS, LEVELS, type Level, type SkillId, type Text } from '../data/types';
import { GOALS } from '../data/curriculum';

/** Мұғалімге: осы мәтіннің тапсырмалары тексеретін дағдылар мен бағалау дескрипторлары */
export function TeacherPanel({ t }: { t: Text }) {
  const skills = [...new Set(t.tasks.map((k) => k.skill))].sort((a, b) => a - b) as SkillId[];
  const goals = [...new Set(t.tasks.map((k) => k.goal).filter(Boolean))].sort() as string[];
  const levels = (['easy', 'medium', 'hard'] as Level[]).map((l) => ({ l, n: t.tasks.filter((k) => k.level === l).length }));
  return (
    <section className="band teacher">
      <details open>
        <summary><h2>Мұғалімге: дағдылар мен дескрипторлар</h2></summary>
        <div className="tp-grid">
          <div>
            <h3>Оқу мақсаты</h3>
            <p>Оқушы «{t.title}» {t.genre.toLowerCase()} мәтінін түсініп оқиды, мәтіндегі ақпаратты табады, талдайды және қолданады.</p>
            {goals.length > 0 && <h3>Оқу мақсаттары (бағдарлама)</h3>}
            {goals.length > 0 && <ul className="goals">
              {goals.map((g) => <li key={g}><b>{g}</b> {GOALS[g]} <span className="muted">(тапсырма {t.tasks.map((k, i) => (k.goal === g ? i + 1 : null)).filter(Boolean).join(', ')})</span></li>)}
            </ul>}
            <h3>Деңгейлер</h3>
            <div className="lvlbar" role="img" aria-label={levels.map((x) => `${LEVELS[x.l]}: ${x.n}`).join(', ')}>
              {levels.filter((x) => x.n).map((x) => <span key={x.l} className={'lvl ' + x.l}>{LEVELS[x.l]} · {x.n}</span>)}
            </div>
          </div>
          <div>
            <h3>Дескрипторлар</h3>
            <table className="grid desc">
              <thead><tr><th>Дағды</th><th>Дескриптор: оқушы...</th><th>Тапсырма</th></tr></thead>
              <tbody>
                {skills.map((s) => (
                  <tr key={s}>
                    <td><b>{SKILLS[s].name}</b></td>
                    <td>{SKILLS[s].descriptor}</td>
                    <td className="num">{t.tasks.map((k, i) => (k.skill === s ? i + 1 : null)).filter(Boolean).join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </section>
  );
}
