import type { OrderTask as T } from '../../data/types';
import { LETTERS, displayOrder } from '../../lib/answers';
export function OrderTask({ task, show }: { task: T; show: boolean }) {
  const p = displayOrder(task.items.length, task.id);
  return (
    <ol className="mlist order">
      {p.map((j, i) => (
        <li key={i}>
          <span className="mark alt">{LETTERS[i]}</span>
          <span>{task.items[j]}</span>
          <span className={'slot' + (show ? ' ok' : '')}>{show ? j + 1 : ''}</span>
        </li>
      ))}
    </ol>
  );
}
