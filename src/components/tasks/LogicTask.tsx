import type { LogicTask as T } from '../../data/types';
import { Options } from './Options';
export function LogicTask({ task, show }: { task: T; show: boolean }) {
  if (task.options && task.correct !== undefined) return <Options options={task.options} correct={[task.correct]} show={show} />;
  return <div className={'lines' + (show ? ' ok' : '')}>{show ? <span><b>Үлгі жауап:</b> {task.answer}</span> : <span>Жауабың: ____________________________<br />__________________________________</span>}</div>;
}
