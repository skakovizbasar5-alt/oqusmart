import { LETTERS } from '../../lib/answers';

/** Жауап нұсқалары (тест, бірнеше жауап, логикалық тапсырма) */
export function Options({ options, correct, show, multi }: { options: string[]; correct: number[]; show: boolean; multi?: boolean }) {
  return (
    <ol className={'opts' + (multi ? ' multi' : '')}>
      {options.map((o, i) => {
        const ok = correct.includes(i);
        return (
          <li key={i} className={show ? (ok ? 'ok' : 'dim') : ''}>
            <span className="mark">{LETTERS[i]}</span>
            <span>{o}</span>
            {show && ok && <span className="tick" aria-label="дұрыс жауап">✓</span>}
          </li>
        );
      })}
    </ol>
  );
}
