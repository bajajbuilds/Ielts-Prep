import { lazy, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import MyNotes from '../components/MyNotes.jsx';
import { person, useProfile } from '../lib/profile.js';
import { fmt } from '../lib/scoring.js';
import { detailOf, keyOf } from '../lib/store.js';
import { title } from '../lib/summary.js';
import { useAttempts } from '../lib/useAttempts.js';

const past = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const Paper = past(() => import('./PaperExam.jsx'), 'PastPaper');
const PAGE = { listening: Paper, reading: Paper, writing: past(() => import('./WritingExam.jsx'), 'PastWriting'), speaking: past(() => import('./SpeakingExam.jsx'), 'PastSpeaking') };

/** One finished test: score, answers and notes. */
export default function Result() {
  const { key } = useParams(); useProfile(); const a = useAttempts().find((x) => keyOf(x) === key);
  useEffect(() => { document.title = 'Your result | IELTS Prep'; }, []);
  if (!a) return <main className="wrap"><p className="crumb"><Link to="/progress">All results</Link></p><h1>Result not found</h1><p>It may belong to another person on this device, or it was deleted.</p></main>;
  const d = detailOf(a.date), when = `${new Date(a.date).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}${a.minutes ? `. ${a.minutes} ${a.minutes === 1 ? 'minute' : 'minutes'}` : ''}`, Page = PAGE[a.module];
  if (d) return <Page key={person() + key} {...{ a, d, when }} />;
  return <main className="wrap results"><p className="crumb"><Link to="/progress">All results</Link></p><h1>{title(a)}: your result</h1><p className="lead">{when}</p>
    <div className="score">{a.total > 0 && <div><b>{a.score}</b><span>out of {a.total}</span></div>}{!a.part && <div><b>{fmt(a.band)}</b><span>{a.self ? 'your estimate' : 'estimated band'}</span></div>}<p>Your answers are not on this device. They stay on the one where you took the test, and tests from before answers were saved have only a score.</p></div>
    <MyNotes key={a.date} date={a.date} /><div className="row"><Link className="btn" to={`/practice/${a.module}/new`}>Take a new exam</Link><Link to={`/practice/${a.module}/${a.id}`}>Do this one again</Link></div></main>;
}
