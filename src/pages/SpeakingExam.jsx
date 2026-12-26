import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ExamShell, { clock, Confirm } from '../components/ExamShell.jsx';
import { Criteria, CopyPrompt } from '../components/SelfMark.jsx';
import { SPEAKING } from '../lib/bands.js';
import { downHalf, fmt } from '../lib/scoring.js';
import { targetOf } from '../lib/profile.js';
import { speakingSet } from '../lib/sets.js';
import { markSeen, saveAttempt } from '../lib/store.js';
import NotFound from './NotFound.jsx';

export default function SpeakingExam() {
  const { id } = useParams(), set = useMemo(() => speakingSet(id), [id]), [run, setRun] = useState(0);
  useEffect(() => { document.title = 'Speaking exam | IELTS Prep'; }, [id]);
  return set ? <Speaking key={id + run} set={set} again={() => setRun(run + 1)} /> : <NotFound />;
}

const Card = ({ c }) => <div className="cue"><p><b>{c.task}</b></p><p>You should say:</p><ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul><p>{c.final}</p></div>;

function steps(set, parts) {
  const f = set.audio, out = [];
  set.part1.forEach((t) => t.qs.forEach((q, i) => { if (parts.includes(1)) out.push({ kind: 'q', part: 1, topic: t.topic, text: q, audio: t.audio[i], max: 45 }); }));
  if (parts.includes(2)) out.push({ kind: 'prep', part: 2, audio: f('card'), max: 60 }, { kind: 'talk', part: 2, text: set.card.task, audio: f('go'), max: 120 });
  if (parts.includes(3)) set.part3.forEach((q, n) => out.push({ kind: 'q', part: 3, text: q, audio: f(`d${n + 1}`), max: 90 }));
  return out;
}

const Rec = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);

function Speaking({ set, again }) {
  const [cfg, setCfg] = useState(null), [showQ, setShowQ] = useState(false), [wantText, setWantText] = useState(false), [mic, setMic] = useState('ask');
  const stream = useRef(null);
  const [done, setDone] = useState(null);
  useEffect(() => () => stream.current?.getTracks().forEach((t) => t.stop()), []);
  const begin = async (parts) => {
    const ids = set.id.split('-'); markSeen('speaking', [...(parts.includes(1) ? [`0:${ids[0]}`, `1:${ids[1]}`] : []), ...(parts.some((p) => p > 1) ? [`2:${ids[2]}`] : [])]);
    try { stream.current = await navigator.mediaDevices.getUserMedia({ audio: true }); setMic('on'); } catch { stream.current = null; setMic('off'); }
    setCfg(parts);
  };
  if (done) return <Review {...{ set, answers: done, again, parts: cfg }} />;
  if (cfg) return <Interview {...{ set, showQ, wantText, mic }} list={steps(set, cfg)} stream={stream.current} finish={(a) => { stream.current?.getTracks().forEach((t) => t.stop()); setDone(a); }} />;
  return <main className="wrap start"><p className="crumb"><Link to="/practice/speaking">Speaking exams</Link></p><h1>{set.title}</h1><p className="lead">{set.topics}</p>
    <div className="modes"><section><h2>Full interview</h2><ul><li>All three parts, about 12 minutes</li><li>The examiner asks each question aloud</li><li>Your answers are recorded so you can listen back</li></ul><button className="btn" onClick={() => begin([1, 2, 3])}>Start the interview</button></section>
      <section><h2>One part at a time</h2><ul><li>Part 1: short questions about you</li><li>Part 2: one minute to prepare, two to speak</li><li>Part 3: discussion</li></ul><div className="row">{[1, 2, 3].map((p) => <button key={p} className="btn ghost" onClick={() => begin([p])}>Part {p}</button>)}</div></section></div>
    <h2 className="sub">Options</h2>
    <label className="opt"><input type="checkbox" checked={showQ} onChange={(e) => setShowQ(e.target.checked)} /> Show the questions on screen. In the real test you only hear them.</label>
    {Rec && <label className="opt"><input type="checkbox" checked={wantText} onChange={(e) => setWantText(e.target.checked)} /> Write down what I say, for detailed marking later. Your browser may send the sound to its own speech service to do this.</label>}
    <p className="fine">Your browser will ask to use the microphone. Recordings stay in this tab and disappear when you close it.</p></main>;
}

function Interview({ set, list, stream, showQ, wantText, mic, finish }) {
  const [i, setI] = useState(0), [state, setState] = useState('ask'), [t, setT] = useState(0), [note, setNote] = useState(''), [reveal, setReveal] = useState(false);
  const s = list[i], out = useRef([]), rec = useRef(null), sr = useRef(null), ended = useRef(false), au = useRef(null);
  useEffect(() => { setState('ask'); setT(0); setReveal(false); }, [i]);
  useEffect(() => {
    if (state !== 'answer') return; const t0 = Date.now(); let stopped = false;
    const item = s.kind === 'prep' ? null : { ...s, url: null, said: '', secs: 0 };
    if (item && stream) {
      try { const chunks = [], r = new MediaRecorder(stream); r.ondataavailable = (e) => chunks.push(e.data); r.onstop = () => { item.url = URL.createObjectURL(new Blob(chunks, { type: r.mimeType })); item.ready?.(); }; r.start(); rec.current = r; } catch { rec.current = null; }
    }
    if (item && wantText && Rec) { try { const r = new Rec(); r.lang = /^en/.test(navigator.language) ? navigator.language : 'en-GB'; r.continuous = true; r.onresult = (e) => { item.said = [...e.results].map((x) => x[0].transcript).join(' ').trim(); }; r.onend = () => { if (!stopped) try { r.start(); } catch { /* ended */ } }; r.start(); sr.current = r; } catch { /* not available */ } }
    const id = setInterval(() => { const e = (Date.now() - t0) / 1000; setT(e); if (e >= s.max) next(); }, 250);
    return () => { stopped = true; clearInterval(id); if (item) { item.secs = Math.round((Date.now() - t0) / 1000); out.current.push(item); } if (rec.current?.state === 'recording') { const r = rec.current; item.wait = new Promise((ok) => { item.ready = ok; }); r.stop(); } rec.current = null; try { sr.current?.stop(); } catch { /* ignore */ } sr.current = null; };
  }, [state, i]);
  function next() { if (i < list.length - 1) { setState('ask'); setI(i + 1); } else end(); }
  function end() { if (ended.current) return; ended.current = true; au.current?.pause(); setState('done'); setTimeout(async () => { await Promise.race([Promise.all(out.current.map((x) => x.wait)), new Promise((r) => setTimeout(r, 1500))]); finish(out.current); }, 50); }
  const talk = s.part === 2;
  return <ExamShell title={`${set.title} · Part ${s.part}`} notes={false} timer={state === 'answer' ? (talk ? `${clock(s.max - t)} left` : clock(t)) : null}
    actions={<Confirm className="btn small" yes="Finish and review" ask="End the interview and listen back to your answers?" onYes={end}>Finish</Confirm>}>
    <div className="interview"><audio ref={au} key={i} autoPlay src={s.audio} onEnded={() => state === 'ask' && setState('answer')} onError={() => state === 'ask' && (setReveal(true), setState('answer'))} />
      <p className={`status ${state}`} role="status"><i aria-hidden="true" />{state === 'ask' ? 'The examiner is speaking' : state === 'done' ? 'Saving your answers' : s.kind === 'prep' ? 'Prepare your answer' : stream ? 'Recording your answer' : 'Speak now'}</p>
      {mic === 'off' && <p className="notice">There is no microphone access, so nothing is recorded. You can still practise out loud.</p>}
      {talk ? <Card c={set.card} /> : (showQ || reveal) ? <h2 className="bigq">{s.text}</h2> : <button type="button" className="link" onClick={() => setReveal(true)}>Show the question</button>}
      {talk && <label className="notes">Notes<textarea rows="5" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Words, not sentences" /></label>}
      {state === 'answer' && <><div className="aprog" aria-hidden="true"><i style={{ width: `${Math.min(100, (t / s.max) * 100)}%` }} /></div>
        <button type="button" className="btn big" onClick={next}>{s.kind === 'prep' ? 'I am ready to speak' : talk ? 'I have finished' : i === list.length - 1 ? 'Finish' : 'Next question'}</button>
        {s.kind === 'talk' && t < 60 && <p className="fine">Keep going. Aim for at least a minute and a half.</p>}</>}
      <p className="fine">{s.part === 2 ? 'Part 2: the long turn' : `Question ${list.slice(0, i + 1).filter((x) => x.part === s.part).length} of ${list.filter((x) => x.part === s.part).length} in Part ${s.part}`}</p>
    </div></ExamShell>;
}

function Review({ set, answers, again, parts }) {
  const [v, setV] = useState({}), [saved, setSaved] = useState(false); const keys = ['fc', 'lr', 'gr', 'pr'];
  useEffect(() => { scrollTo(0, 0); return () => answers.forEach((a) => a.url && URL.revokeObjectURL(a.url)); }, []);
  const band = keys.every((k) => v[k]) ? downHalf(keys.reduce((s, k) => s + v[k], 0) / 4) : null, full = parts.length === 3, said = answers.some((a) => a.said), need = targetOf('speaking');
  const sample = (q) => set.samples.find((s) => s[0] === q)?.[1];
  const prompt = `You are an experienced IELTS Speaking examiner. Below is a transcript of my speaking test, made by automatic speech recognition, so ignore punctuation and likely recognition errors. Judge fluency and coherence, vocabulary and grammar strictly against the public IELTS Speaking band descriptors, with evidence quoted from my answers. You cannot judge pronunciation from text, so say so. My target is ${need.toFixed(1)}.
Then list my errors with corrections, five phrases that would sound more natural, and a band 8 version of my weakest answer that keeps my ideas.

${answers.map((a) => `Q (Part ${a.part}): ${a.text}\nA (${a.secs} seconds): ${a.said || '(no transcript)'}`).join('\n\n')}`;
  return <main className="wrap review"><p className="crumb"><Link to="/practice/speaking">Speaking exams</Link></p><h1>{set.title}: listen back</h1>
    <p className="lead">Play each answer. Ask yourself: did I answer the question, did I keep going, and would a stranger understand every word?</p>
    <ol className="answers">{answers.map((a, i) => { const m = sample(a.text); return <li key={i}><p className="kicker">Part {a.part}{a.topic ? `: ${a.topic}` : ''}</p><h3>{a.text}</h3>
      {a.url ? <audio controls src={a.url} /> : <p className="fine">Not recorded</p>}<p className="fine">You spoke for {a.secs} seconds.{a.kind === 'talk' && a.secs < 90 ? ' Aim for at least 90.' : a.part === 3 && a.secs < 20 ? ' Part 3 answers usually need 30 seconds or more.' : ''}{a.said && ` About ${Math.round(a.said.split(/\s+/).length / Math.max(1, a.secs) * 60)} words a minute.`}</p>
      {a.said && <details><summary>What the browser heard</summary><p>{a.said}</p></details>}
      {m && <details><summary>Sample answer, written at band 8 level</summary><p>{m}</p></details>}</li>; })}</ol>
    <ModelTurn set={set} />
    <h2>Mark yourself</h2><p>Judge the whole performance. If you are between two descriptions, take the lower one.</p><Criteria name="s" data={SPEAKING} keys={keys} value={v} set={setV} />
    <section className="score"><div><b>{fmt(band)}</b><span>your estimate</span></div><p className={band >= need ? 'pen good' : 'pen'}>{band == null ? 'Mark all four areas to see your estimated band.' : band >= need ? `By your own marking, this meets your target of ${fmt(need)}. Ask a teacher or a fluent friend to check.` : `Your target is ${fmt(need)}. Pick the lowest area and practise only that for a few days.`}</p>
      {full && <button className="btn" disabled={band == null || saved} onClick={() => { saveAttempt({ module: 'speaking', id: set.id, mode: 'exam', band, self: true }); setSaved(true); }}>{saved ? 'Saved to your progress' : 'Save this result'}</button>}</section>
    {said && <section><h2>Get detailed marking</h2><p>This copies the transcript of your answers with strict marking instructions, ready to paste into an AI assistant such as Claude.</p><CopyPrompt text={prompt} /></section>}
    <div className="row"><Link className="btn" to="/practice/speaking/new">Take a new exam</Link><Link className="btn ghost" to="/learn/speaking/templates">Speaking templates</Link><button className="link" onClick={again}>Do this one again</button></div>
  </main>;
}

export function ModelTurn({ set }) {
  return <section className="modelturn"><h2>Sample long turn, written at band 8 level</h2><Card c={set.card} /><audio controls preload="none" src={set.audio('model')} />
    <details><summary>Read the text</summary><p>{set.model2}</p></details><h3>Why it works</h3><ul className="why">{set.notes.map((n) => <li key={n}>{n}</li>)}</ul></section>;
}
