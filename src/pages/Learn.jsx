import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import learn from '../content/learn.js';
import { MODULES } from '../lib/scoring.js';

const MORE = { writing: [['templates', 'Templates'], ['samples', 'Sample answers']], speaking: [['templates', 'Templates and sample answers']] };
export default function Learn() {
  useEffect(() => { document.title = 'Learn the techniques | IELTS Prep'; }, []);
  return <main className="wrap"><h1>Learn the techniques</h1><p className="lead">Choose the question type that costs you marks. Each one has the trick to it, what to do with every single question, the words that give the answer away, and an example to try.</p>
    <div className="mods">{MODULES.map((m) => { const g = learn[m]; return <section key={m} className="mod"><h2><Link to={`/learn/${m}`}>{g.name}</Link></h2>
      <ul className="plain">{g.types.map((t) => <li key={t.id}><Link to={`/learn/${m}#${t.id}`}>{t.name}</Link></li>)}{MORE[m]?.map(([p, t]) => <li key={p}><Link to={`/learn/${m}/${p}`}><b>{t}</b></Link></li>)}</ul></section>; })}</div></main>;
}
