import { BOOKS } from '../data/books';
import type { Book, Section, Text, SkillId, Level } from '../data/types';

export interface Entry { book: Book; section: Section; text: Text; index: number; }

/** Барлық мәтіндердің жазық тізімі (оқулықтағы ретімен) */
export const ENTRIES: Entry[] = (() => {
  const out: Entry[] = [];
  for (const book of BOOKS) for (const section of book.sections) for (const text of section.texts)
    out.push({ book, section, text, index: out.length });
  return out;
})();

export const byId = (id: string) => ENTRIES.find((e) => e.text.id === id);

/** Қазақ әріптерін іздеуге ыңғайлы етіп қалыптау */
export function norm(s: string): string {
  return s.toLowerCase()
    .replace(/[«»"'.,!?;:()–—-]/g, ' ')
    .replace(/ё/g, 'е')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface Filters { grade: number; q: string; part: number; quarter: number; goal: string; section: string; genre: string; skill: SkillId | 0; level: Level | ''; }

export function search(f: Filters): Entry[] {
  const words = norm(f.q).split(' ').filter(Boolean);
  // Атауы мен авторында сәйкес келгендер – алдымен, қалғаны оқулық ретімен
  const rank = (e: Entry) => (words.length && words.every((w) => norm(`${e.text.title} ${e.text.author ?? ''}`).includes(w)) ? 0 : 1);
  return ENTRIES.filter(({ book, section, text }) => {
    if (f.grade && book.grade !== f.grade) return false;
    if (f.part && section.part !== f.part) return false;
    if (f.quarter && section.quarter !== f.quarter) return false;
    if (f.goal && !text.tasks.some((t) => t.goal === f.goal)) return false;
    if (f.section && section.id !== f.section) return false;
    if (f.genre && genreGroup(text.genre) !== f.genre) return false;
    if (f.skill && !text.tasks.some((t) => t.skill === f.skill)) return false;
    if (f.level && !text.tasks.some((t) => t.level === f.level)) return false;
    if (!words.length) return true;
    const hay = norm([text.title, text.author, text.translator, text.lessonTitle, text.genre, section.title, text.source,
      text.body, ...(text.summary ?? []), `${text.lesson}-сабақ`].filter(Boolean).join(' '));
    return words.every((w) => hay.includes(w));
  }).sort((a, b) => rank(a) - rank(b) || a.index - b.index);
}

export const GENRE_GROUPS = ['Өлең', 'Әңгіме', 'Ертегі', 'Мысал', 'Аңыз мен жыр', 'Естелік', 'Танымдық мәтін'];
export function genreGroup(g: string): string {
  if (g.startsWith('Өлең')) return 'Өлең';
  if (g.startsWith('Ертегі')) return 'Ертегі';
  if (g.startsWith('Мысал')) return 'Мысал';
  if (g.startsWith('Аңыз') || g.startsWith('Батырлар') || g.startsWith('Жыр') || g.startsWith('Толғау') || g.startsWith('Шешендік')) return 'Аңыз мен жыр';
  if (g.startsWith('Естелік')) return 'Естелік';
  if (g.startsWith('Танымдық') || g.startsWith('Публицист') || g.startsWith('Ұлттық ойын') || g.startsWith('Эссе')) return 'Танымдық мәтін';
  if (g.startsWith('Деректі')) return 'Естелік';
  if (g.startsWith('Фантаст')) return 'Әңгіме';
  return 'Әңгіме';
}

export const TOTAL_TASKS = ENTRIES.reduce((n, e) => n + e.text.tasks.length, 0);
