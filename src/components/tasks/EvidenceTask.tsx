import type { EvidenceTask as T } from '../../data/types';
export function EvidenceTask({ task, show }: { task: T; show: boolean }) {
  return (
    <>
      {task.claim && <p className="claim">{task.claim}</p>}
      <div className={'lines' + (show ? ' ok' : '')}>{show ? <q>{task.answer.replace(/^«|»$/g, '')}</q> : <span>Мәтіннен дәлел: ____________________________</span>}</div>
    </>
  );
}
