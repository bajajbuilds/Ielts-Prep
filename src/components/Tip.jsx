import { Link } from 'react-router-dom';

const Rows = ({ rows, head }) => <div className="scroll"><table className="data"><thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table></div>;

/** The fast way to answer one question type. */
export function Trick({ k }) {
  return <><p className="trick"><b>The trick</b> {k.trick}</p>
    {k.routine && <><h3>For every single question</h3><ol>{k.routine.map((s) => <li key={s}>{s}</li>)}</ol></>}
    {k.signals && <><h3>Words that give the answer away</h3><Rows rows={k.signals} head={['What it means', 'What you hear or read']} /></>}
    {k.swaps && <><h3>How the question hides the answer</h3><Rows rows={k.swaps} head={['The question says', 'The recording or text says']} /></>}
    {k.check && <><h3>Check before you move on</h3><ul className="ticks">{k.check.map((s) => <li key={s}>{s}</li>)}</ul></>}</>;
}

export function Hint({ tip }) {
  if (!tip) return null;
  return <details className="hint"><summary>How to answer these</summary><p><b>{tip.trick}</b></p><ol>{tip.routine.map((s) => <li key={s}>{s}</li>)}</ol><p><Link to={tip.to} target="_blank">Full guide: {tip.name} (new tab)</Link></p></details>;
}

/** An answer framework: what goes in each paragraph, and a frame to fill in. */
export function Frame({ t }) {
  return <><div className="frame">{t.plan.map(([part, what, frame]) => <div key={part}><h4>{part}</h4><p>{what}</p><p className="fill">{frame.split(/(\[[^\]]+\])/).map((s, i) => s[0] === '[' ? <mark key={i}>{s.slice(1, -1)}</mark> : s)}</p></div>)}</div></>;
}
export const Bank = ({ rows }) => <Rows rows={rows} head={['Use it to', 'Phrases']} />;
