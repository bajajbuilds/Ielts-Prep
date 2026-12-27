import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import BandLine from '../components/BandLine.jsx';
import { Tasks, useDone } from '../components/Day.jsx';
import People from '../components/People.jsx';
import { PeriodChart, ResultList, SkillCharts } from '../components/Charts.jsx';
import { Unfinished } from '../components/Unfinished.jsx';
import { daysBetween, makePlan } from '../lib/plan.js';
import { person, targetOf, useProfile } from '../lib/profile.js';
import { drafts } from '../lib/store.js';
import { MODS, sentences } from '../lib/summary.js';
import { useAttempts } from '../lib/useAttempts.js';
import { today } from '../lib/today.js';

function Today({ p }) {
  const [is, toggle] = useDone(), now = today(), plan = useMemo(() => makePlan(p).days, [p]), day = plan.find((d) => d.date === now), left = p.exam ? daysBetween(now, p.exam) : 0, all = plan.flatMap((d) => d.tasks).filter((t) => t.to);
  return <div className="todaybox"><h2>Today{left > 0 && <small>{left} {left === 1 ? 'day' : 'days'} to the exam</small>}</h2>
    {day ? <Tasks {...{ day, is, toggle }} /> : <p>This plan has ended. <Link to="/plan">Make the next one</Link> from the latest results.</p>}
    <p>{all.filter(is).length} of {all.length} tasks in the plan are done. <Link to="/plan">See the whole plan</Link></p></div>;
}

/** What somebody who has already started sees first: everything in a nutshell. */
function Summary({ p }) {
  const list = useAttempts();
  return <main className="wrap"><People /><h1>{p ? `${p.name}, here is where you are` : 'Here is where you are'}</h1>
    <ul className="told-now">{sentences(list, Object.fromEntries(MODS.map((m) => [m, targetOf(m)]))).map((t) => <li key={t}>{t}</li>)}</ul>
    <div className="row"><Link className="btn" to="/practice">Take an exam</Link>{!p && <Link className="btn ghost" to="/start">Make my study plan</Link>}</div>
    <Unfinished />
    {p && <Today p={p} />}
    <h2>Your four skills</h2><p>Each point is a full exam. The highlighted zone is your target.</p><SkillCharts list={list} />
    <PeriodChart list={list} />
    {list.length > 0 && <><h2>Latest results</h2><ResultList list={list.slice(0, 5)} /><p><Link to="/progress">See all {list.length} results</Link></p></>}
  </main>;
}

export default function Home() {
  const p = useProfile(), started = useAttempts().length > 0 || drafts().length > 0;
  useEffect(() => { document.title = 'IELTS Prep: practice exams, tips and a study plan'; }, []);
  return p || started ? <Summary key={`${person()}${p?.seed}`} p={p} /> : <Welcome />;
}

function Welcome() {
  return <main><section className="wrap hero"><h1>Prepare for IELTS with a <mark>different</mark> exam every time</h1>
    <p className="lead">For anyone taking IELTS Academic, whether for university, work or a visa. Practise all four skills with hard, realistic exams, see your band, and follow a plan built around your exam date and the score you need.</p>
    <div className="row"><Link className="btn big" to="/start">Make my study plan</Link><Link className="btn ghost big" to="/practice">Take an exam now</Link></div><p><Link to="/app">Get it as an app on your phone or computer</Link></p></section>
    <section className="wrap"><h2>See yourself improve</h2><p>The highlighted part of each line is your target. Every test you finish is saved, and this page then shows how each skill is moving, day by day and week by week. You can pause any test and finish it later.</p><BandLine /></section>
    <section className="band-alt"><div className="wrap two-col"><div><h2>Practise like the real test</h2><p>The screen has a countdown, question numbers along the bottom, flags, and highlighting in the passage. Recordings play once in exam mode.</p>
      <ul className="plain"><li><Link to="/practice/listening">Listening</Link>, with recordings and transcripts</li><li><Link to="/practice/reading">Reading</Link>, with a reason for every answer</li><li><Link to="/practice/writing">Writing</Link>, with sample answers and checks</li><li><Link to="/practice/speaking">Speaking</Link>, with a spoken examiner</li></ul></div>
      <div><h2>Learn how to answer</h2><p>For every question type: the trick, what to do with each question, and the words that give the answer away.</p>
      <ul className="plain"><li><Link to="/learn">Tricks for every question type</Link></li><li><Link to="/learn/writing/templates">Writing templates</Link></li><li><Link to="/learn/writing/samples">Sample Writing answers</Link></li><li><Link to="/learn/speaking/templates">Speaking templates and sample answers</Link></li></ul></div></div></section></main>;
}
