import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import learn from '../content/learn.js';
import tricks from '../content/tricks.js';
import { Trick } from '../components/Tip.jsx';
import { WHERE } from '../lib/mix.js';
import { speakingSet } from '../lib/sets.js';
import { WRITING, SPEAKING } from '../lib/bands.js';
import { ModelTurn } from './SpeakingExam.jsx';
import NotFound from './NotFound.jsx';

const H = ({ h, as: T = 'span' }) => <T dangerouslySetInnerHTML={{ __html: h }} />;

export default function LearnModule() {
  const { module: m } = useParams(), g = Object.hasOwn(learn, m) ? learn[m] : null, { hash } = useLocation();
  useEffect(() => { if (g) document.title = `${g.name} tips | IELTS Prep`; }, [m]);
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash, m]);
  if (!g) return <NotFound />;
  const crit = m === 'writing' ? WRITING : m === 'speaking' ? SPEAKING : null;
  const links = (kinds) => { const seen = new Set(); return kinds.flatMap((k) => WHERE[m]?.[k] || []).filter(([p, q]) => !seen.has(`${p}-${q}`) && seen.add(`${p}-${q}`)); };
  const more = { writing: [['templates', 'Templates for every question type'], ['samples', 'Sample answers for every question type']], speaking: [['templates', 'Speaking templates and sample answers']] }[m] || [];
  return <main className="wrap learn"><nav className="toc" aria-label="On this page"><p><b>{g.name}</b></p><ul><li><a href="#facts">The test</a></li><li><a href="#basics">Habits that raise your score</a></li>{g.types.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.name}</a></li>)}{crit && <li><a href="#criteria">How it is marked</a></li>}{g.upgrade && <li><a href="#upgrade">{g.upgrade.title}</a></li>}<li><a href="#mistakes">Common mistakes</a></li>{more.map(([p, t]) => <li key={p}><Link to={`/learn/${m}/${p}`}>{t}</Link></li>)}</ul></nav>
    <div className="guide"><p className="crumb"><Link to="/learn">All guides</Link></p><h1>{g.name}: how to answer every question</h1><p className="lead">{g.lead}</p>
      {more.length > 0 && <ul className="plain">{more.map(([p, t]) => <li key={p}><Link to={`/learn/${m}/${p}`}><b>{t}</b></Link></li>)}</ul>}
      <section id="facts"><h2>The test</h2><dl className="deflist">{g.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
      <section id="basics"><h2>Habits that raise your score</h2>{g.basics.map(([h, b]) => <div key={h} className="habit"><h3>{h}</h3><H as="p" h={b} /></div>)}</section>
      {g.types.map((t) => <section key={t.id} id={t.id} className="qtype"><h2>{t.name}</h2><p className="fine">{t.where}</p><H as="p" h={t.what} /><Trick k={tricks[m][t.id]} />
        <h3>The method, step by step</h3><ol>{t.steps.map((s, i) => <H as="li" key={i} h={s} />)}</ol>
        <div className="example"><h3>Try it</h3><p className="src">{t.ex.text}</p><p>{t.ex.q}</p><details><summary>Show the answer</summary><p><b>{t.ex.a}</b></p><p>{t.ex.why}</p></details></div>
        <h3>Traps</h3><ul className="traps">{t.traps.map((s, i) => <H as="li" key={i} h={s} />)}</ul>
        <h3>More tips</h3><ul>{t.tips.map((s, i) => <H as="li" key={i} h={s} />)}</ul>
        {links(t.kinds).length > 0 && <><h3>Practise this type</h3><ul className="chips">{links(t.kinds).map(([p, q, title]) => <li key={`${p}${q}`}><Link to={`/practice/${m}/${p}?part=${q}`}>{title}</Link></li>)}</ul></>}
        {more[0] && t.id !== 'pron' && <p><Link to={`/learn/${m}/templates#${t.id}`}>Template and example answers for this type</Link></p>}</section>)}
      {crit && <section id="criteria"><h2>How it is marked</h2><p>Each criterion has equal weight. These are plain summaries. The full wording is in the <a href={`https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-${m}-band-descriptors.pdf`}>official band descriptors (PDF)</a>.</p>
        <div className="scroll"><table className="data crit"><thead><tr><th>Criterion</th><th>Band 6</th><th>Band 7</th><th>Band 8</th></tr></thead><tbody>{Object.values(crit).map((c) => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.levels[6]}</td><td>{c.levels[7]}</td><td>{c.levels[8]}</td></tr>)}</tbody></table></div></section>}
      {g.upgrade && <section id="upgrade"><h2>{g.upgrade.title}</h2><div className="scroll"><table className="data"><thead><tr><th></th><th>Typical of band 6</th><th>What higher bands do</th></tr></thead><tbody>{g.upgrade.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div></section>}
      {m === 'speaking' && <ModelTurn set={speakingSet('10')} />}
      <section id="mistakes"><h2>Common mistakes</h2><ul>{g.mistakes.map((s, i) => <H as="li" key={i} h={s} />)}</ul></section>
      <div className="row"><Link className="btn" to={`/practice/${m}/new`}>Take a new {g.name} exam</Link><Link className="btn ghost" to="/start">Make my study plan</Link></div>
    </div></main>;
}
