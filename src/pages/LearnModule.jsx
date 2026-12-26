import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import learn from '../content/learn.js';
import sets from '../content/speaking.js';
import { WHERE } from '../lib/content.js';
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
  const links = (kinds) => { const seen = new Set(); return kinds.flatMap((k) => WHERE[m]?.[k] || []).filter(([p, q]) => !seen.has(`${p}-${q}`) && seen.add(`${p}-${q}`)).sort((a, b) => a[0] - b[0] || a[1] - b[1]); };
  return <main className="wrap learn"><nav className="toc" aria-label="On this page"><p><b>{g.name}</b></p><ul><li><a href="#facts">The test</a></li><li><a href="#basics">Habits that raise your score</a></li>{g.types.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.name}</a></li>)}{crit && <li><a href="#criteria">How it is marked</a></li>}{g.upgrade && <li><a href="#upgrade">{g.upgrade.title}</a></li>}<li><a href="#mistakes">Common mistakes</a></li><li><a href="#plan">Four-week plan</a></li></ul></nav>
    <div className="guide"><p className="crumb"><Link to="/learn">All guides</Link></p><h1>{g.name}: how to reach {g.target.toFixed(1)}</h1><p className="lead">{g.lead}</p>
      <section id="facts"><h2>The test</h2><dl className="deflist">{g.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>
      <section id="basics"><h2>Habits that raise your score</h2>{g.basics.map(([h, b]) => <div key={h} className="habit"><h3>{h}</h3><H as="p" h={b} /></div>)}</section>
      {g.types.map((t) => <section key={t.id} id={t.id} className="qtype"><h2>{t.name}</h2><p className="fine">{t.where}</p><H as="p" h={t.what} />
        <h3>What to do</h3><ol>{t.steps.map((s, i) => <H as="li" key={i} h={s} />)}</ol>
        <div className="example"><h3>Try it</h3><p className="src">{t.ex.text}</p><p>{t.ex.q}</p><details><summary>Show the answer</summary><p><b>{t.ex.a}</b></p><p>{t.ex.why}</p></details></div>
        <h3>Traps</h3><ul className="traps">{t.traps.map((s, i) => <H as="li" key={i} h={s} />)}</ul>
        <h3>Tips</h3><ul>{t.tips.map((s, i) => <H as="li" key={i} h={s} />)}</ul>
        {links(t.kinds).length > 0 && <p className="go">Practise this: {links(t.kinds).map(([p, q]) => <Link key={`${p}${q}`} to={`/practice/${m}/${p}?part=${q}`}>Paper {p}, Part {q}</Link>)}</p>}</section>)}
      {crit && <section id="criteria"><h2>How it is marked</h2><p>Each criterion has equal weight. These are plain summaries. The full wording is in the <a href={`https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-${m}-band-descriptors.pdf`}>official band descriptors (PDF)</a>.</p>
        <div className="scroll"><table className="data crit"><thead><tr><th>Criterion</th><th>Band 6</th><th>Band 7</th><th>Band 8</th></tr></thead><tbody>{Object.values(crit).map((c) => <tr key={c.name}><th scope="row">{c.name}</th><td>{c.levels[6]}</td><td>{c.levels[7]}</td><td>{c.levels[8]}</td></tr>)}</tbody></table></div></section>}
      {g.upgrade && <section id="upgrade"><h2>{g.upgrade.title}</h2><div className="scroll"><table className="data"><thead><tr><th></th><th>Typical of band 6</th><th>What higher bands do</th></tr></thead><tbody>{g.upgrade.rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></div></section>}
      {m === 'speaking' && <ModelTurn set={sets[0]} />}
      <section id="mistakes"><h2>Common mistakes</h2><ul>{g.mistakes.map((s, i) => <H as="li" key={i} h={s} />)}</ul></section>
      <section id="plan"><h2>Four-week plan</h2><ol className="begin">{g.plan.map((s, i) => { const [a, b] = s.split(/: (.*)/s); return <li key={i}><b>{a}.</b> {b}</li>; })}</ol><Link className="btn" to={`/practice/${m}`}>Go to {g.name} practice</Link></section>
    </div></main>;
}
