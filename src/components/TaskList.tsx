import { useEffect, useState } from 'react';
import { SKILLS, LEVELS, TYPE_NAMES, WEAK_SKILLS, type Text } from '../data/types';
import { GOALS } from '../data/curriculum';
import { answerText, taskPlainText } from '../lib/answers';
import { TaskBody } from './tasks';

export function TaskList({ t }: { t: Text }) {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState('');
  useEffect(() => { setShow(false); setCopied(''); }, [t.id]);

  const copy = async () => {
    const txt = `${t.title}${t.author ? ' (' + t.author + ')' : ''}\nОқу сауаттылығын дамытуға арналған ББЖМ форматындағы жаттығулар\n\n` +
      t.tasks.map((k, i) => taskPlainText(k, i + 1)).join('\n\n');
    try { await navigator.clipboard.writeText(txt); setCopied('Көшірілді'); } catch { setCopied('Көшіру мүмкін болмады'); }
    setTimeout(() => setCopied(''), 2500);
  };

  return (
    <section className="band tasks" aria-labelledby="tasks-h">
      <div className="tasks-head">
        <div>
          <h2 id="tasks-h">Тапсырмалар</h2>
          <p className="muted">Оқу сауаттылығын дамытуға арналған ББЖМ форматындағы жаттығулар · {t.tasks.length} тапсырма</p>
        </div>
        <div className="row">
          <button className="btn ghost" onClick={copy}>{copied || 'Тапсырмаларды көшіру'}</button>
          <button className={'btn ' + (show ? 'soft' : 'primary')} aria-pressed={show} onClick={() => setShow(!show)}>
            {show ? 'Жауаптарды жасыру' : 'Жауаптарды көрсету'}
          </button>
        </div>
      </div>

      <ol className="tlist">
        {t.tasks.map((k, i) => (
          <li key={k.id} className={'task' + (show ? ' open' : '')}>
            <div className="task-top">
              <span className="tnum">{i + 1}</span>
              <span className="ttype">{TYPE_NAMES[k.type]}</span>
              {show && <span className={'lvl ' + k.level}>{LEVELS[k.level]}</span>}
              {show && k.goal && <span className="goal" title={GOALS[k.goal]}>{k.goal}</span>}
              {show && WEAK_SKILLS.includes(k.skill) && <span className="weak" title="ББЖМ-2025 нәтижесінде әлсіз шыққан дағды">★ ББЖМ</span>}
            </div>
            <p className="q">{k.q}</p>
            <TaskBody task={k} show={show} />
          </li>
        ))}
      </ol>

      {show && (
        <div className="key" aria-live="polite">
          <h3>Жауап кілті <small>мұғалімге</small></h3>
          <div className="scroll">
            <table className="grid keytable">
              <thead><tr><th>№</th><th>Дұрыс жауап</th><th>Қысқаша түсіндірме</th><th>Деңгейі</th><th>Тексерілетін дағды</th><th>Оқу мақсаты</th></tr></thead>
              <tbody>
                {t.tasks.map((k, i) => (
                  <tr key={k.id}>
                    <td className="num">{i + 1}</td>
                    <td className="ans">{answerText(k).split('\n').map((l, j) => <div key={j}>{l}</div>)}</td>
                    <td>{k.explain}</td>
                    <td><span className={'lvl ' + k.level}>{LEVELS[k.level]}</span></td>
                    <td>{k.skill}. {SKILLS[k.skill].name}</td>
                    <td className="goalcell">{k.goal ? <><b>{k.goal}</b><span>{GOALS[k.goal]}</span></> : <span>—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
