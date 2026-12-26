import { useState } from 'react';
import { Link } from 'react-router-dom';
import { randomExam } from '../lib/content.js';
import { partsOf } from '../lib/mix.js';
import { NAME } from '../lib/scoring.js';

const LABEL = { listening: 'Part', reading: 'Passage', writing: 'Task', speaking: 'Part' };
const line = (m, p, i) => m === 'writing' ? p.type : m === 'speaking' && i === 2 ? p.title.replace(/\.$/, '') : p.title;

/** A new random exam every time the page loads, with a button that swaps it for another one. */
export default function ExamPick({ m, as: H = 'h2', children }) {
  const [id, setId] = useState(() => randomExam(m));
  return <section className="pick"><H>{NAME[m]}</H>{children}
    <ol>{partsOf(m, id).map((p, i) => <li key={i}><span>{m === 'speaking' && i < 2 ? 'Part 1' : m === 'speaking' ? 'Parts 2 and 3' : `${LABEL[m]} ${i + 1}`}</span> {line(m, p, i)}</li>)}</ol>
    <div className="row"><Link className="btn" to={`/practice/${m}/${id}`}>Start this exam</Link><button type="button" className="link" onClick={() => setId(randomExam(m))}>Show me another<span className="sr"> {NAME[m]} exam</span></button></div></section>;
}
