import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import learn from '../content/learn.js';
import { fmt, MODULES } from '../lib/scoring.js';
export default function Learn() {
  useEffect(() => { document.title = 'Learn the techniques | IELTS Prep'; }, []);
  return <main className="wrap"><h1>Learn the techniques</h1><p className="lead">Four guides, one for each skill. Each covers every question type, with steps, traps and a worked example.</p>
    <div className="mods">{MODULES.map((m) => { const g = learn[m]; return <Link key={m} to={`/learn/${m}`} className="mod"><h2>{g.name} <span>target {fmt(g.target)}</span></h2><p>{g.lead}</p><p className="fine">{g.types.map((t) => t.name.replace(/^(Task \d|Part \d): /, '')).join(' · ')}</p></Link>; })}</div></main>;
}
