import type { TableTask as T } from '../../data/types';
export function TableTask({ task, show }: { task: T; show: boolean }) {
  return (
    <div className="scroll">
      <table className="grid fillable">
        <thead><tr>{task.cols.map((c, i) => <th key={i}>{c}</th>)}</tr></thead>
        <tbody>
          {task.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => {
                const blank = c.startsWith('?');
                return <td key={j} className={blank ? 'blankcell' + (show ? ' ok' : '') : j === 0 ? 'rowhead' : ''}>{blank ? (show ? c.slice(1) : '') : c}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
