import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import ExamPick from '../components/ExamPick.jsx';
import { randomExam } from '../lib/content.js';
import { COUNT, partsOf, WHERE } from '../lib/mix.js';
import { targetOf, useProfile } from '../lib/profile.js';
import { fmt, MODULES, NAME, rawFor } from '../lib/scoring.js';
import { attempts, draftIds } from '../lib/store.js';
import NotFound from './NotFound.jsx';

const INFO = {
  listening: { len: '4 parts, 40 questions, about 30 minutes', what: 'Conversations and talks. Each recording is played once.' },
  reading: { len: '3 passages, 40 questions, 60 minutes', what: 'Three long passages, from factual to argumentative.' },
  writing: { len: '2 tasks, 60 minutes', what: 'Describe a chart, map or process, then write an essay.' },
  speaking: { len: '3 parts, 11 to 14 minutes', what: 'An interview with a spoken examiner. Your answers are recorded so you can listen back.' }
};
const takes = (m) => WHERE[m] ? `About ${rawFor(m, targetOf(m))} of 40 correct` : `An average of ${fmt(targetOf(m))} across four criteria`;
const STOCK = { listening: '24 recordings', reading: '18 passages', writing: '28 tasks', speaking: '10 interviews' };

export function Practice() {
  const p = useProfile(); useEffect(() => { document.title = 'Practice exams | IELTS Prep'; }, []);
  return <main className="wrap"><h1>Practice exams</h1><p className="lead">You get a different exam in each skill every time you open this page. Parts you have not seen come first, and the hardest ones are preferred.</p>
    {!p && <p><Link to="/start">Set your target and exam date</Link> to have the exams chosen for you.</p>}
    <div className="mods">{MODULES.map((m) => <div key={m} className="mod"><ExamPick m={m}><p className="fine">{INFO[m].len}. Your target: {fmt(targetOf(m))}</p></ExamPick><p className="more"><Link to={`/practice/${m}`}>More {NAME[m]} practice</Link></p></div>)}</div></main>;
}

/** /practice/reading/new goes to a new random exam. */
export function NewExam({ m }) { return <Navigate replace to={`/practice/${m}/${randomExam(m)}`} />; }

export function ModulePage() {
  const { module: m } = useParams(), ok = MODULES.includes(m); useProfile();
  useEffect(() => { if (ok) document.title = `${NAME[m]} practice | IELTS Prep`; }, [m]);
  if (!ok) return <NotFound />;
  const drafts = draftIds(m).filter((id) => partsOf(m, id).length && id.includes('-'));
  return <main className="wrap"><p className="crumb"><Link to="/practice">All practice exams</Link></p><h1>{NAME[m]}</h1><p className="lead">{INFO[m].what}</p>
    {drafts.map((id) => <div className="notice" key={id}><p>You have an unfinished exam: {partsOf(m, id).map((x) => x.type || x.title).join(', ')}.</p><Link className="btn small" to={`/practice/${m}/${id}`}>Continue it</Link></div>)}
    <div className="mod solo"><ExamPick key={m} m={m} /></div>
    <p className="fine">Exams are mixed from {STOCK[m]}. A part comes back only after you have seen all the others.</p>
    <dl className="facts"><div><dt>Format</dt><dd>{INFO[m].len}</dd></div><div><dt>Your target</dt><dd>{fmt(targetOf(m))}</dd></div><div><dt>What that takes</dt><dd>{takes(m)}</dd></div></dl>
    {WHERE[m] && <><h2>Practise one question type</h2><p>Each link opens one part of an exam where that type appears.</p>
      <div className="scroll"><table className="data types"><tbody>{Object.entries(WHERE[m]).map(([k, w]) => <tr key={k}><th scope="row">{k}</th><td>{w.map(([p, q, t]) => <Link key={`${p}${q}`} to={`/practice/${m}/${p}?part=${q}`}>{t}</Link>)}</td></tr>)}</tbody></table></div></>}
    {m === 'writing' && <><h2>Practise one task</h2><p>Choose a question from the <Link to="/learn/writing/templates">templates</Link> page and write it with the template beside you, or read the <Link to="/learn/writing/samples">sample answers</Link> first.</p></>}
    {m === 'speaking' && <><h2>Prepare your answers</h2><p>The <Link to="/learn/speaking/templates">Speaking templates</Link> give you a shape for every part, with sample answers and recorded talks.</p></>}
    <details><summary>Choose an exam yourself</summary><ul className="papers">{Array.from({ length: COUNT[m] }, (_, i) => COUNT[m] - i).filter((i) => partsOf(m, String(i)).length).map((i) => <li key={i}><Link to={`/practice/${m}/${i}`}><b>Exam {i}</b><span>{partsOf(m, String(i)).map((x) => x.type || x.title).join('. ')}</span></Link></li>)}</ul></details>
    <h2>Before the real test</h2><p>Also do the free <a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test">official IELTS Academic sample tests</a>. They use the real test software{m === 'listening' ? ' and human speakers with a wider range of accents' : ''}.</p>
    <p><Link to={`/learn/${m}`}>Read the {NAME[m]} tips</Link></p></main>;
}
