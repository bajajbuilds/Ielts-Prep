// Papers load on demand so the home page stays small.
import { parseId, partsOf, pickMix } from './mix.js';
import { seenParts, weakKinds } from './store.js';
import { profile } from './profile.js';
import { isHard } from './plan.js';

const files = { listening: import.meta.glob('../content/listening/l*.js'), reading: import.meta.glob('../content/reading/r*.js') };
const one = async (kind, id) => (await files[kind][`../content/${kind}/${kind[0]}${id}.js`]()).default;

export async function loadPaper(kind, raw) {
  const ids = parseId(kind, raw), papers = await Promise.all(ids.map((id) => one(kind, id)));
  return { id: ids.join('-'), title: `${kind === 'listening' ? 'Listening' : 'Reading'} exam`, topics: partsOf(kind, raw).map((p) => p.title).join('. '), parts: papers.map((p, i) => ({ ...p.parts[i], src: `/audio/listening/${p.id}-${i + 1}.mp3` })) };
}

const LAST = 'ielts-prep:last:';
export function randomExam(kind) {
  let avoid; try { avoid = sessionStorage.getItem(LAST + kind); } catch { /* ignore */ }
  const id = pickMix(kind, { seen: seenParts(kind), hard: isHard(profile(), kind), weak: weakKinds(kind), avoid });
  try { sessionStorage.setItem(LAST + kind, id); } catch { /* ignore */ }
  return id;
}
