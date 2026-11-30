import type { McqTask as T } from '../../data/types';
import { Options } from './Options';
export function McqTask({ task, show }: { task: T; show: boolean }) {
  return <Options options={task.options} correct={[task.answer]} show={show} />;
}
