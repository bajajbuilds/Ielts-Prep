import { useEffect, useRef, useState } from 'react';
import { attempts, updateAttempt } from '../lib/store.js';

/** The person's own notes on one finished test. They save by themselves. */
export default function MyNotes({ date }) {
  const [text, setText] = useState(() => attempts().find((a) => a.date === date)?.note || ''), [saved, setSaved] = useState('');
  const wait = useRef(null), last = useRef(text);
  const save = () => { clearTimeout(wait.current); if (wait.current) { wait.current = null; updateAttempt(date, { note: last.current }); } };
  useEffect(() => { addEventListener('pagehide', save); return () => { removeEventListener('pagehide', save); save(); }; }, []);
  return <section className="mynotes"><h2><label htmlFor="mynotes">My notes</label></h2><p>What went wrong, what worked, what to try next time. You can come back and change them.</p>
    <textarea id="mynotes" rows="5" maxLength="1500" value={text} placeholder="For example: ran out of time on passage 3, start it by minute 38" onBlur={() => { if (wait.current) { save(); setSaved('Saved'); } }}
      onChange={(e) => { last.current = e.target.value; setText(e.target.value); setSaved('Saving'); clearTimeout(wait.current); wait.current = setTimeout(() => { save(); setSaved('Saved'); }, 700); }} /><p className="fine" role="status">{saved || (text ? 'Saved' : ' ')}</p></section>;
}
