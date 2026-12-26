// Finds the guide section, the fast routine and the answer template that belong to a question.
import learn from '../content/learn.js';
import tricks from '../content/tricks.js';
import { WRITING_TEMPLATES } from '../content/templates.js';

export function tipFor(module, kind) {
  const t = learn[module].types.find((x) => x.kinds.includes(kind));
  return t ? { ...tricks[module][t.id], id: t.id, name: t.name, to: `/learn/${module}#${t.id}` } : null;
}
export const templateFor = (task, id) => WRITING_TEMPLATES.find((t) => t.samples[task]?.includes(id));
