// ОҚУ SMART — деректер құрылымы.
// Жаңа оқулық қосу үшін: осы типтерге сай жаңа Book объектісін жасап, books.ts ішіне тіркеңіз.

export type Level = 'easy' | 'medium' | 'hard';

/** Оқу сауаттылығы дағдылары (1–10) */
export type SkillId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

export type TaskType =
  | 'mcq'      // 4 жауап нұсқасы бар тест
  | 'multi'    // бірнеше дұрыс жауабы бар тапсырма
  | 'tf'       // дұрыс / бұрыс
  | 'match'    // сәйкестендіру
  | 'order'    // оқиғаларды ретімен орналастыру
  | 'fill'     // бос орынды толтыру
  | 'evidence' // мәтіннен дәлел табу
  | 'table'    // кестені толтыру
  | 'cause'    // себеп пен салдарды сәйкестендіру
  | 'logic';   // логикалық қорытынды жасау

interface TaskBase {
  id: string;
  type: TaskType;
  skill: SkillId;
  level: Level;
  /** Тапсырма шарты */
  q: string;
  /** Мұғалімге арналған қысқаша түсіндірме */
  explain: string;
  /** Оқу бағдарламасындағы оқу мақсатының коды (мысалы, 3.2.4.1). Берілмесе, дағды мен тоқсанға қарай анықталады */
  goal?: string;
}

export interface McqTask extends TaskBase { type: 'mcq'; options: string[]; answer: number; }
export interface MultiTask extends TaskBase { type: 'multi'; options: string[]; answer: number[]; }
export interface TfTask extends TaskBase { type: 'tf'; statements: { t: string; v: boolean }[]; }
export interface MatchTask extends TaskBase {
  type: 'match' | 'cause';
  pairs: [string, string][];
  leftTitle?: string;
  rightTitle?: string;
}
export interface OrderTask extends TaskBase { type: 'order'; items: string[]; }
export interface FillTask extends TaskBase {
  type: 'fill';
  /** Бос орын «___» белгісімен беріледі */
  text: string;
  answers: string[];
  /** Сөздер банкіне қосылатын артық (алаңдатушы) сөздер */
  extra?: string[];
}
export interface EvidenceTask extends TaskBase { type: 'evidence'; claim?: string; answer: string; }
export interface TableTask extends TaskBase {
  type: 'table';
  cols: string[];
  /** «?» белгісімен басталған ұяшық — оқушы толтыратын ұяшық (жауабы «?»-тен кейін) */
  rows: string[][];
}
export interface LogicTask extends TaskBase { type: 'logic'; options?: string[]; answer: string; correct?: number; }

export type Task = McqTask | MultiTask | TfTask | MatchTask | OrderTask | FillTask | EvidenceTask | TableTask | LogicTask;

export interface Text {
  id: string;
  lesson: number;
  lessonTitle: string;
  title: string;
  author?: string;
  translator?: string;
  source?: string;
  genre: string;
  pages: string;
  /** Өлең болса — жолдар бойынша көрсетіледі */
  poem?: boolean;
  /**
   * Толық мәтін (қоғамдық игіліктегі шығармалар: халық ауыз әдебиеті, Абай, Ы. Алтынсарин,
   * А. Байтұрсынұлы, Ж. Аймауытов, С. Сейфуллин, М. Дулатұлы, М. Жұмабаев).
   */
  body?: string;
  /** Авторлық құқықпен қорғалған мәтіндер үшін — мұғалімге арналған мазмұн желісі */
  summary?: string[];
  glossary?: [string, string][];
  /** Оқулықтағы көмескі не оқылмайтын жерлер туралы белгі */
  note?: string;
  tasks: Task[];
}

/** part – оқулықтың кітап бөлімі (1-бөлім, 2-бөлім) */
export interface Section { id: string; part: number; /** оқу жылының тоқсаны (1–4) */ quarter?: number; title: string; color: string; texts: Text[]; }
export interface Book { id: string; grade: number; subject: string; publisher: string; sections: Section[]; }

export const SKILLS: Record<SkillId, { name: string; descriptor: string }> = {
  1: { name: 'Нақты ақпаратты табу', descriptor: 'мәтіннен тікелей берілген нақты ақпаратты (кім, не, қайда, қашан) табады' },
  2: { name: 'Негізгі ойды анықтау', descriptor: 'мәтіннің тақырыбы мен негізгі ойын анықтайды' },
  3: { name: 'Кейіпкер іс-әрекетін талдау', descriptor: 'кейіпкердің іс-әрекеті мен мінезін мәтінге сүйеніп бағалайды' },
  4: { name: 'Себеп-салдар байланысы', descriptor: 'оқиғалар арасындағы себеп-салдар байланысын анықтайды' },
  5: { name: 'Қорытынды шығару', descriptor: 'мәтін мазмұны негізінде қорытынды жасайды' },
  6: { name: 'Автордың көзқарасы мен мақсаты', descriptor: 'автордың көзқарасы мен шығарманы жазу мақсатын түсіндіреді' },
  7: { name: 'Сөздің контекстегі мағынасы', descriptor: 'сөздер мен тіркестердің мәтіндегі мағынасын түсіндіреді' },
  8: { name: 'Ақпаратты салыстыру', descriptor: 'мәтіндегі ақпаратты, кейіпкерлерді немесе мәтіндерді салыстырады' },
  9: { name: 'Өмірлік жағдаятта қолдану', descriptor: 'мәтіндегі ақпаратты өмірлік жағдаятқа қолданады' },
  10: { name: 'Жасырын ақпаратты анықтау', descriptor: 'мәтінде тікелей айтылмаған ақпаратты анықтайды' },
  11: { name: 'Жанр мен мәтін түрін анықтау', descriptor: 'шығарманың жанрын, мәтін түрін (әңгімелеу, сипаттау, пайымдау) анықтап, белгілерін мәтінмен дәлелдейді' },
  12: { name: 'Құрылым мен жоспар', descriptor: 'оқиғаның басталуын, дамуын, аяқталуын анықтайды, мәтінді бөліктерге бөліп, жоспар құрады' },
  13: { name: 'Сөздік қор: синоним, антоним, тұрақты тіркес', descriptor: 'синоним, антоним, омоним, тұрақты тіркес пен көп мағыналы сөздің мәтіндегі мағынасын ажыратады' },
};

/** ББЖМ-2025 (4-сынып, оқу сауаттылығы) нәтижесінде әлсіз шыққан дағдылар */
export const WEAK_SKILLS: SkillId[] = [2, 8, 11, 12, 13];

export const LEVELS: Record<Level, string> = { easy: 'Жеңіл', medium: 'Орташа', hard: 'Күрделі' };

export const TYPE_NAMES: Record<TaskType, string> = {
  mcq: 'Тест (4 нұсқа)',
  multi: 'Бірнеше дұрыс жауап',
  tf: 'Дұрыс / бұрыс',
  match: 'Сәйкестендіру',
  order: 'Ретімен орналастыру',
  fill: 'Бос орынды толтыру',
  evidence: 'Мәтіннен дәлел табу',
  table: 'Кестені толтыру',
  cause: 'Себеп пен салдар',
  logic: 'Логикалық қорытынды',
};
