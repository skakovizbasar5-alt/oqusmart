// Тапсырма жазуды жеңілдететін көмекші функциялар. id автоматты түрде беріледі.
import type { Level, SkillId, Task, Text } from './types';

type DistOmit<U> = U extends unknown ? Omit<U, 'id'> : never;
type T = DistOmit<Task>;
const L = (l: 'e' | 'm' | 'h'): Level => (l === 'e' ? 'easy' : l === 'm' ? 'medium' : 'hard');

export const mcq = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, options: string[], answer: number, explain: string): T =>
  ({ type: 'mcq', skill, level: L(l), q, options, answer, explain });
export const multi = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, options: string[], answer: number[], explain: string): T =>
  ({ type: 'multi', skill, level: L(l), q, options, answer, explain });
export const tf = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, st: [string, boolean][], explain: string): T =>
  ({ type: 'tf', skill, level: L(l), q, statements: st.map(([t, v]) => ({ t, v })), explain });
export const match = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, pairs: [string, string][], explain: string, leftTitle?: string, rightTitle?: string): T =>
  ({ type: 'match', skill, level: L(l), q, pairs, explain, leftTitle, rightTitle });
export const cause = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, pairs: [string, string][], explain: string): T =>
  ({ type: 'cause', skill, level: L(l), q, pairs, explain, leftTitle: 'Себеп', rightTitle: 'Салдар' });
export const order = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, items: string[], explain: string): T =>
  ({ type: 'order', skill, level: L(l), q, items, explain });
export const fill = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, text: string, answers: string[], explain: string, extra?: string[]): T =>
  ({ type: 'fill', skill, level: L(l), q, text, answers, explain, extra });
export const evidence = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, answer: string, explain: string, claim?: string): T =>
  ({ type: 'evidence', skill, level: L(l), q, answer, explain, claim });
export const table = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, cols: string[], rows: string[][], explain: string): T =>
  ({ type: 'table', skill, level: L(l), q, cols, rows, explain });
export const logic = (skill: SkillId, l: 'e' | 'm' | 'h', q: string, answer: string, explain: string, options?: string[], correct?: number): T =>
  ({ type: 'logic', skill, level: L(l), q, answer, explain, options, correct });

/** id бойынша тұрақты (детерминистік) кездейсоқ сандар — әр ашқанда реті өзгермейді */
export function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let x = h;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
export function permutation(n: number, seed: string): number[] {
  const rnd = seeded(seed);
  const p = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return p;
}

/**
 * Жауап нұсқаларын араластыру: дұрыс жауап әрдайым бір орында тұрмауы үшін.
 * Дұрыс жауаптың индексі жаңа ретке сай қайта есептеледі (жауап кездейсоқ белгіленбейді).
 */
export function shuffleOptions(task: Task): Task {
  if (task.type === 'mcq' || task.type === 'multi' || (task.type === 'logic' && task.options)) {
    const opts = task.options!;
    const p = permutation(opts.length, task.id);
    const options = p.map((i) => opts[i]);
    const newIdx = (old: number) => p.indexOf(old);
    if (task.type === 'mcq') return { ...task, options, answer: newIdx(task.answer) };
    if (task.type === 'multi') return { ...task, options, answer: task.answer.map(newIdx).sort((a, b) => a - b) };
    return { ...task, options, correct: newIdx(task.correct!) };
  }
  return task;
}

type TextIn = Omit<Text, 'tasks'> & { tasks: T[] };
export const text = (t: TextIn): Text => ({
  ...t,
  tasks: t.tasks.map((task, i) => shuffleOptions({ ...task, id: `${t.id}-${i + 1}` } as Task)),
});
