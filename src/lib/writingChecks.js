const words = (s) => s.toLowerCase().match(/[a-z]+(?:['’-][a-z]+)*|\d[\d.,:%]*/g) || [];
export const countWords = (s) => (s.trim().match(/\S+/g) || []).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const STOP = new Set('the a an and or but of to in on at for with by from as is are was were be been being it its this that these those they them their there he she his her we our you your i my not no have has had do does did will would can could should may might more most than which who whom what when where while if because so such also into about over between both one two all some any many much other another people'.split(' '));

export function check(text, task, prompt) {
  const out = [], n = countWords(text), min = task === 1 ? 150 : 250, max = task === 1 ? 230 : 360;
  const add = (ok, label, detail) => out.push({ ok, label, detail });
  add(n >= min && n <= max, `${n} words`, n < min ? `At least ${min} are needed. You are ${min - n} short, and this limits your score.` : n > max ? 'More than you need. Extra words take time and add mistakes.' : 'A good length for this task.');
  const paras = text.split(/\n\s*\n|\n/).map((p) => p.trim()).filter(Boolean);
  add(paras.length >= (task === 1 ? 3 : 4) && paras.length <= 6, `${paras.length} ${paras.length === 1 ? 'paragraph' : 'paragraphs'}`, task === 1 ? 'Aim for an introduction, an overview and two detail paragraphs.' : 'Aim for an introduction, two or three body paragraphs and a conclusion.');
  if (task === 1) { const o = /\b(overall|in general|generally speaking|it is clear that|it is noticeable that|the most (noticeable|striking|obvious|significant))\b/i.test(text); add(o, o ? 'Overview found' : 'No overview found', o ? 'Check that it gives the main patterns without figures.' : 'Add a short paragraph that begins with "Overall" and gives the two biggest patterns.'); }
  else { const o = /\b(i (?:\w+ ){0,2}(believe|think|agree|disagree|consider|regard|feel|support)|in my (opinion|view)|my (own )?view|this essay will argue)\b/i.test(text); add(o, o ? 'Your position is stated' : 'No clear position found', o ? 'Check that it is the same in the introduction and the conclusion.' : 'Say what you think in the introduction, for example "I largely agree that...".'); }
  const w = words(text), pw = words(prompt), grams = new Set(); for (let i = 0; i + 5 <= pw.length; i++) grams.add(pw.slice(i, i + 5).join(' '));
  let copied = 0; for (let i = 0; i + 5 <= w.length; i++) if (grams.has(w.slice(i, i + 5).join(' '))) copied++;
  add(copied === 0, copied ? 'Wording copied from the question' : 'Nothing copied from the question', copied ? 'Five or more words in a row match the question. Put them in your own words.' : 'Good. Copied wording earns no credit.');
  const con = text.match(/\b(\w+n['’]t|it['’]s|i['’]m|they['’]re|we['’]re|you['’]re|that['’]s|there['’]s|i['’]ve|we['’]ve)\b/gi) || [];
  add(!con.length, con.length ? `Contractions: ${[...new Set(con.map((c) => c.toLowerCase()))].slice(0, 5).join(', ')}` : 'No contractions', con.length ? 'Write the full form in the exam: "do not", "it is".' : 'The style is right for the exam.');
  const inf = text.match(/\b(kids|stuff|gonna|wanna|a lot of|lots of|loads of|big deal|nowadays|in this day and age|hot topic|double-edged sword|pros and cons)\b/gi) || [];
  if (inf.length) add(false, `Informal or overused: ${[...new Set(inf.map((c) => c.toLowerCase()))].join(', ')}`, 'Try something more exact, such as "children", "many", "a great deal of", "today".');
  const sents = text.split(/(?<=[.?!])\s+/).filter((s) => words(s).length > 1), mech = sents.filter((s) => /^(firstly|secondly|thirdly|moreover|furthermore|in addition|additionally|besides|however|therefore|consequently|to conclude|last but not least)\b/i.test(s.trim())).length;
  if (sents.length > 3) add(mech / sents.length < 0.3, `${mech} of ${sents.length} sentences start with a linking word`, mech / sents.length < 0.3 ? 'This is a natural amount.' : 'This sounds mechanical, which is typical of band 6. Link some ideas by meaning.');
  const avg = sents.length ? Math.round(w.length / sents.length) : 0;
  if (sents.length > 2) add(avg >= 12 && avg <= 27, `${avg} words per sentence on average`, avg < 12 ? 'Join some short sentences with "because", "although" or "which".' : avg > 27 ? 'Very long sentences hide mistakes. Split some of them.' : 'A good balance.');
  const freq = {}; w.forEach((x) => { if (x.length > 3 && !STOP.has(x) && !pw.includes(x)) freq[x] = (freq[x] || 0) + 1; });
  const rep = Object.entries(freq).filter(([, c]) => c >= 5).sort((a, b) => b[1] - a[1]).slice(0, 4);
  if (rep.length) add(false, `Repeated often: ${rep.map(([x, c]) => `${x} (${c})`).join(', ')}`, 'Look for places to rephrase, or to use "this", "they" or "such".');
  return out;
}

/** only: 1 or 2 when just one task was written. */
export function markingPrompt(set, a1, a2, target, only) {
  const d = (v) => v.kind === 'multi' ? v.items.map(d).join('\n') : v.kind === 'table' ? `${v.title}\n${[v.head, ...v.rows].map((r) => r.join(' | ')).join('\n')}` : v.kind === 'pie' ? v.years.map((y, i) => `${y}: ${v.cats.map((c, k) => `${c} ${v.values[i][k]}%`).join(', ')}`).join('\n') : v.kind === 'process' ? v.steps.map((s, i) => `${i + 1}. ${s.join(': ')}`).join('\n') + (v.loop ? `\nLoop: ${v.loop}` : '') : v.kind === 'maps' ? '1990: farmland west of the main road; woodland in the north-east; houses, a school and a shop on the east side; the road ends at the north bank of the river in the south; footbridge. Today: housing estate in the north-west; sports centre and car park in the south-west; railway station in the north-east; school extended; shop now a café; road bridge, and the road continues south.' : v.series.map(([n, x]) => `${n}: ${x.map((q, i) => `${v.x[i]} = ${q}${v.unit}`).join(', ')}`).join('\n');
  const task1 = `TASK 1 QUESTION
${set.task1.prompt} Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (At least 150 words)
DATA
${d(set.task1.visual)}

MY TASK 1 ANSWER
${a1 || '(not attempted)'}`;
  const task2 = `TASK 2 QUESTION
${set.task2.prompt} ${set.task2.question} (At least 250 words)

MY TASK 2 ANSWER
${a2 || '(not attempted)'}`;
  return `You are an experienced IELTS Academic Writing examiner. Mark ${only ? 'the answer' : 'the two answers'} below strictly, using the public IELTS Writing band descriptors.

For each task give a band (whole numbers 0-9) for each of the four criteria, with evidence quoted from my text. Then give the task band${only ? '' : ' and the overall Writing band (Task 2 counts double)'}. My target is ${target.toFixed(1)}. Do not be generous.
Then list: (1) every grammar, spelling and word-choice error with a correction, (2) the three changes that would raise my score most, (3) my weakest paragraph rewritten at band 8, keeping my ideas.

${only === 1 ? task1 : only === 2 ? task2 : `${task1}

${task2}`}`;
}
