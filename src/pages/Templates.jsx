import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bank, Frame } from '../components/Tip.jsx';
import Visual from '../components/Visuals.jsx';
import { BAND_COMPARE, SPEAKING_TEMPLATES, WRITING_TEMPLATES } from '../content/templates.js';
import { SPEAKING_SETS, speakingSet, TASK1, TASK2 } from '../lib/sets.js';
import { countWords } from '../lib/writingChecks.js';
import { ModelTurn } from './SpeakingExam.jsx';

function useHash() {
  const { hash } = useLocation();
  useEffect(() => { if (!hash) return; const el = document.getElementById(hash.slice(1)); if (el?.tagName === 'DETAILS') el.open = true; el?.scrollIntoView(); }, [hash]);
}
const tasks = (t) => { const k = t.task; return (k === 1 ? TASK1 : TASK2).filter((x) => t.samples[k].includes(x.id)).sort((a, b) => b.id - a.id); };
const short = (s) => s.replace(/^The .*? below (shows?|compares?|gives?|illustrates?) /, '').replace(/^./, (c) => c.toUpperCase());
const exam = (k, id) => `/practice/writing/${k === 1 ? `${id}-1` : `1-${id}`}?task=${k}`;

export function WritingTemplates() {
  useHash(); useEffect(() => { document.title = 'Writing templates | IELTS Prep'; }, []);
  return <main className="wrap learn"><nav className="toc" aria-label="On this page"><p><b>Writing templates</b></p><ul><li><a href="#use">How to use them</a></li>{WRITING_TEMPLATES.map((t) => <li key={t.id}><a href={`#${t.id}`}>Task {t.task}: {t.name}</a></li>)}<li><a href="#levels">The same answer at two levels</a></li></ul></nav>
    <div className="guide"><p className="crumb"><Link to="/learn/writing">Writing guide</Link></p><h1>Writing templates</h1><p className="lead">What goes in every paragraph, for each kind of question, so that nothing the examiner looks for is missing.</p>
      <section id="use"><h2>How to use them</h2><ul><li>Fill the highlighted places with your own content. The words around them can change too.</li><li>Learn the order of ideas, not the sentences. Examiners are trained to spot memorised sentences, and those lower your score.</li><li>Write one answer with the template open, and the next one without it.</li></ul><p><Link to="/learn/writing/samples">Read complete sample answers for every question type</Link></p></section>
      {WRITING_TEMPLATES.map((t) => <section key={t.id} id={t.id} className="qtype"><p className="kicker">Task {t.task}</p><h2>{t.name}</h2><Frame t={t} />
        <h3>Useful phrases</h3><Bank rows={t.bank} /><h3>Leave these out</h3><ul className="traps">{t.avoid.map((a) => <li key={a}>{a}</li>)}</ul>
        <h3>See it finished, then try it</h3><ul className="plain">{tasks(t).map((x) => <li key={x.id}>{short(x.prompt)}<br /><Link to={`/learn/writing/samples#t${t.task}-${x.id}`}>Read the sample answer</Link> <span className="sep">or</span> <Link to={exam(t.task, x.id)}>write it yourself</Link></li>)}</ul></section>)}
      <section id="levels" className="qtype"><h2>The same answer at two levels</h2><p>The content is almost the same. What changes is how exactly it is said.</p>{BAND_COMPARE.map((c) => <div key={c.title} className="levels"><h3>{c.title}</h3><p>{c.q}</p><div className="compare"><div><h4>About band 6</h4><p className="essay">{c.low}</p></div><div><h4>Band 8 or higher</h4><p className="essay model">{c.high}</p></div></div><ul>{c.why.map((w) => <li key={w}>{w}</li>)}</ul></div>)}</section>
    </div></main>;
}

export function WritingSamples() {
  useHash(); useEffect(() => { document.title = 'Sample Writing answers | IELTS Prep'; }, []);
  return <main className="wrap learn"><nav className="toc" aria-label="On this page"><p><b>Sample answers</b></p><ul>{WRITING_TEMPLATES.map((t) => <li key={t.id}><a href={`#${t.id}`}>Task {t.task}: {t.name}</a></li>)}</ul></nav>
    <div className="guide"><p className="crumb"><Link to="/learn/writing">Writing guide</Link></p><h1>Sample answers</h1><p className="lead">{TASK1.length + TASK2.length} questions with full answers written to a high standard, and notes on what makes each one work. They were written for this site and have not been marked by an IELTS examiner.</p>
      {WRITING_TEMPLATES.map((t) => <section key={t.id} id={t.id}><h2>Task {t.task}: {t.name}</h2><p><Link to={`/learn/writing/templates#${t.id}`}>Template for this type</Link></p>
        {tasks(t).map((x) => <details key={x.id} id={`t${t.task}-${x.id}`} className="sample"><summary>{short(x.prompt)}</summary><p><b>{x.prompt}{x.question && ` ${x.question}`}</b></p>{x.visual && <Visual v={x.visual} />}
          <h3>Sample answer <small>{countWords(x.model)} words</small></h3><div className="essay model">{x.model}</div><h3>Why it works</h3><ul>{x.notes.map((n) => <li key={n}>{n}</li>)}</ul>
          {x.alt && <><h3>{x.alt.title} <small>{countWords(x.alt.text)} words</small></h3><div className="essay model">{x.alt.text}</div></>}
          <p><Link className="btn ghost" to={exam(t.task, x.id)}>Write this one yourself</Link></p></details>)}</section>)}
    </div></main>;
}

export function SpeakingTemplates() {
  useHash(); useEffect(() => { document.title = 'Speaking templates | IELTS Prep'; }, []);
  return <main className="wrap learn"><nav className="toc" aria-label="On this page"><p><b>Speaking templates</b></p><ul>{SPEAKING_TEMPLATES.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.name}</a></li>)}<li><a href="#samples">Sample answers</a></li></ul></nav>
    <div className="guide"><p className="crumb"><Link to="/learn/speaking">Speaking guide</Link></p><h1>Speaking templates</h1><p className="lead">A shape for each kind of answer, so that you always know what to say next. Use the shape with your own stories. Learned speeches are easy to hear and cost marks.</p>
      {SPEAKING_TEMPLATES.map((t) => <section key={t.id} id={t.id} className="qtype"><h2>{t.name}</h2><Frame t={t} /><h3>Examples</h3>{t.examples.map(([q, a]) => <div key={q} className="example"><h3>{q}</h3><p className="src">{a}</p></div>)}<h3>Useful phrases</h3><Bank rows={t.bank} /></section>)}
      <section id="samples" className="qtype"><h2>Sample answers</h2><p>Each one has a recorded two-minute talk and answers to the other parts.</p>{[...SPEAKING_SETS].reverse().map((s) => <details key={s.id} className="sample"><summary>{s.card.task}</summary><ModelTurn set={speakingSet(String(s.id))} />{s.samples.filter(([q]) => q !== s.card.task).map(([q, a]) => <div key={q} className="example"><h3>{q}</h3><p className="src">{a}</p></div>)}</details>)}</section>
      <Link className="btn" to="/practice/speaking/new">Take a new Speaking exam</Link>
    </div></main>;
}
