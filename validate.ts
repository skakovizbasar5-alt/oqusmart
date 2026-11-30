import { BOOKS } from './src/data/books';
let n=0, lv:any={easy:0,medium:0,hard:0}, err:string[]=[]; const ids=new Set<string>();
for (const b of BOOKS) for (const s of b.sections) for (const t of s.texts) {
  if (ids.has(t.id)) err.push('dup '+t.id); ids.add(t.id);
  if (!t.body && !t.summary) err.push('no content '+t.id);
  if (t.tasks.length<4||t.tasks.length>5) err.push('count '+t.id);
  const types=new Set(t.tasks.map(x=>x.type)); if (types.size<3) err.push('types '+t.id);
  const skills=t.tasks.map(x=>x.skill+':'+x.q); 
  for (const k of t.tasks) { n++; lv[k.level]++;
    if (k.type==='mcq' && (k.options.length!==4 || k.answer>=4)) err.push('mcq '+k.id);
    if (k.type==='multi' && k.answer.some(i=>i>=k.options.length)) err.push('multi '+k.id);
    if (k.type==='logic' && k.options && (k.correct===undefined || k.correct>=k.options.length)) err.push('logic '+k.id);
    if (k.type==='fill' && (k.text.match(/___/g)||[]).length!==k.answers.length) err.push('fill '+k.id);
    if (k.type==='table' && !k.rows.some(r=>r.some(c=>c.startsWith('?')))) err.push('table '+k.id);
  }
}
console.log('texts',ids.size,'tasks',n, Object.fromEntries(Object.entries(lv).map(([k,v]:any)=>[k,v+' ('+Math.round(100*v/n)+'%)'])));
console.log(err.length?err:'OK');
const pos=[0,0,0,0]; for (const b of BOOKS) for (const s of b.sections) for (const t of s.texts) for (const k of t.tasks) if (k.type==='mcq') pos[k.answer]++;
console.log('mcq answer positions', pos);
import { EXTRAS } from './src/data/extras';
import { GOALS, QUARTER_GOALS_BY_GRADE } from './src/data/curriculum';
{
  const all = BOOKS.flatMap((b) => b.sections.flatMap((s) => s.texts.map((t) => ({ b, s, t }))));
  const missing = all.filter(({ b, s, t }) => b.grade === 3 && s.quarter && !EXTRAS[t.id]).map(({ t }) => t.id);
  const orphan = Object.keys(EXTRAS).filter((k) => !all.some(({ t }) => t.id === k));
  console.log('extras missing', missing, 'orphan', orphan);
  const sk: Record<number, number> = {}; const gc: Record<string, number> = {}; const badGoal: string[] = [];
  for (const { b, s, t } of all) for (const k of t.tasks) { sk[k.skill] = (sk[k.skill] || 0) + 1; gc[k.goal!] = (gc[k.goal!] || 0) + 1;
    if (s.quarter && (!GOALS[k.goal!] || !QUARTER_GOALS_BY_GRADE[b.grade][s.quarter!].includes(k.goal!) || !k.goal!.startsWith(b.grade + '.'))) badGoal.push(k.id + ':' + k.goal + ':q' + s.quarter); }
  console.log('skills', sk); console.log('goals', gc); console.log('goal not in quarter', badGoal.slice(0, 20), badGoal.length);
}
