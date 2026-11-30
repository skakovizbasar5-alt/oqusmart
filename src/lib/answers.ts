import type { Task } from '../data/types';
import { permutation } from '../data/build';

export const LETTERS = ['А', 'Ә', 'Б', 'В', 'Г', 'Ғ', 'Д', 'Е'];

/** Сәйкестендіру мен ретке келтіруде оң бағанның көрсетілу реті (тұрақты) */
export function displayOrder(n: number, seed: string): number[] {
  // Дұрыс ретпен сәйкес келіп қалмауы үшін бірнеше рет тексереміз
  for (let k = 0; k < 6; k++) {
    const p = permutation(n, seed + ':' + k);
    if (p.some((v, i) => v !== i)) return p;
  }
  return Array.from({ length: n }, (_, i) => (i + 1) % n);
}

/** Мәтіндік жауап (жауап кілті мен көшіру үшін) */
export function answerText(t: Task): string {
  switch (t.type) {
    case 'mcq': return `${LETTERS[t.answer]}) ${t.options[t.answer]}`;
    case 'multi': return t.answer.map((i) => `${LETTERS[i]}) ${t.options[i]}`).join('; ');
    case 'tf': return t.statements.map((s, i) => `${i + 1} – ${s.v ? 'Дұрыс' : 'Бұрыс'}`).join('; ');
    case 'match': case 'cause': {
      const p = displayOrder(t.pairs.length, t.id);
      return t.pairs.map((_, i) => `${i + 1} – ${LETTERS[p.indexOf(i)]}`).join('; ');
    }
    case 'order': {
      const p = displayOrder(t.items.length, t.id);
      return t.items.map((_, i) => LETTERS[p.indexOf(i)]).join(' → ');
    }
    case 'fill': return t.answers.map((a, i) => `${i + 1}) ${a}`).join('; ');
    case 'evidence': return t.answer;
    case 'table': return t.rows.map((r) => r.map((c) => c.replace(/^\?/, '')).join(' | ')).join('\n');
    case 'logic': return t.options && t.correct !== undefined ? `${LETTERS[t.correct]}) ${t.answer}` : t.answer;
  }
}

/** Тапсырманы оқушы көретін күйде мәтін ретінде (көшіру үшін) */
export function taskPlainText(t: Task, n: number): string {
  const lines = [`${n}. ${t.q}`];
  switch (t.type) {
    case 'mcq': case 'multi': t.options.forEach((o, i) => lines.push(`   ${LETTERS[i]}) ${o}`)); break;
    case 'logic': t.options?.forEach((o, i) => lines.push(`   ${LETTERS[i]}) ${o}`)); break;
    case 'tf': t.statements.forEach((s, i) => lines.push(`   ${i + 1}. ${s.t}  (Д / Б)`)); break;
    case 'match': case 'cause': {
      const p = displayOrder(t.pairs.length, t.id);
      t.pairs.forEach((pr, i) => lines.push(`   ${i + 1}. ${pr[0]}`));
      p.forEach((j, i) => lines.push(`   ${LETTERS[i]}. ${t.pairs[j][1]}`));
      break;
    }
    case 'order': displayOrder(t.items.length, t.id).forEach((j, i) => lines.push(`   ${LETTERS[i]}. ${t.items[j]}`)); break;
    case 'fill': {
      let k = 0;
      lines.push('   ' + t.text.replace(/___/g, () => `(${++k}) ________`));
      lines.push('   Сөздер: ' + fillBank(t.answers, t.extra, t.id).join(', '));
      break;
    }
    case 'evidence': if (t.claim) lines.push('   ' + t.claim); lines.push('   Дәлел: ____________________'); break;
    case 'table':
      lines.push('   ' + t.cols.join(' | '));
      t.rows.forEach((r) => lines.push('   ' + r.map((c) => (c.startsWith('?') ? '______' : c)).join(' | ')));
      break;
  }
  return lines.join('\n');
}

export function fillBank(answers: string[], extra: string[] | undefined, seed: string): string[] {
  const all = [...answers, ...(extra ?? [])];
  return permutation(all.length, seed + ':bank').map((i) => all[i]);
}
