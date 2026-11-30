import type { MultiTask as T } from '../../data/types';
import { Options } from './Options';
export function MultiTask({ task, show }: { task: T; show: boolean }) {
  return (
    <>
      <p className="hint">Бірнеше дұрыс жауап бар.{show && ` Дұрыс жауап саны: ${task.answer.length}.`}</p>
      <Options options={task.options} correct={task.answer} show={show} multi />
    </>
  );
}
