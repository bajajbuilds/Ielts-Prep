// Approximate conversion. IELTS publishes only average marks for bands 5–8; the steps between are the commonly used ones.
const L = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 1]];
const R = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 1]];
export const bandTable = { listening: L, reading: R };
export const toBand = (kind, raw) => (bandTable[kind].find(([m]) => raw >= m) || [0, 0])[1];

// The Victorian Institute of Teaching requirement, shown on the Scores page and offered as a target.
export const VIT = { listening: 8, reading: 7, writing: 7, speaking: 8 };
export const MODULES = ['listening', 'reading', 'writing', 'speaking'];
export const NAME = { listening: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking' };

export function normalise(s) {
  return String(s ?? '').toLowerCase().replace(/[’']/g, '').replace(/[$£€%]/g, '').replace(/(\d),(\d{3})/g, '$1$2')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(the|a|an) (?=.)/, '');
}

const multiFor = (part, n) => part.groups.find((g) => g.t === 'multi' && n >= g.n[0] && n <= g.n[1]);

export function isCorrect(part, n, answers) {
  const given = answers[n]; if (!given) return false;
  const g = multiFor(part, n);
  if (g) {
    const all = []; for (let i = g.n[0]; i <= g.n[1]; i++) all.push(part.key[i][0]);
    return all.includes(given);
  }
  return part.key[n][0].split('|').some((a) => normalise(a) === normalise(given));
}

export function mark(test, answers, partIndexes) {
  let score = 0, total = 0; const byKind = {};
  test.parts.forEach((p, i) => {
    if (partIndexes && !partIndexes.includes(i)) return;
    p.groups.forEach((g) => {
      const k = (byKind[g.kind] ||= { right: 0, total: 0 });
      for (let n = g.n[0]; n <= g.n[1]; n++) { total++; k.total++; if (isCorrect(p, n, answers)) { score++; k.right++; } }
    });
  });
  return { score, total, byKind };
}

/** The fewest correct answers that usually give this band. */
export const rawFor = (kind, band) => bandTable[kind].filter(([, b]) => b >= band).at(-1)[0];
export const downHalf = (x) => Math.floor(x * 2 + 1e-9) / 2;
export const overall = (bands) => Math.floor((bands.reduce((a, b) => a + b, 0) / bands.length) * 2 + 0.5) / 2;
export const fmt = (b) => (b == null ? '–' : b.toFixed(1));
