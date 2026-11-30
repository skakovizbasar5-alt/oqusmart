import type { Book, Section, Task } from './types';
import { s1 } from './s1-jandy-tabigat';
import { s2 } from './s2-jaqsydan-uiren';
import { s3 } from './s3-uaqyt';
import { s4 } from './s4-saulet-oneri';
import { s5 } from './s5-oner';
import { s6 } from './s6-ataqty-tulgalar';
import { s7 } from './s7-su';
import { s8 } from './s8-merekeler';
import { EXTRAS } from './extras';
import { shuffleOptions } from './build';
import { goalFor, goalFor4 } from './curriculum';
import { g4s1 } from './g4-s1-otan';
import { g4s2 } from './g4-s2-qundylyqtar';
import { g4s3 } from './g4-s3-madeni-mura';

/** Тоқсандық жоспар: 1-тоқсан – 1, 2-тарау; 2-тоқсан – 3, 4; 3-тоқсан – 5, 6; 4-тоқсан – 7, 8 */
const QUARTERS: Record<string, number> = {
  [s1.id]: 1, [s2.id]: 1, [s3.id]: 2, [s4.id]: 2, [s5.id]: 3, [s6.id]: 3, [s7.id]: 4, [s8.id]: 4,
};

/**
 * Қосымша тапсырманы мәтінге кіріктіру. Мәтінде 4 тапсырма болса – қосылады.
 * 5 тапсырма болса – қайталанатын жеңіл тапсырманың біреуінің орнына қойылады
 * (алдымен «нақты ақпаратты табу» дағдысы екі рет кездессе, соның жеңілі).
 */
function addExtra(tasks: Task[], extra: Task): Task[] {
  if (tasks.length < 5) {
    const i = tasks.findIndex((t) => t.level === 'hard');
    return i < 0 ? [...tasks, extra] : [...tasks.slice(0, i), extra, ...tasks.slice(i)];
  }
  const count = (s: number) => tasks.filter((t) => t.skill === s).length;
  let drop = -1;
  const types = (without: number) => new Set(tasks.filter((_, j) => j !== without).map((t) => t.type).concat(extra.type)).size;
  // ББЖМ-да әлсіз шыққан «негізгі ой» (2) мен «салыстыру» (8) тапсырмалары сақталады
  const ok = (i: number) => types(i) >= 3 && tasks[i].skill !== 2 && tasks[i].skill !== 8;
  // Жеңіл тапсырмалар үлесін сақтау үшін алдымен қайталанатын «орташа» тапсырма ауыстырылады
  for (const lvl of ['medium', 'easy'] as const) {
    for (let i = tasks.length - 1; i >= 0 && drop < 0; i--) if (tasks[i].skill === 1 && count(1) >= 2 && tasks[i].level === lvl && ok(i)) drop = i;
    for (let i = tasks.length - 1; i >= 0 && drop < 0; i--) if (count(tasks[i].skill) >= 2 && tasks[i].level === lvl && ok(i)) drop = i;
  }
  const free = (t: Task) => t.skill !== 2 && t.skill !== 8;
  if (drop < 0) drop = tasks.findIndex((t) => t.level === 'easy' && free(t));
  if (drop < 0) drop = tasks.findIndex((t) => t.level !== 'hard' && free(t));
  if (drop < 0) drop = 0;
  return tasks.map((t, i) => (i === drop ? extra : t));
}

function prepare(s: Section): Section {
  const quarter = QUARTERS[s.id];
  return {
    ...s,
    quarter,
    texts: s.texts.map((t) => {
      const x = EXTRAS[t.id];
      let tasks = x ? addExtra(t.tasks, shuffleOptions({ ...x, id: `${t.id}-x` } as Task)) : t.tasks;
      tasks = tasks.map((k, i) => ({ ...k, id: k.id.endsWith('-x') ? `${t.id}-${i + 1}x` : k.id, goal: goalFor(k, quarter, t.genre) }));
      return { ...t, tasks };
    }),
  };
}

/** 4-сынып: 1-тоқсан – 1, 2-тарау («Менің Отаным – Қазақстан», «Құндылықтар»). 3-тараудың тоқсандық мақсаттары әлі берілмеген. */
const QUARTERS4: Record<string, number> = { [g4s1.id]: 1, [g4s2.id]: 1 };

function prepare4(s: Section): Section {
  const quarter = QUARTERS4[s.id];
  if (!quarter) return s;
  return { ...s, quarter, texts: s.texts.map((t) => ({ ...t, tasks: t.tasks.map((k) => ({ ...k, goal: goalFor4(k, t.genre) })) })) };
}

// Жаңа оқулық қосу: жаңа Book объектісін осы массивке тіркеңіз.
// Бір оқулықтың бірнеше кітап бөлімі болса, әр Section-ға part нөмірін беріңіз.
export const BOOKS: Book[] = [
  {
    id: 'adebiettik-oqu-3',
    grade: 3,
    subject: 'Әдебиеттік оқу',
    publisher: '3-сынып оқулығы (1–2-бөлім)',
    sections: [s1, s2, s3, s4, s5, s6, s7, s8].map(prepare),
  },
  {
    // 4-сынып: 1-тоқсанның оқу мақсаттары қосылды; 3-тарау әзірге кодсыз
    id: 'adebiettik-oqu-4',
    grade: 4,
    subject: 'Әдебиеттік оқу',
    publisher: '4-сынып оқулығы (1-бөлім), «Алматыкітап баспасы», 2023',
    sections: [g4s1, g4s2, g4s3].map(prepare4),
  },
];
