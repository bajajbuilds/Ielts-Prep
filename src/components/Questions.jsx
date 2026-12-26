import { useMemo, createElement } from 'react';
import { MAPS, EastgateDiagram } from './Visuals.jsx';
import { Hint } from './Tip.jsx';
import { isCorrect } from '../lib/scoring.js';

const range = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const correctText = (part, n) => part.key[n][0].split('|')[0];

function Verdict({ part, n, answers, options }) {
  const ok = isCorrect(part, n, answers), a = correctText(part, n);
  return <div className={`verdict ${ok ? 'ok' : 'no'}`}><b>{ok ? '✓ Correct' : `✗ ${answers[n] ? 'Not quite' : 'No answer'}`}</b>{!ok && <> Answer: <b>{a}{options?.[a] ? `. ${options[a]}` : ''}</b></>}<span>{part.key[n][1]}</span></div>;
}

// Turns the small HTML templates in the content files into React, with [[n]] becoming an input.
function useTemplate(html, renderGap) {
  const doc = useMemo(() => new DOMParser().parseFromString(html, 'text/html').body, [html]);
  const walk = (node, key) => {
    if (node.nodeType === 3) return node.textContent.split(/(\[\[\d+\]\])/).map((s, i) => { const m = s.match(/^\[\[(\d+)\]\]$/); return m ? renderGap(+m[1], `${key}-${i}`) : s; });
    if (node.nodeType !== 1) return null;
    const props = { key }; if (node.className) props.className = node.className; if (node.hasAttribute('start')) props.start = +node.getAttribute('start');
    return createElement(node.tagName.toLowerCase(), props, ...[...node.childNodes].map((c, i) => walk(c, `${key}-${i}`)));
  };
  return [...doc.childNodes].map((n, i) => walk(n, `t${i}`));
}

function Template({ g, part, answers, set, show, focus }) {
  const cls = (n) => show ? (isCorrect(part, n, answers) ? 'gap ok' : 'gap no') : 'gap';
  return useTemplate(g.html, (n, key) => g.t === 'summary'
    ? <select key={key} id={`q${n}`} className={cls(n)} aria-label={`Question ${n}`} value={answers[n] || ''} disabled={show} onFocus={() => focus(n)} onChange={(e) => set(n, e.target.value)}><option value="">{n}</option>{Object.entries(g.opts).map(([k, v]) => <option key={k} value={k}>{k}. {v}</option>)}</select>
    : <input key={key} id={`q${n}`} className={cls(n)} aria-label={`Question ${n}`} placeholder={n} value={answers[n] || ''} readOnly={show} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} onFocus={() => focus(n)} onChange={(e) => set(n, e.target.value)} />);
}

const HOW = {
  tf: 'Do the following statements agree with the information in the passage? Choose TRUE if the statement agrees, FALSE if it contradicts the information, or NOT GIVEN if there is no information on this.',
  yn: 'Do the following statements agree with the views of the writer? Choose YES if the statement agrees, NO if it contradicts the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.'
};

export function Group({ g, part, answers, set, show, focus, tip }) {
  const ns = range(g.n);
  const Map = g.map && MAPS[g.map];
  const p = { part, answers };
  return <section className="group">
    <h3>Questions {g.n[0] === g.n[1] ? g.n[0] : `${g.n[0]}–${g.n[1]}`}<small>{g.kind}</small></h3>
    {g.t === 'gap' && <p className="instr">Complete the {g.style === 'short' ? 'answers' : g.style === 'sentences' ? 'sentences' : g.style === 'flow' ? 'flow-chart' : g.style === 'diagram' ? 'labels' : g.style}. Write <b>{g.limit}</b> for each answer.</p>}
    {g.t === 'summary' && <p className="instr">Complete the summary using the list of words. Choose the correct letter, A–{Object.keys(g.opts).at(-1)}, for each gap.</p>}
    {g.t === 'mc' && <p className="instr">Choose the correct answer.</p>}
    {g.t === 'multi' && <p className="instr">Choose <b>TWO</b> correct answers.</p>}
    {(g.t === 'tf' || g.t === 'yn') && <p className="instr">{HOW[g.t]}</p>}
    {g.instr && <p className="instr">{g.instr}</p>}
    <Hint tip={tip} />
    {g.title && <h4 className="gtitle">{g.title}</h4>}

    {g.diagram === 'eastgate' && <div className="map"><EastgateDiagram /></div>}
    {(g.t === 'gap' || g.t === 'summary') && <>
      {g.t === 'summary' && <ul className="bank">{Object.entries(g.opts).map(([k, v]) => <li key={k}><b>{k}</b> {v}</li>)}</ul>}
      <div className={`tpl ${g.style || 'summary'}`}><Template {...{ g, part, answers, set, show, focus }} /></div>
      {show && <div className="verdicts">{ns.map((n) => <div key={n} className="vrow"><b>{n}</b><Verdict {...p} n={n} options={g.opts} /></div>)}</div>}
    </>}

    {g.t === 'mc' && ns.map((n) => { const [q, o] = g.qs[n]; return <fieldset key={n} id={`q${n}`} className="mc" onFocus={() => focus(n)}><legend><b className="num">{n}</b> {q}</legend>
      {o.map((t, i) => { const v = 'ABCD'[i]; return <label key={v} className={`${show && v === part.key[n][0] ? 'right' : ''} ${show && answers[n] === v && v !== part.key[n][0] ? 'wrong' : ''}`}><input type="radio" name={`q${n}`} checked={answers[n] === v} disabled={show} onChange={() => set(n, v)} /><span><b>{v}</b> {t}</span></label>; })}
      {show && <Verdict {...p} n={n} />}</fieldset>; })}

    {(g.t === 'tf' || g.t === 'yn') && ns.map((n) => <fieldset key={n} id={`q${n}`} className="mc tf" onFocus={() => focus(n)}><legend><b className="num">{n}</b> {g.items[n]}</legend>
      <div>{(g.t === 'tf' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN']).map((v) => <label key={v} className={`${show && v === part.key[n][0] ? 'right' : ''} ${show && answers[n] === v && v !== part.key[n][0] ? 'wrong' : ''}`}><input type="radio" name={`q${n}`} checked={answers[n] === v} disabled={show} onChange={() => set(n, v)} /><span>{v}</span></label>)}</div>
      {show && <Verdict {...p} n={n} />}</fieldset>)}

    {g.t === 'multi' && <fieldset id={`q${g.n[0]}`} className="mc" onFocus={() => focus(g.n[0])}><legend><b className="num">{g.n[0]}–{g.n[1]}</b> {g.q}</legend>
      {g.o.map((t, i) => { const v = 'ABCDE'[i], picked = ns.some((n) => answers[n] === v), right = ns.some((n) => part.key[n][0] === v), full = ns.every((n) => answers[n]);
        return <label key={v} className={`${show && right ? 'right' : ''} ${show && picked && !right ? 'wrong' : ''}`}><input type="checkbox" checked={picked} disabled={show || (!picked && full)} onChange={() => { const at = ns.find((n) => picked ? answers[n] === v : !answers[n]); set(at, picked ? '' : v); }} /><span><b>{v}</b> {t}</span></label>; })}
      {show && ns.map((n) => <div className="verdict info" key={n}><b>{part.key[n][0]}</b><span>{part.key[n][1]}</span></div>)}</fieldset>}

    {g.t === 'match' && <>
      {Map && <div className="map"><Map /></div>}
      {g.opts && <ul className={`bank ${g.headings || Object.values(g.opts).some((v) => v.length > 24) ? 'long' : ''}`}>{Object.entries(g.opts).map(([k, v]) => <li key={k}><b>{k}</b> {v}</li>)}</ul>}
      <div className="match">{ns.map((n) => <div key={n} className="mrow"><label htmlFor={`q${n}`}><b className="num">{n}</b> {g.items[n]}</label>
        <select id={`q${n}`} className={show ? (isCorrect(part, n, answers) ? 'ok' : 'no') : ''} value={answers[n] || ''} disabled={show} onFocus={() => focus(n)} onChange={(e) => set(n, e.target.value)}><option value="">Choose</option>
          {(g.letters ? g.letters.split('').map((l) => [l, '']) : Object.entries(g.opts)).map(([k, v]) => <option key={k} value={k}>{v && v.length < 30 ? `${k}. ${v}` : k}</option>)}</select>
        {show && <Verdict {...p} n={n} options={g.opts} />}</div>)}</div>
    </>}
  </section>;
}
