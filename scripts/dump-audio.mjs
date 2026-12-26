// Turns the listening scripts and speaking prompts into a job list for make_audio.py.
import { writeFileSync, existsSync } from 'node:fs';
const N = 'bf_emma', P = ['One', 'Two', 'Three', 'Four'];
const jobs = [];
const say = (r) => { const [a, b] = r.split('-'); return `questions ${a} to ${b}`; };
if (process.argv[2] !== 'speaking') for (const i of [1, 2, 3, 4, 5, 6]) {
  const t = (await import(`../src/content/listening/l${i}.js`)).default;
  t.parts.forEach((p, pi) => {
    const nar = (text, gap = 0.8) => ({ text, voice: N, speed: 0.95, gap });
    const seg = [nar(`Part ${P[pi]}.`), nar(`You will hear ${p.scene}.`), nar(`First, you have some time to look at ${say(p.first)}.`), { silence: pi === 3 ? 40 : 25 }, nar(`Now listen carefully, and answer ${say(p.first)}.`, 1.5)];
    for (const line of p.script.split('\n')) {
      if (line[0] === '@') { const r = line.slice(1); seg.push({ silence: 1 }, nar(`Before you hear the rest, you have some time to look at ${say(r)}.`), { silence: 25 }, nar(`Now listen, and answer ${say(r)}.`, 1.5)); continue; }
      const m = line.match(/^(\w): (.*)$/); if (!m || !p.voices[m[1]]) throw new Error('bad line ' + line);
      // one segment per two sentences keeps the voice natural in long monologues
      const s = m[2].match(/[^.?!]+[.?!]+\s*/g) || [m[2]];
      for (let x = 0; x < s.length; x += 3) seg.push({ text: s.slice(x, x + 3).join('').trim(), voice: p.voices[m[1]], speed: 0.98, gap: x + 3 >= s.length ? (pi === 3 ? 0.9 : 0.4) : 0.3 });
    }
    seg.push({ silence: 1 }, nar(`That is the end of Part ${P[pi]}. You now have half a minute to check your answers.`), { silence: 25 });
    jobs.push({ file: `listening/${t.id}-${pi + 1}.mp3`, segments: seg });
  });
}
if (existsSync(new URL('../src/content/speaking.js', import.meta.url)) && process.argv[2] !== 'listening') {
  const sets = [...(await import('../src/content/speaking.js')).default, ...(await import('../src/content/speaking2.js')).default];
  for (const s of sets) {
    const q = (f, text, voice = s.voice, speed = 0.98) => jobs.push({ file: `speaking/${s.id}-${f}.mp3`, segments: [{ text, voice, speed, gap: 0.2 }] });
    let i = 0; for (const t of s.part1) for (const x of t.qs) q(`q${++i}`, x);
    q('card', `Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. Before you talk, you'll have one minute to think about what you're going to say. You can make some notes if you wish.`);
    q('go', `All right? Remember, you have one to two minutes for this, so don't worry if I stop you. Please start speaking now.`);
    s.part3.forEach((x, n) => q(`d${n + 1}`, x));
    q('model', s.model2, s.modelVoice, 1);
  }
}
writeFileSync(process.argv[3] || '/tmp/tts/jobs.json', JSON.stringify(jobs));
console.log(jobs.length, 'files');
