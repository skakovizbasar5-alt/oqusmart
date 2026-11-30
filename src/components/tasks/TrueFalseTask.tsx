import type { TfTask } from '../../data/types';
export function TrueFalseTask({ task, show }: { task: TfTask; show: boolean }) {
  return (
    <table className="grid tf">
      <thead><tr><th>№</th><th>Пікір</th><th>Дұрыс</th><th>Бұрыс</th></tr></thead>
      <tbody>
        {task.statements.map((s, i) => (
          <tr key={i}>
            <td className="num">{i + 1}</td>
            <td>{s.t}</td>
            <td className={'cell' + (show && s.v ? ' ok' : '')}>{show && s.v ? '✓' : '○'}</td>
            <td className={'cell' + (show && !s.v ? ' ok' : '')}>{show && !s.v ? '✓' : '○'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
