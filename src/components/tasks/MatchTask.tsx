import type { MatchTask as T } from '../../data/types';
import { LETTERS, displayOrder } from '../../lib/answers';

/** Сәйкестендіру және себеп-салдар тапсырмасы */
export function MatchTask({ task, show }: { task: T; show: boolean }) {
  const p = displayOrder(task.pairs.length, task.id);
  return (
    <div className="match">
      <div>
        <div className="colhead">{task.leftTitle ?? 'Бірінші баған'}</div>
        <ol className="mlist">
          {task.pairs.map((pr, i) => (
            <li key={i}>
              <span className="mark">{i + 1}</span><span>{pr[0]}</span>
              {show && <span className="pairans">→ {LETTERS[p.indexOf(i)]}</span>}
            </li>
          ))}
        </ol>
      </div>
      <div>
        <div className="colhead">{task.rightTitle ?? 'Екінші баған'}</div>
        <ol className="mlist">
          {p.map((j, i) => (
            <li key={i}><span className="mark alt">{LETTERS[i]}</span><span>{task.pairs[j][1]}</span></li>
          ))}
        </ol>
      </div>
    </div>
  );
}
