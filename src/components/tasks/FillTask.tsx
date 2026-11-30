import type { FillTask as T } from '../../data/types';
import { fillBank } from '../../lib/answers';
export function FillTask({ task, show }: { task: T; show: boolean }) {
  const parts = task.text.split('___');
  return (
    <>
      <div className="bank"><span>Сөздер:</span>{fillBank(task.answers, task.extra, task.id).map((w) => <b key={w}>{w}</b>)}</div>
      <p className="fill">
        {parts.map((p, i) => (
          <span key={i}>{p}{i < parts.length - 1 && <span className={'blank' + (show ? ' ok' : '')}>{show ? task.answers[i] : `(${i + 1})`}</span>}</span>
        ))}
      </p>
    </>
  );
}
