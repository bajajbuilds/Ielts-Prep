import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PAPERS, WHERE } from '../lib/content.js';
import { fmt, MODULES, NAME, TARGET } from '../lib/scoring.js';
import { attempts } from '../lib/store.js';
import NotFound from './NotFound.jsx';

const INFO = {
  listening: { len: '4 parts, 40 questions, about 30 minutes', need: 'About 35 correct for band 8', what: 'Conversations and talks. Each recording is played once.' },
  reading: { len: '3 passages, 40 questions, 60 minutes', need: 'About 30 correct for band 7', what: 'Three long passages, from factual to argumentative.' },
  writing: { len: '2 tasks, 60 minutes', need: 'Band 7 on average across four criteria', what: 'Describe a chart, map or process, then write an essay.' },
  speaking: { len: '3 parts, 11 to 14 minutes', need: 'Band 8 on average across four criteria', what: 'An interview with a spoken examiner. Your answers are recorded so you can listen back.' }
};
const word = (m) => m === 'speaking' ? 'Test' : 'Paper';

export function Practice() {
  useEffect(() => { document.title = 'Practice papers | IELTS Prep'; }, []);
  return <main className="wrap"><h1>Practice papers</h1><p className="lead">Choose a skill. Every paper can be done in exam conditions, or slowly with help.</p>
    <div className="mods">{MODULES.map((m) => <Link key={m} to={`/practice/${m}`} className="mod"><h2>{NAME[m]} <span>target {fmt(TARGET[m])}</span></h2><p>{INFO[m].what}</p><p className="fine">{INFO[m].len}</p><b>{PAPERS[m].length} {word(m).toLowerCase()}s</b></Link>)}</div></main>;
}

export function ModulePage() {
  const { module: m } = useParams(); const ok = MODULES.includes(m);
  useEffect(() => { if (ok) document.title = `${NAME[m]} practice | IELTS Prep`; }, [m]);
  if (!ok) return <NotFound />;
  const at = attempts().filter((a) => a.module === m);
  return <main className="wrap"><p className="crumb"><Link to="/practice">All practice papers</Link></p><h1>{NAME[m]}</h1><p className="lead">{INFO[m].what}</p>
    <dl className="facts"><div><dt>Format</dt><dd>{INFO[m].len}</dd></div><div><dt>VIT target</dt><dd>{fmt(TARGET[m])}</dd></div><div><dt>What that takes</dt><dd>{INFO[m].need}</dd></div></dl>
    <ul className="papers">{PAPERS[m].map((p) => { const a = at.find((x) => x.id === p.id && x.band != null); return <li key={p.id}><Link to={`/practice/${m}/${p.id}`}><b>{NAME[m]} {word(m)} {p.id}</b><span>{p.topics}</span>{a && <em>Last band {fmt(a.band)}</em>}</Link></li>; })}</ul>
    {WHERE[m] && <><h2>Practise one question type</h2><p>Each link opens the part of a paper where that type appears.</p>
      <div className="scroll"><table className="data types"><tbody>{Object.entries(WHERE[m]).map(([k, w]) => <tr key={k}><th scope="row">{k}</th><td>{w.map(([p, q]) => <Link key={`${p}${q}`} to={`/practice/${m}/${p}?part=${q}`}>Paper {p}, Part {q}</Link>)}</td></tr>)}</tbody></table></div></>}
    <h2>Before the real test</h2><p>When you have finished these, do the free <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test">official IELTS Academic sample tests</a>. They use the real test software{m === 'listening' ? ' and human speakers with a wider range of accents' : ''}.</p>
    <p><Link to={`/learn/${m}`}>Read the {NAME[m]} tips</Link></p></main>;
}
