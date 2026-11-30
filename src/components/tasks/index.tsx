import type { Task } from '../../data/types';
import { McqTask } from './McqTask';
import { MultiTask } from './MultiTask';
import { TrueFalseTask } from './TrueFalseTask';
import { MatchTask } from './MatchTask';
import { OrderTask } from './OrderTask';
import { FillTask } from './FillTask';
import { EvidenceTask } from './EvidenceTask';
import { TableTask } from './TableTask';
import { LogicTask } from './LogicTask';

/** Тапсырма түріне сай компонентті таңдайды */
export function TaskBody({ task, show }: { task: Task; show: boolean }) {
  switch (task.type) {
    case 'mcq': return <McqTask task={task} show={show} />;
    case 'multi': return <MultiTask task={task} show={show} />;
    case 'tf': return <TrueFalseTask task={task} show={show} />;
    case 'match': case 'cause': return <MatchTask task={task} show={show} />;
    case 'order': return <OrderTask task={task} show={show} />;
    case 'fill': return <FillTask task={task} show={show} />;
    case 'evidence': return <EvidenceTask task={task} show={show} />;
    case 'table': return <TableTask task={task} show={show} />;
    case 'logic': return <LogicTask task={task} show={show} />;
  }
}
