import { lazy, Suspense, useEffect } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Home from './pages/Home.jsx';
import { ModulePage, NewExam, Practice } from './pages/Practice.jsx';
import Scores from './pages/Scores.jsx';
import Result from './pages/Result.jsx';
import Progress from './pages/Progress.jsx';
import NotFound from './pages/NotFound.jsx';

const page = (load, name = 'default') => lazy(() => load().then((m) => ({ default: m[name] })));
const PaperExam = page(() => import('./pages/PaperExam.jsx'));
const WritingExam = page(() => import('./pages/WritingExam.jsx'));
const SpeakingExam = page(() => import('./pages/SpeakingExam.jsx'));
const Learn = page(() => import('./pages/Learn.jsx'));
const LearnModule = page(() => import('./pages/LearnModule.jsx'));
const Start = page(() => import('./pages/Start.jsx'));
const Plan = page(() => import('./pages/Plan.jsx'));
const GetApp = page(() => import('./pages/GetApp.jsx'));
const templates = () => import('./pages/Templates.jsx');
const WritingTemplates = page(templates, 'WritingTemplates'), WritingSamples = page(templates, 'WritingSamples'), SpeakingTemplates = page(templates, 'SpeakingTemplates');

function Layout() {
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="site"><Link to="/" className="brand">IELTS Prep</Link><nav aria-label="Main"><NavLink to="/" end>Home</NavLink><NavLink to="/practice">Practise</NavLink><NavLink to="/learn">Learn</NavLink><NavLink to="/plan">My plan</NavLink><NavLink to="/progress">Results</NavLink><NavLink to="/scores">Scores</NavLink></nav></header>
    <div id="main"><Suspense fallback={<p className="loading">Loading…</p>}><Outlet /></Suspense></div>
    <footer className="site"><p><Link to="/app">Get the app</Link></p><p>This site covers IELTS Academic. All practice exams, sample answers and explanations are original and were written for this site to match the published format. Researchers quoted in some reading passages are invented. Bands are estimates.</p><p>This is an independent study site. It is not connected with or approved by IELTS, the British Council, IDP or Cambridge.</p></footer></>;
}

function Exam({ m }) {
  const { id } = useParams();
  if (id === 'new') return <NewExam m={m} />;
  return m === 'writing' ? <WritingExam /> : m === 'speaking' ? <SpeakingExam /> : <PaperExam kind={m} />;
}

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) scrollTo(0, 0); }, [pathname]);
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="start" element={<Start />} /><Route path="plan" element={<Plan />} /><Route path="app" element={<GetApp />} />
    <Route path="practice" element={<Practice />} /><Route path="practice/:module" element={<ModulePage />} />
    {['listening', 'reading', 'writing', 'speaking'].map((m) => <Route key={m} path={`practice/${m}/:id`} element={<Exam key={m} m={m} />} />)}
    <Route path="learn" element={<Learn />} /><Route path="learn/:module" element={<LearnModule />} />
    <Route path="learn/writing/templates" element={<WritingTemplates />} /><Route path="learn/writing/samples" element={<WritingSamples />} /><Route path="learn/speaking/templates" element={<SpeakingTemplates />} />
    <Route path="scores" element={<Scores />} /><Route path="progress" element={<Progress />} /><Route path="results" element={<Progress />} /><Route path="results/:key" element={<Result />} /><Route path="*" element={<NotFound />} />
  </Route></Routes>;
}
