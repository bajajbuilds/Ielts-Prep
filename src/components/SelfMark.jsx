import { useState } from 'react';
export function Criteria({ data, keys, value, set, name }) {
  return <div className="criteria">{keys.map((k) => <fieldset key={k}><legend>{data[k].name}</legend>
    {[9, 8, 7, 6, 5].map((b) => <label key={b} className={value[k] === b ? 'on' : ''}><input type="radio" name={`${name}-${k}`} checked={value[k] === b} onChange={() => set({ ...value, [k]: b })} /><b>{b}</b><span>{data[k].levels[b]}</span></label>)}</fieldset>)}</div>;
}
export function CopyPrompt({ text, label = 'Copy the marking prompt' }) {
  const [s, setS] = useState('');
  return <><button type="button" className="btn" onClick={async () => { try { await navigator.clipboard.writeText(text); setS('Copied. Paste it into Claude or another AI assistant.'); } catch { setS('Your browser blocked copying. Select the text below instead.'); } }}>{label}</button> <span role="status">{s}</span>
    {s.startsWith('Your') && <textarea className="promptbox" readOnly rows="8" value={text} onFocus={(e) => e.target.select()} />}</>;
}
