import { Fragment } from 'react';

const C = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac'];
const DASH = ['', '7 4', '2 4', '10 3 2 3'];
const INK = '#14213d', SOFT = '#5a6478', RULE = '#dfe4ee';

function Legend({ names, dashed }) {
  return <div className="legend">{names.map((n, i) => (
    <span key={n}><svg width="26" height="12" aria-hidden="true">{dashed
      ? <line x1="1" x2="25" y1="6" y2="6" stroke={C[i]} strokeWidth="3" strokeDasharray={DASH[i]} />
      : <rect x="7" width="12" height="12" rx="2" fill={C[i]} />}</svg>{n}</span>))}</div>;
}

function Line({ v }) {
  const W = 600, H = 330, l = 44, r = 20, t = 14, b = 34;
  const x = (i) => l + (i * (W - l - r)) / (v.x.length - 1), y = (n) => H - b - (n / v.max) * (H - t - b);
  const ticks = []; for (let i = 0; i <= v.max; i += 10) ticks.push(i);
  return <figure className="chart"><figcaption>{v.title}</figcaption>
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${v.title}. ${v.series.map(([n, d]) => `${n}: ${d.map((q, i) => `${v.x[i]}, ${q}${v.unit}`).join('; ')}`).join('. ')}`}>
      {ticks.map((n) => <g key={n}><line x1={l} x2={W - r} y1={y(n)} y2={y(n)} stroke={RULE} /><text x={l - 8} y={y(n) + 4} textAnchor="end" fontSize="13" fill={SOFT}>{n}{v.unit}</text></g>)}
      {v.x.map((n, i) => <text key={n} x={x(i)} y={H - 10} textAnchor="middle" fontSize="13" fill={SOFT}>{n}</text>)}
      {v.series.map(([n, d], s) => <g key={n}><polyline fill="none" stroke={C[s]} strokeWidth="2.5" strokeDasharray={DASH[s]} points={d.map((q, i) => `${x(i)},${y(q)}`).join(' ')} />
        {d.map((q, i) => <circle key={i} cx={x(i)} cy={y(q)} r="4" fill={C[s]} stroke="#fff" strokeWidth="1.5" />)}</g>)}
    </svg><Legend names={v.series.map((s) => s[0])} dashed /></figure>;
}

function Bar({ v }) {
  const W = 600, H = 320, l = 44, r = 10, t = 20, b = 34, g = (W - l - r) / v.x.length, bw = 52;
  const y = (n) => H - b - (n / v.max) * (H - t - b);
  const ticks = [0, 1, 2, 3, 4].map((i) => (i * v.max) / 4);
  return <figure className="chart"><figcaption>{v.title}</figcaption>
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${v.title}. ${v.series.map(([n, d]) => `${n}: ${d.map((q, i) => `${v.x[i]} ${q}`).join(', ')}`).join('. ')}`}>
      {ticks.map((n) => <g key={n}><line x1={l} x2={W - r} y1={y(n)} y2={y(n)} stroke={RULE} /><text x={l - 8} y={y(n) + 4} textAnchor="end" fontSize="13" fill={SOFT}>{n}</text></g>)}
      {v.x.map((n, i) => <g key={n}><text x={l + g * (i + 0.5)} y={H - 10} textAnchor="middle" fontSize="14" fill={INK}>{n}</text>
        {v.series.map(([m, d], s) => { const x0 = l + g * (i + 0.5) - bw - 1 + s * (bw + 2), h = H - b - y(d[i]);
          return <g key={m}><path d={`M${x0},${H - b}v${-(h - 4)}q0,-4 4,-4h${bw - 8}q4,0 4,4v${h - 4}z`} fill={C[s]} /><text x={x0 + bw / 2} y={y(d[i]) - 6} textAnchor="middle" fontSize="13" fill={INK}>{d[i]}</text></g>; })}</g>)}
    </svg><Legend names={v.series.map((s) => s[0])} /></figure>;
}

function Pie({ v }) {
  return <figure className="chart"><figcaption>{v.title}</figcaption><div className="pies">{v.years.map((yr, k) => {
    let a = -Math.PI / 2; const R = 100;
    return <div key={yr}><h5>{yr}</h5><svg viewBox="-150 -135 300 270" role="img" aria-label={`${yr}: ${v.cats.map((c, i) => `${c} ${v.values[k][i]}%`).join(', ')}`}>
      {v.values[k].map((n, i) => { const e = a + (n / 100) * 2 * Math.PI, m = (a + e) / 2;
        const d = `M0,0L${R * Math.cos(a)},${R * Math.sin(a)}A${R},${R} 0 ${n > 50 ? 1 : 0} 1 ${R * Math.cos(e)},${R * Math.sin(e)}Z`; a = e;
        return <Fragment key={i}><path d={d} fill={C[i]} stroke="#fff" strokeWidth="2" /><text x={122 * Math.cos(m)} y={118 * Math.sin(m) + 5} textAnchor="middle" fontSize="16" fontWeight="600" fill={INK}>{n}%</text></Fragment>; })}
    </svg></div>; })}</div><Legend names={v.cats} /></figure>;
}

function DataTable({ v }) {
  return <figure className="chart"><figcaption>{v.title}</figcaption><div className="scroll"><table className="data"><thead><tr>{v.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
    <tbody>{v.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i ? <td key={i}>{c}</td> : <th key={i} scope="row">{c}</th>)}</tr>)}</tbody></table></div></figure>;
}

function Process({ v }) {
  // two rows of four, the second running right to left, so the cycle closes
  const pos = (i) => i < 4 ? [10 + i * 150, 14] : [10 + (7 - i) * 150, 196];
  return <figure className="chart"><figcaption>{v.title}</figcaption>
    <svg viewBox="0 0 600 310" role="img" aria-label={v.steps.map(([a, b], i) => `${i + 1}. ${a}: ${b}`).join('. ')}>
      <defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill={INK} /></marker></defs>
      {v.steps.map(([a, b], i) => { const [x, y] = pos(i); return <g key={a}><rect x={x} y={y} width="126" height="100" rx="6" fill="#f3f6fc" stroke={INK} />
        <text x={x + 10} y={y + 24} fontSize="14" fontWeight="700" fill={INK}>{i + 1}. {a}</text>
        <foreignObject x={x + 8} y={y + 32} width="112" height="66"><div xmlns="http://www.w3.org/1999/xhtml" style={{ fontSize: 12.5, lineHeight: 1.25, color: INK }}>{b}</div></foreignObject></g>; })}
      {[0, 1, 2].map((i) => <line key={i} x1={137 + i * 150} x2={158 + i * 150} y1="64" y2="64" stroke={INK} strokeWidth="1.8" markerEnd="url(#ar)" />)}
      <line x1="523" x2="523" y1="116" y2="193" stroke={INK} strokeWidth="1.8" markerEnd="url(#ar)" />
      {[0, 1, 2].map((i) => <line key={i} x1={459 - i * 150} x2={438 - i * 150} y1="246" y2="246" stroke={INK} strokeWidth="1.8" markerEnd="url(#ar)" />)}
      {v.loop && <><line x1="73" x2="73" y1="194" y2="117" stroke={INK} strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#ar)" /><text x="84" y="160" fontSize="13" fill={INK}>{v.loop}</text></>}
    </svg></figure>;
}

const T = ({ x, y, c, s = 13, a = 'middle', w }) => <text x={x} y={y} fontSize={s} textAnchor={a} fontWeight={w} fill={INK}>{c}</text>;
const Box = ({ x, y, w, h, c, f = '#fff', s = 12.5 }) => <g><rect x={x} y={y} width={w} height={h} fill={f} stroke={INK} />{[].concat(c).map((l, i, all) => <T key={i} x={x + w / 2} y={y + h / 2 + 4 + (i - (all.length - 1) / 2) * 14} c={l} s={s} />)}</g>;
const Trees = ({ at }) => at.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="8" fill="#9ccf9f" stroke="#3b7a45" /><line x1={x} x2={x} y1={y + 8} y2={y + 14} stroke="#3b7a45" strokeWidth="2" /></g>);
const North = ({ x, y }) => <g><path d={`M${x},${y}l7,20l-7,-5l-7,5z`} fill={INK} /><T x={x} y={y - 4} c="N" w="700" /></g>;

function VillageMap({ now }) {
  return <svg viewBox="0 0 400 340" role="img" aria-label={now
    ? 'Today: housing estate north-west, sports centre and car park south-west, railway station north-east, extended school and café on the east side, road bridge over the river, road continues south.'
    : '1990: farmland to the west of the main road, woodland north-east, houses, school and shop on the east side, footbridge over the river, road ends at the north bank.'}>
    <rect width="400" height="340" fill="#f6f8f1" stroke={INK} />
    <path d="M0,268 C100,256 160,276 220,266 S340,256 400,268 V296 C340,284 300,296 220,294 S100,284 0,296Z" fill="#bfdcf5" stroke="#6b9ecb" /><T x={325} y={283} c="River" />
    <rect x="190" y="0" width="20" height={now ? 340 : 256} fill="#c9ccd3" /><text x="204" y="150" fontSize="12" fill={INK} transform="rotate(-90 204 150)" textAnchor="middle">Main road</text>
    {now ? <>
      <rect x="184" y="258" width="32" height="44" fill="#8d93a1" stroke={INK} /><T x={222} y={318} c="Road bridge" a="start" />
      <rect x="16" y="26" width="158" height="112" fill="#f7e3cf" stroke={INK} />{[0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => <path key={`${i}${j}`} d={`M${30 + i * 36},${62 + j * 46}v-14l11,-9l11,9v14z`} fill="#e39b6b" stroke={INK} />))}<T x={95} y={132} c="Housing estate" />
      <Box x={16} y={158} w={92} h={80} c={['Sports', 'centre']} f="#dcd5f3" /><Box x={112} y={158} w={62} h={80} c={['Car', 'park']} f="#e6e8ee" />
      <Box x={272} y={20} w={110} h={44} c={['Railway station']} f="#f4d9e5" /><line x1="225" x2="400" y1="76" y2="76" stroke={INK} strokeWidth="5" strokeDasharray="3 5" />
      <Box x={228} y={170} w={104} h={56} c={['School', '(extended)']} f="#fff2bd" /><Box x={338} y={184} w={48} h={42} c="Café" />
    </> : <>
      <rect x="194" y="256" width="12" height="46" fill="#d8b48a" stroke={INK} /><T x={216} y={318} c="Footbridge" a="start" />
      <rect x="16" y="26" width="158" height="212" fill="#e8efc4" stroke="#9aa95c" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1="16" x2="174" y1={50 + i * 27} y2={50 + i * 27} stroke="#c4d08a" />)}<rect x="58" y="120" width="74" height="20" fill="#e8efc4" /><T x={95} y={135} c="Farmland" />
      <Trees at={[[285, 30], [310, 40], [335, 28], [360, 42], [380, 28], [298, 58], [325, 66], [352, 68], [376, 62]]} /><T x={332} y={98} c="Woodland" />
      <Box x={232} y={176} w={64} h={46} c="School" f="#fff2bd" /><Box x={338} y={184} w={48} h={42} c="Shop" />
    </>}
    {[[232, 118], [268, 126], [306, 116], [345, 130]].map(([x, y], i) => <path key={i} d={`M${x},${y + 24}v-14l11,-9l11,9v14z`} fill="#e39b6b" stroke={INK} />)}<T x={300} y={166} c="Houses" s={12} />
    <North x={16 + 360} y={310} />
  </svg>;
}

const L = ({ x, y, c }) => <g><circle cx={x} cy={y} r="14" fill="#fff" stroke={INK} strokeWidth="1.8" /><T x={x} y={y + 5} c={c} s={15} w="700" /></g>;

export function ReserveMap() {
  return <svg viewBox="0 0 600 400" role="img" aria-label="Map of Wren Hill Reserve with letters A to H. The main path runs north from the entrance to a crossroads and on to the northern boundary. A lake lies north of the western path. The visitor centre is on the right just inside the entrance.">
    <rect x="1" y="1" width="598" height="398" fill="#eef6e6" stroke={INK} strokeWidth="2" strokeDasharray="8 5" />
    <rect x="291" y="22" width="18" height="378" fill="#e2cfae" /><rect x="40" y="191" width="522" height="18" fill="#e2cfae" />
    <ellipse cx="150" cy="105" rx="105" ry="52" fill="#bfdcf5" stroke="#6b9ecb" /><T x={150} y={108} c="Lake" s={15} />
    <Trees at={[[400, 60], [430, 45], [462, 62], [495, 48], [525, 66], [415, 90], [510, 96], [545, 100], [380, 92], [420, 300], [455, 285], [490, 305], [525, 288], [470, 325], [120, 300], [90, 320], [60, 295], [150, 325]]} />
    <Box x={322} y={332} w={112} h={34} c="Visitor centre" /><T x={300} y={394} c="Main entrance" s={14} w="700" />
    <L x={262} y={349} c="A" /><L x={72} y={230} c="B" /><L x={150} y={172} c="C" /><L x={268} y={52} c="D" /><L x={334} y={168} c="E" /><L x={334} y={232} c="F" /><L x={538} y={168} c="G" /><L x={462} y={104} c="H" />
    <North x={575} y={350} />
  </svg>;
}

export function MuseumPlan() {
  const top = ['A', 'B', 'C', 'D'], bot = [null, 'E', 'F', 'G'];
  return <svg viewBox="0 0 620 330" role="img" aria-label="Plan of the museum. The entrance is at the west end of a corridor. Four rooms, A to D, are on the north side. Reception, E, F and G are on the south side. H is beyond double doors at the east end.">
    <rect x="60" y="20" width="420" height="290" fill="#fff" stroke={INK} strokeWidth="2" />
    <rect x="60" y="135" width="420" height="60" fill="#eceff6" /><T x={270} y={170} c="Corridor" />
    {top.map((c, i) => <g key={c}><rect x={60 + i * 105} y="20" width="105" height="115" fill="#fff" stroke={INK} /><rect x={98 + i * 105} y="132" width="28" height="6" fill="#eceff6" /><L x={112 + i * 105} y={76} c={c} /></g>)}
    {bot.map((c, i) => <g key={i}><rect x={60 + i * 105} y="195" width="105" height="115" fill="#fff" stroke={INK} /><rect x={98 + i * 105} y="192" width="28" height="6" fill="#eceff6" />{c ? <L x={112 + i * 105} y={254} c={c} /> : <T x={112} y={258} c="Reception" />}</g>)}
    <rect x="480" y="95" width="125" height="140" rx="6" fill="#fff" stroke={INK} strokeWidth="2" /><rect x="476" y="146" width="8" height="38" fill="#eceff6" /><L x={543} y={165} c="H" />
    <rect x="56" y="146" width="8" height="38" fill="#eceff6" /><path d="M6,165h40m-9,-7l9,7l-9,7" stroke={INK} strokeWidth="2" fill="none" /><T x={28} y={200} c="West" /><T x={28} y={215} c="entrance" />
  </svg>;
}

export function EastgateDiagram() {
  const n = (x, y, c) => <g><circle cx={x} cy={y} r="13" fill="#ffe94a" stroke={INK} /><T x={x} y={y + 5} c={c} w="700" /></g>;
  return <svg viewBox="0 0 560 390" role="img" aria-label="Cross-section of a building. Cold air enters at the base (19), passes under the floor (20), enters the office near the floor (21), warm air leaves at the top of the room (22), rises up a shaft and leaves by the roof (23).">
    <defs><marker id="cb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#257de0" /></marker><marker id="cr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#c2301c" /></marker></defs>
    <rect x="110" y="70" width="330" height="280" fill="#fff" stroke={INK} strokeWidth="2" />
    <rect x="360" y="70" width="44" height="225" fill="#fbeae7" stroke={INK} /><rect x="352" y="22" width="60" height="50" fill="#e6e8ee" stroke={INK} />
    <rect x="110" y="282" width="250" height="26" fill="#cfd4de" stroke={INK} /><rect x="110" y="308" width="330" height="42" fill="#e5effb" stroke={INK} />
    <circle cx="140" cy="329" r="14" fill="none" stroke={INK} strokeWidth="2" /><path d="M140,329l0,-12M140,329l11,6M140,329l-11,6" stroke={INK} strokeWidth="3" />
    <path d="M30,329H118" stroke="#257de0" strokeWidth="3" markerEnd="url(#cb)" /><path d="M160,329H232V270" stroke="#257de0" strokeWidth="3" fill="none" markerEnd="url(#cb)" />
    <rect x="220" y="278" width="24" height="6" fill="#257de0" />
    <path d="M262,240C290,190 300,150 318,102H356" stroke="#c2301c" strokeWidth="3" fill="none" markerEnd="url(#cr)" />
    <path d="M382,280V34" stroke="#c2301c" strokeWidth="3" /><path d="M382,40V6" stroke="#c2301c" strokeWidth="3" markerEnd="url(#cr)" />
    <T x={210} y={180} c="Office" s={16} /><T x={60} y={350} c="cold air" />
    {n(140, 372, '19')}<line x1="140" x2="140" y1="359" y2="344" stroke={INK} />
    {n(80, 266, '20')}<line x1="92" x2="124" y1="272" y2="292" stroke={INK} />
    {n(180, 246, '21')}<line x1="191" x2="222" y1="254" y2="278" stroke={INK} />
    {n(300, 88, '22')}<line x1="313" x2="352" y1="90" y2="98" stroke={INK} />
    {n(470, 46, '23')}<line x1="457" x2="414" y1="46" y2="46" stroke={INK} /><T x={346} y={204} c="shaft" a="end" /><line x1="349" x2="360" y1="200" y2="200" stroke={INK} />
  </svg>;
}

export const MAPS = { reserve: ReserveMap, museum: MuseumPlan };

export default function Visual({ v }) {
  if (v.kind === 'line') return <Line v={v} />;
  if (v.kind === 'bar') return <Bar v={v} />;
  if (v.kind === 'pie') return <Pie v={v} />;
  if (v.kind === 'table') return <DataTable v={v} />;
  if (v.kind === 'process') return <Process v={v} />;
  if (v.kind === 'multi') return v.items.map((x, i) => <Visual key={i} v={x} />);
  return <figure className="chart"><figcaption>{v.title}</figcaption><div className="maps"><div><h5>1990</h5><VillageMap /></div><div><h5>Today</h5><VillageMap now /></div></div></figure>;
}
