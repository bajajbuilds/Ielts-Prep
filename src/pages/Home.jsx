import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import BandLine from '../components/BandLine.jsx';
import { Tasks, useDone } from '../components/Day.jsx';
import { daysBetween, makePlan } from '../lib/plan.js';
import { useProfile } from '../lib/profile.js';
import { today } from '../lib/today.js';

function Mine({ p }) {
  const [is, toggle] = useDone(), now = today(), day = useMemo(() => makePlan(p).days.find((d) => d.date === now), [p, now]), left = p.exam ? daysBetween(now, p.exam) : 0;
  return <section className="wrap hero mine"><h1>Hello {p.name}{left > 0 && <>, <mark>{left} {left === 1 ? 'day' : 'days'}</mark> to go</>}</h1>
    {day ? <div className="todaybox"><h2>Today</h2><Tasks {...{ day, is, toggle }} /></div> : <p className="lead">Your plan has ended. <Link to="/plan">Make the next one</Link> from your latest results.</p>}
    <div className="row"><Link className="btn" to="/plan">See my whole plan</Link><Link className="btn ghost" to="/practice">Take a random exam</Link></div></section>;
}

export default function Home() {
  const p = useProfile();
  useEffect(() => { document.title = 'IELTS Prep: a different practice exam every time'; }, []);
  return <main>{p ? <Mine key={p.seed} p={p} /> : <section className="wrap hero"><h1>A <mark>different</mark> IELTS exam every time you practise</h1>
    <p className="lead">Hard, realistic IELTS Academic exams in all four skills, with your band at the end. Tell us your exam date and the score you need, and get a day-by-day plan.</p>
    <div className="row"><Link className="btn big" to="/start">Make my study plan</Link><Link className="btn ghost big" to="/practice">Take an exam now</Link></div></section>}
    <section className="wrap"><h2>Where you are now</h2><p>The highlighted part of each line is where you {p ? 'need' : 'want'} to be. Your latest result appears on it after each full exam.</p><BandLine /></section>
    <section className="band-alt"><div className="wrap two-col"><div><h2>Practise like the real test</h2><p>The screen has a countdown, question numbers along the bottom, flags, and highlighting in the passage. Recordings play once in exam mode.</p>
      <ul className="plain"><li><Link to="/practice/listening">Listening</Link>, with recordings and transcripts</li><li><Link to="/practice/reading">Reading</Link>, with a reason for every answer</li><li><Link to="/practice/writing">Writing</Link>, with sample answers and checks</li><li><Link to="/practice/speaking">Speaking</Link>, with a spoken examiner</li></ul></div>
      <div><h2>Learn how to answer</h2><p>For every question type: the trick, what to do with each question, and the words that give the answer away.</p>
      <ul className="plain"><li><Link to="/learn">Tricks for every question type</Link></li><li><Link to="/learn/writing/templates">Writing templates</Link></li><li><Link to="/learn/writing/samples">Sample Writing answers</Link></li><li><Link to="/learn/speaking/templates">Speaking templates and sample answers</Link></li></ul></div></div></section></main>;
}
