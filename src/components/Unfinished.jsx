import { useState } from 'react';
import { Link } from 'react-router-dom';
import { partsOf } from '../lib/mix.js';
import { NAME } from '../lib/scoring.js';
import { clearDraft, drafts } from '../lib/store.js';

const ago = (d) => new Date(d).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

/** Tests that were paused or left. m, exam and part narrow the list. open is used on the exam's own page, where a link would lead nowhere. */
export function Unfinished({ m, exam, part, open }) {
  const [, again] = useState(0);
  const list = drafts().filter((d) => (!m || d.m === m) && (!exam || d.exam === exam) && (part === undefined || d.part === part) && partsOf(d.m, d.exam).length);
  return list.length ? <ul className="unfinished">{list.map((d) => <li className="notice" key={d.m + d.key}>
    <div><h3>Unfinished: {NAME[d.m]}{d.part ? `, ${d.m === 'writing' ? 'Task' : 'Part'} ${d.part}` : ''}<small>{d.mode === 'practice' ? 'practice' : 'exam'}</small></h3><p>{d.info || 'Your answers are saved.'}{d.at && <span> Saved {ago(d.at)}.</span>}</p></div>
    <div className="row">{open ? <button type="button" className="btn" onClick={() => open(d)}>Continue</button> : <Link className="btn" to={d.to}>Continue</Link>}<button type="button" className="link" onClick={() => { clearDraft(`${d.m}-${d.key}`); again((n) => n + 1); }}>Discard</button></div></li>)}</ul> : null;
}
