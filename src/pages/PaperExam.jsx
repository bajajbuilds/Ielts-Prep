import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import ExamShell, { clock, Confirm, Highlightable, useAutosave, useTimer } from '../components/ExamShell.jsx';
import MyNotes from '../components/MyNotes.jsx';
import { Group } from '../components/Questions.jsx';
import { loadPaper } from '../lib/content.js';
import { parseId } from '../lib/mix.js';
import { targetOf } from '../lib/profile.js';
import { fmt, isCorrect, mark, NAME, rawFor, toBand } from '../lib/scoring.js';
import { tipFor } from '../lib/tips.js';
import { Unfinished } from '../components/Unfinished.jsx';
import { clearDraft, draft, markSeen, saveAttempt, saveDraft } from '../lib/store.js';
import NotFound from './NotFound.jsx';

const Passage = memo(function Passage({ p, i }) {
  return <Highlightable><article className="passage"><p className="kicker">Reading Passage {i + 1}</p><h2>{p.title}</h2>
    {p.paras.map((t, k) => <p key={k} className={p.lettered ? 'let' : ''}>{p.lettered && <b className="pl">{'ABCDEFGHIJ'[k]}</b>}<span>{t}</span></p>)}</article></Highlightable>;
});

function Transcript({ p }) {
  const who = Object.keys(p.voices).length > 1;
  return <article className="passage transcript"><p className="kicker">Transcript</p><h2>{p.title}</h2>
    {p.script.split('\n').map((l, i) => l[0] === '@' ? <hr key={i} /> : <p key={i}>{who && <b>{l[0]} </b>}{l.slice(3)}</p>)}</article>;
}

export default function PaperExam({ kind }) {
  const { id } = useParams(); const [sp] = useSearchParams();
  const [paper, setPaper] = useState(null), [bad, setBad] = useState(false), [run, setRun] = useState(0);
  useEffect(() => { let on = true; setPaper(null); setBad(false); if (!parseId(kind, id)) return setBad(true); loadPaper(kind, id).then((p) => on && setPaper(p)); return () => { on = false; }; }, [kind, id]);
  useEffect(() => { document.title = `${NAME[kind]} exam | IELTS Prep`; }, [kind, id]);
  if (bad) return <NotFound />;
  if (!paper) return <p className="loading">Loading the exam…</p>;
  return <Start key={`${kind}${id}${run}`} {...{ kind, paper }} part={+sp.get('part') || 0} go={sp.has('continue')} again={() => setRun(run + 1)} />;
}

/** A finished exam, opened again from the results page. */
export function PastPaper({ a, d, when }) {
  const [paper, setPaper] = useState(null);
  useEffect(() => { loadPaper(a.module, a.id).then(setPaper); }, [a.id]);
  return paper ? <Run {...{ kind: a.module, paper, mode: a.mode, parts: d.parts, when }} past={{ ...d, date: a.date }} /> : <p className="loading">Loading your result…</p>;
}

const draftKey = (kind, paper, parts) => `${kind}-${paper.id}${parts.length === paper.parts.length ? '' : `p${parts[0] + 1}`}`;

function Start({ kind, paper, part, go, again }) {
  const [cfg, set] = useState(() => { const d = go && draft(`${kind}-${paper.id}${part ? `p${part}` : ''}`); return d ? { mode: d.mode, parts: d.parts, resume: d } : null; }), ids = paper.id.split('-');
  const setCfg = (c) => { markSeen(kind, c.parts.map((i) => `${i}:${ids[i]}`)); set(c); };
  if (cfg) return <Run {...{ kind, paper, again }} {...cfg} />;
  const R = kind === 'reading', one = paper.parts[part - 1];
  return <main className="wrap start"><p className="crumb"><Link to={`/practice/${kind}`}>{NAME[kind]} exams</Link></p>
    <h1>{paper.title}</h1><p className="lead">{paper.topics}</p>
    {one && <div className="notice"><p>Your practice today: <b>Part {part}: {one.title}</b> ({one.groups.map((g) => g.kind.toLowerCase()).join(', ')})</p><button className="btn" onClick={() => setCfg({ mode: 'practice', parts: [part - 1] })}>Practise this part</button></div>}
    <Unfinished m={kind} exam={paper.id} open={(d) => setCfg({ mode: d.mode, parts: d.parts, resume: d })} />
    <div className="modes">
      <section><h2>Exam mode</h2><ul>{R ? <><li>60 minutes for 40 questions, with a countdown</li><li>The test ends when the time runs out</li></> : <><li>Each recording plays once</li><li>2 minutes at the end to check your answers</li></>}<li>Answers and your band appear when you finish</li><li>If something comes up, you can pause and continue later with the same time left</li></ul>
        <button className="btn" onClick={() => setCfg({ mode: 'exam', parts: paper.parts.map((_, i) => i) })}>Start the exam</button></section>
      <section><h2>Practice mode</h2><ul><li>{R ? 'No time limit. A clock shows how long you take' : 'Replay the recordings as much as you like'}</li><li>Check your answers after each part</li><li>Every answer comes with an explanation</li></ul>
        <button className="btn ghost" onClick={() => setCfg({ mode: 'practice', parts: paper.parts.map((_, i) => i) })}>Practise all {paper.parts.length} parts</button></section>
    </div>
    <h2 className="sub">Practise one part</h2>
    <ul className="partlist">{paper.parts.map((p, i) => <li key={i} className={part === i + 1 ? 'here' : ''}><button onClick={() => setCfg({ mode: 'practice', parts: [i] })}><b>Part {i + 1}: {p.title}</b><span>{p.groups.map((g) => g.kind).join(' · ')}</span></button></li>)}</ul>
    {!R && <p className="fine">Use headphones. The voices are computer-generated, with British accents. The real test also uses Australian, New Zealand and North American speakers, so listen to those as well.</p>}
  </main>;
}

function Run({ kind, paper, mode, parts, resume, past, when, again }) {
  const R = kind === 'reading', exam = mode === 'exam', draftId = draftKey(kind, paper, parts);
  const [ans, setAns] = useState((resume || past)?.ans || {}), [flags, setFlags] = useState(resume?.flags || {}), [cur, setCur] = useState(resume?.cur ?? parts[0]), [q, setQ] = useState(null);
  const [checked, setChecked] = useState(resume?.checked || {}), [done, setDone] = useState(past?.date || false), [view, setView] = useState(past ? 'result' : 'text'), [phase, setPhase] = useState(resume?.phase || (R ? 'go' : 'play'));
  const [paused, setPaused] = useState(false), scratch = useRef(resume?.note || ''), playing = useRef(false), place = useRef(R ? null : resume?.aud), heard = useRef(null);
  const [aud, setAud] = useState({ i: 0, t: 0, d: 0, err: false, ...resume?.aud }), [vol, setVol] = useState(1);
  const audio = useRef(null), qbox = useRef(null), jump = useRef(null);
  const set = useCallback((n, v) => setAns((a) => ({ ...a, [n]: v })), []);
  const timer = useTimer({ limit: exam ? (R ? 3600 : phase === 'check' ? 120 : null) : null, start: resume?.time || 0, running: !done && !paused && (R || phase === 'check' || !exam), onEnd: () => finish() });
  const spent = useTimer({ limit: null, start: resume?.spent ?? resume?.time ?? 0, running: !done && !paused }).elapsed;
  const part = paper.parts[cur], show = done || checked[cur];
  const full = parts.length === paper.parts.length;
  // the recording of an exam runs by itself; a browser that will not start sound without a click shows the pause screen instead
  useEffect(() => { const el = audio.current; if (R || done || !exam || phase !== 'play' || !el) return; if (paused) el.pause(); else el.play().catch((e) => e.name === 'NotAllowedError' && setPaused(true)); }, [aud.i, paused, phase, done]);
  const pause = (on) => { const el = audio.current; if (on) { playing.current = !!el && !el.paused; el?.pause(); save(true); } else if (!exam && playing.current) el?.play().catch(() => {}); setPaused(on); };
  // put a recording back to where it stopped, once
  const seek = (i) => (e) => { const p = place.current; if (p?.i === i && p.t) e.target.currentTime = p.t; place.current = null; };
  // go to the top only when the part changes: scrolling on focus would move the answer away from under the pointer
  useEffect(() => { if (!jump.current) qbox.current?.scrollTo(0, 0); }, [cur]);
  useEffect(() => { if (jump.current) { const el = document.getElementById(`q${jump.current}`); jump.current = null; el?.scrollIntoView({ block: 'center' }); (el?.matches('fieldset') ? el.querySelector('input') : el)?.focus({ preventScroll: true }); } }, [cur, q]);
  useEffect(() => { if (audio.current) audio.current.volume = vol; }, [vol, cur]);

  const result = mark(paper, ans, parts), band = full ? toBand(kind, result.score) : null;
  function finish() {
    if (done) return; audio.current?.pause(); setChecked({}); setView('result'); clearDraft(draftId);
    setDone(saveAttempt({ module: kind, id: paper.id, mode, part: full ? null : parts[0] + 1, score: result.score, total: result.total, band, byKind: result.byKind, minutes: Math.max(1, Math.round(spent / 60)) }, { ans, parts }));
  }
  const go = (n, i) => { jump.current = n; if (i !== cur) setCur(i); else setQ({ n }); setView('qs'); };
  const nums = (p) => p.groups.flatMap((g) => Array.from({ length: g.n[1] - g.n[0] + 1 }, (_, k) => g.n[0] + k));
  const blanks = parts.flatMap((i) => nums(paper.parts[i])).filter((n) => !ans[n]).length;
  const focus = useCallback((n) => setQ({ n, quiet: true }), []);
  const src = (i) => paper.parts[i].src;

  const time = R ? (exam ? `${clock(timer.left)} left` : clock(timer.elapsed)) : exam ? (phase === 'check' ? `${clock(timer.left)} to check` : aud.d ? `Part ${aud.i + 1}: ${clock(aud.d - aud.t)}` : 'Loading audio') : clock(timer.elapsed);
  const total = parts.reduce((s, i) => s + nums(paper.parts[i]).length, 0);
  const info = `${exam ? (R ? `You have ${clock(timer.left)} left` : phase === 'check' ? `You have ${clock(timer.left)} left to check your answers` : `The recording is in Part ${aud.i + 1} of 4`) : `You have worked for ${clock(spent)}`}. ${total - blanks} of ${total} questions answered.`;
  function save(force) {
    // while the page is being left the player is already gone, so its last known position counts
    if (!force && !Object.keys(ans).length && spent < 20) return; const el = audio.current, now = exam ? aud.i : cur;
    saveDraft(draftId, { mode, parts, ans, flags, cur, checked, time: timer.elapsed, spent, phase, info, note: scratch.current, aud: R ? undefined : place.current?.i === now ? place.current : el ? (heard.current = { i: now, t: el.currentTime }) : heard.current?.i === now ? heard.current : { i: now, t: 0 } });
  }
  useAutosave(() => save(paused || resume), !done);

  if (done && view === 'result') return <Results {...{ kind, paper, result, band, full, parts, again, ans, when }} date={done} open={() => setView('text')} />;

  const left = R ? null : show ? <Transcript p={part} /> : null;
  return <ExamShell title={`${paper.title}${exam ? '' : ' · practice'}`} {...{ paused, scratch }} pausedInfo={info} onPause={done ? null : pause} leaveTo={`/practice/${kind}`} leaveNote={R ? 'Highlights in the passage are lost if you leave.' : ''} timer={done ? null : time} low={exam && timer.left != null && timer.left < 300 && (R || phase === 'check')}
    actions={done ? <button type="button" className="btn small" onClick={() => setView('result')}>Back to results</button> : <Confirm className="btn small" yes="Finish and see score" onYes={finish} ask={blanks ? `You have ${blanks} unanswered ${blanks === 1 ? 'question' : 'questions'}. There is no penalty for guessing. Finish now?` : 'You have answered everything. Finish now?'}>Finish</Confirm>}
    footer={<nav aria-label="Questions">{parts.map((i) => <div key={i} className={`fpart ${i === cur ? 'on' : ''}`}><button type="button" className="pbtn" onClick={() => { setCur(i); setView('text'); }}>Part {i + 1}<small>{nums(paper.parts[i]).filter((n) => ans[n]).length}/{nums(paper.parts[i]).length}</small></button>
      <div className="fnums">{nums(paper.parts[i]).map((n) => <button type="button" key={n} aria-label={`Question ${n}${ans[n] ? ', answered' : ''}${flags[n] ? ', flagged' : ''}`} className={`${ans[n] ? 'a' : ''} ${flags[n] ? 'f' : ''} ${q?.n === n ? 'c' : ''} ${done || checked[i] ? (isCorrect(paper.parts[i], n, ans) ? 'ok' : 'no') : ''}`} onClick={() => go(n, i)}>{n}</button>)}</div></div>)}
      {!done && q?.n && <button type="button" className="flag" aria-pressed={!!flags[q.n]} onClick={() => setFlags({ ...flags, [q.n]: !flags[q.n] })}>⚑ {flags[q.n] ? 'Remove flag from' : 'Flag'} {q.n}</button>}</nav>}>
    {!R && <div className="abar">
      {exam && !done ? <>
        {phase === 'play' && <audio ref={audio} preload="auto" src={src(aud.i)} onLoadedMetadata={seek(aud.i)} onTimeUpdate={(e) => { heard.current = { i: aud.i, t: e.target.currentTime }; setAud((a) => ({ ...a, t: e.target.currentTime, d: e.target.duration || 0 })); }} onError={() => setAud((a) => ({ ...a, err: true }))}
          onEnded={() => { if (aud.i < 3) { setAud({ i: aud.i + 1, t: 0, d: 0 }); setCur(aud.i + 1); } else setPhase('check'); }} />}
        <span>{phase === 'check' ? 'The recording has finished. Check your answers.' : aud.err ? 'The recording could not be loaded. Check your connection and start again.' : `Playing Part ${aud.i + 1} of 4`}</span>
        <div className="aprog" aria-hidden="true"><i style={{ width: `${phase === 'check' ? 100 : aud.d ? (aud.t / aud.d) * 100 : 0}%` }} /></div>
        <label>Volume <input type="range" min="0" max="1" step="0.05" value={vol} onChange={(e) => setVol(+e.target.value)} /></label></>
        : <><span>Part {cur + 1} recording</span><audio key={cur} ref={audio} controls preload="metadata" src={src(cur)} onLoadedMetadata={seek(cur)} onTimeUpdate={(e) => { heard.current = { i: cur, t: e.target.currentTime }; }} /></>}
    </div>}
    <div className={`panes ${R || left ? 'two' : 'one'} show-${view}`}>
      {(R || left) && <div className="ptabs" role="group" aria-label="Show"><button type="button" aria-pressed={view === 'text'} onClick={() => setView('text')}>{R ? 'Passage' : 'Transcript'}</button><button type="button" aria-pressed={view === 'qs'} onClick={() => setView('qs')}>Questions</button></div>}
      {R && <div className="pane text" tabIndex="0" aria-label="Passage">{parts.map((i) => <div key={i} hidden={i !== cur}><Passage p={paper.parts[i]} i={i} /></div>)}</div>}
      {left && <div className="pane text" tabIndex="0" aria-label="Transcript">{left}</div>}
      <div className="pane qs" ref={qbox}><div className="qin"><h2 className="ptitle">Part {cur + 1}{!R && `: ${part.title}`}</h2>
        {part.groups.map((g) => <Group key={g.n[0]} {...{ g, part, answers: ans, set, show, focus }} tip={exam && !done ? null : tipFor(kind, g.kind)} />)}
        <div className="row end">{!exam && !show && <button type="button" className="btn" onClick={() => { setChecked({ ...checked, [cur]: true }); qbox.current.scrollTo(0, 0); }}>Check Part {cur + 1}</button>}
          {checked[cur] && !done && <p><b>{mark(paper, ans, [cur]).score} out of {mark(paper, ans, [cur]).total}</b> in this part.</p>}
          {parts.indexOf(cur) < parts.length - 1 && <button type="button" className="btn ghost" onClick={() => setCur(parts[parts.indexOf(cur) + 1])}>Next part</button>}</div>
      </div></div>
    </div>
  </ExamShell>;
}

function Results({ kind, paper, result, band, full, parts, open, again, date, when }) {
  const need = targetOf(kind), raw = rawFor(kind, need);
  const kinds = Object.entries(result.byKind).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total);
  return <main className="wrap results"><p className="crumb">{when ? <Link to="/progress">All results</Link> : <Link to={`/practice/${kind}`}>{NAME[kind]} exams</Link>}</p><h1>{paper.title}{full ? '' : `, Part ${parts[0] + 1}`}: your result</h1><p className="lead">{when || 'This result is saved. You can find it again under Results.'}</p>
    <div className="score"><div><b>{result.score}</b><span>out of {result.total}</span></div>{full && <div><b>{fmt(band)}</b><span>estimated band</span></div>}
      <p className={full && band >= need ? 'pen good' : 'pen'}>{!full ? `This was one part. Finish a whole exam to get a band.` : band >= need ? `That meets your target of ${fmt(need)}. Do it again on a new exam to be sure.` : `Your target is ${fmt(need)}, usually about ${raw} correct. You need ${raw - result.score} more.`}</p></div>
    <MyNotes date={date} />
    <h2>By question type</h2><p>Your weakest types are at the top.</p>
    <div className="scroll"><table className="data kinds"><thead><tr><th>Question type</th><th>Correct</th><th><span className="sr">Share</span></th><th>Improve it</th></tr></thead><tbody>{kinds.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v.right}/{v.total}</td><td><i className="meter"><i style={{ width: `${(v.right / v.total) * 100}%` }} /></i></td><td>{v.right < v.total && tipFor(kind, k) && <Link to={tipFor(kind, k).to}>How to answer these</Link>}</td></tr>)}</tbody></table></div>
    <h2>Review every answer</h2><p>Go back through the exam with the correct answers, the reasons{kind === 'listening' ? ' and the transcript' : ''}. This is where most of the improvement happens.</p>
    <div className="row"><button className="btn" onClick={open}>Review my answers</button><Link className="btn ghost" to={`/practice/${kind}/new`}>Take a new exam</Link>{again ? <button className="link" onClick={again}>Do this one again</button> : <Link to={`/practice/${kind}/${paper.id}`}>Do this one again</Link>}</div>
  </main>;
}
