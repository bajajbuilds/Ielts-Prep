import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import BandLine from '../components/BandLine.jsx';
import { Tasks, useDone } from '../components/Day.jsx';
import People from '../components/People.jsx';
import { daysBetween, makePlan } from '../lib/plan.js';
import { person, useProfile } from '../lib/profile.js';
import { today } from '../lib/today.js';

function Mine({ p }) {
  const [is, toggle] = useDone(), now = today(), day = useMemo(() => makePlan(p).days.find((d) => d.date === now), [p, now]), left = p.exam ? daysBetween(now, p.exam) : 0;
  return <section className="wrap mine"><People /><div className="todaybox"><h2>{p.name}: today{left > 0 && <small>{left} {left === 1 ? 'day' : 'days'} to the exam</small>}</h2>
    {day ? <Tasks {...{ day, is, toggle }} /> : <p>This plan has ended. <Link to="/plan">Make the next one</Link> from the latest results.</p>}</div>
    <p><Link to="/plan">See the whole plan</Link></p></section>;
}

export default function Home() {
  const p = useProfile();
  useEffect(() => { document.title = 'IELTS Prep: practice exams, tips and a study plan'; }, []);
  return <main><section className="wrap hero"><h1>Prepare for IELTS with a <mark>different</mark> exam every time</h1>
    <p className="lead">For anyone taking IELTS Academic, whether for university, work or a visa. Practise all four skills with hard, realistic exams, see your band, and follow a plan built around your exam date and the score you need.</p>
    <div className="row"><Link className="btn big" to={p ? '/plan' : '/start'}>{p ? 'Open my plan' : 'Make my study plan'}</Link><Link className="btn ghost big" to="/practice">Take an exam now</Link></div><p><Link to="/app">Get it as an app on your phone or computer</Link></p></section>
    {p && <Mine key={`${person()}${p.seed}`} p={p} />}
    <section className="wrap"><h2>Where you are now</h2><p>The highlighted part of each line is your target. Your latest result appears on it after each full exam.</p><BandLine /></section>
    <section className="band-alt"><div className="wrap two-col"><div><h2>Practise like the real test</h2><p>The screen has a countdown, question numbers along the bottom, flags, and highlighting in the passage. Recordings play once in exam mode.</p>
      <ul className="plain"><li><Link to="/practice/listening">Listening</Link>, with recordings and transcripts</li><li><Link to="/practice/reading">Reading</Link>, with a reason for every answer</li><li><Link to="/practice/writing">Writing</Link>, with sample answers and checks</li><li><Link to="/practice/speaking">Speaking</Link>, with a spoken examiner</li></ul></div>
      <div><h2>Learn how to answer</h2><p>For every question type: the trick, what to do with each question, and the words that give the answer away.</p>
      <ul className="plain"><li><Link to="/learn">Tricks for every question type</Link></li><li><Link to="/learn/writing/templates">Writing templates</Link></li><li><Link to="/learn/writing/samples">Sample Writing answers</Link></li><li><Link to="/learn/speaking/templates">Speaking templates and sample answers</Link></li></ul></div></div></section></main>;
}
