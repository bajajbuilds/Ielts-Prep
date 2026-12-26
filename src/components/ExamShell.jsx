import { useEffect, useRef, useState } from 'react';

export const clock = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, Math.floor(s)) % 60).padStart(2, '0')}`;

/** Counts down from `limit`, or up when limit is null. Uses real time, so a sleeping tab stays accurate. */
export function useTimer({ limit, start = 0, running, onEnd }) {
  const [t, setT] = useState(start); const end = useRef(onEnd); end.current = onEnd; const now = useRef(start); now.current = t;
  useEffect(() => {
    if (!running) return; const t0 = Date.now() - now.current * 1000; let done = false;
    const id = setInterval(() => { const e = (Date.now() - t0) / 1000; setT(e); if (limit && e >= limit && !done) { done = true; clearInterval(id); end.current?.(); } }, 500);
    return () => clearInterval(id);
  }, [running, limit]);
  return { elapsed: t, left: limit ? Math.max(0, limit - t) : null };
}

export function useLeaveWarning(on) {
  useEffect(() => { if (!on) return; const f = (e) => { e.preventDefault(); e.returnValue = ''; }; addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [on]);
}

/** Two-step button, so one stray click cannot end a test. */
export function Confirm({ children, ask, yes, onYes, className = 'btn' }) {
  const ref = useRef(null);
  return <><button type="button" className={className} onClick={() => ref.current.showModal()}>{children}</button>
    <dialog ref={ref} className="dialog"><p>{ask}</p><div className="row"><button type="button" className="btn ghost" onClick={() => ref.current.close()}>Keep going</button><button type="button" className="btn" onClick={() => { ref.current.close(); onYes(); }}>{yes}</button></div></dialog></>;
}

export default function ExamShell({ title, timer, low, children, footer, actions, notes = true }) {
  const [size, setSize] = useState('m'), [theme, setTheme] = useState('light'), [note, setNote] = useState(''), [open, setOpen] = useState(null);
  useEffect(() => { document.body.classList.add('in-exam'); return () => document.body.classList.remove('in-exam'); }, []);
  const tog = (k) => setOpen(open === k ? null : k);
  return <div className={`exam size-${size} theme-${theme}`}>
    <header className="xbar"><strong>{title}</strong>{timer && <span className={`timer ${low ? 'low' : ''}`} role="timer">{timer}</span>}
      <div className="xtools">{notes && <button type="button" aria-expanded={open === 'n'} onClick={() => tog('n')}>Notes</button>}<button type="button" aria-expanded={open === 's'} onClick={() => tog('s')}>Display</button>{actions}</div></header>
    {open === 's' && <div className="xpanel"><fieldset><legend>Text size</legend>{[['m', 'Standard'], ['l', 'Large'], ['xl', 'Extra large']].map(([k, l]) => <label key={k}><input type="radio" name="size" checked={size === k} onChange={() => setSize(k)} />{l}</label>)}</fieldset>
      <fieldset><legend>Colours</legend>{[['light', 'Black on white'], ['dark', 'White on black'], ['yellow', 'Yellow on black']].map(([k, l]) => <label key={k}><input type="radio" name="theme" checked={theme === k} onChange={() => setTheme(k)} />{l}</label>)}</fieldset></div>}
    {open === 'n' && <div className="xpanel"><label className="notes">Your notes. They are not marked or saved.<textarea value={note} onChange={(e) => setNote(e.target.value)} rows="4" /></label></div>}
    <main className="xmain">{children}</main>
    {footer && <footer className="xfoot">{footer}</footer>}
  </div>;
}

/** Select text in the passage to highlight it. Click a highlight to remove it. */
export function Highlightable({ children }) {
  const ref = useRef(null), [pop, setPop] = useState(null);
  const check = () => {
    const s = getSelection(); if (!s.rangeCount || s.isCollapsed) return setPop(null);
    const r = s.getRangeAt(0); if (!ref.current.contains(r.commonAncestorContainer)) return setPop(null);
    const b = r.getBoundingClientRect(), h = ref.current.getBoundingClientRect();
    setPop({ x: Math.max(50, Math.min(b.left - h.left + b.width / 2, h.width - 50)), y: Math.max(0, b.top - h.top - 42), r: r.cloneRange() });
  };
  const paint = () => {
    const { r } = pop, w = document.createTreeWalker(ref.current, NodeFilter.SHOW_TEXT), nodes = []; let n;
    while ((n = w.nextNode())) if (r.intersectsNode(n) && n.textContent.trim() && !n.parentElement.closest('mark,.hl')) nodes.push(n);
    for (const t of nodes) {
      const q = document.createRange(); q.selectNodeContents(t);
      if (t === r.startContainer) q.setStart(t, r.startOffset); if (t === r.endContainer) q.setEnd(t, r.endOffset);
      if (q.toString()) q.surroundContents(Object.assign(document.createElement('mark'), { title: 'Click to remove' }));
    }
    getSelection().removeAllRanges(); setPop(null);
  };
  const click = (e) => { const m = e.target.closest?.('mark'); if (m && getSelection().isCollapsed) { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); } };
  return <div className="hlwrap" onMouseUp={() => setTimeout(check)} onTouchEnd={() => setTimeout(check, 50)} onKeyUp={check}>
    <div ref={ref} onClick={click}>{children}</div>
    {pop && <button type="button" className="hl" style={{ left: pop.x, top: pop.y }} onMouseDown={(e) => e.preventDefault()} onClick={paint}>Highlight</button>}
  </div>;
}
