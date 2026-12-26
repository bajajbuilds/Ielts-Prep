import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import BandLine from '../components/BandLine.jsx';

export default function Home() {
  useEffect(() => { document.title = 'IELTS Prep: practise for the scores teachers need'; }, []);
  return <main><section className="wrap hero"><h1><span>Listening <mark>8</mark></span> <span>Reading <mark>7</mark></span> <span>Writing <mark>7</mark></span> <span>Speaking <mark>8</mark></span></h1>
    <p className="lead">These are the IELTS Academic scores you need to teach in Victoria. Each one has to be met on its own. Practise with full exam papers, see your band, and learn how every question type works.</p>
    <div className="row"><Link className="btn" to="/practice">Start practising</Link><Link className="btn ghost" to="/learn">Learn the techniques</Link></div></section>
    <section className="wrap"><h2>Where you are now</h2><p>The highlighted part of each line is where you need to be. Your latest result appears on it after each full paper.</p><BandLine /></section>
    <section className="band-alt"><div className="wrap two-col"><div><h2>Practise like the real test</h2><p>The test screen has a countdown, question numbers along the bottom, flags, and highlighting in the passage. Recordings play once in exam mode.</p>
      <ul className="plain"><li><Link to="/practice/listening">3 Listening papers</Link>, with recordings and transcripts</li><li><Link to="/practice/reading">3 Reading papers</Link>, covering every question type</li><li><Link to="/practice/writing">6 Writing papers</Link>, with model answers</li><li><Link to="/practice/speaking">6 Speaking tests</Link>, with a spoken examiner</li></ul></div>
      <div><h2>Learn how to answer</h2><p>Each skill has its own guide: what the question tests, the steps to follow, the traps, and a worked example you can try.</p>
      <ul className="plain"><li><Link to="/learn/listening">Listening tips</Link></li><li><Link to="/learn/reading">Reading tips</Link></li><li><Link to="/learn/writing">Writing tips</Link></li><li><Link to="/learn/speaking">Speaking tips</Link></li></ul></div></div></section>
    <section className="wrap"><h2>A good way to begin</h2><ol className="begin"><li><b>Find your level.</b> Do one paper in each skill in exam mode. It takes about three hours, and you can spread it over a few days.</li><li><b>Work on the gaps.</b> Your results show your weakest question types. Read that section of the guide, then practise just those parts.</li><li><b>Test again.</b> Do a new paper in exam mode each week. Book the test when you have met the target twice in a row in every skill.</li></ol>
      <p>Before you book, check <Link to="/scores">which tests VIT accepts</Link>. IELTS Online is not one of them.</p></section></main>;
}
