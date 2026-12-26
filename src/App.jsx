import { lazy, Suspense, useEffect } from 'react';
import { Link, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import { ModulePage, Practice } from './pages/Practice.jsx';
import Scores from './pages/Scores.jsx';
import Progress from './pages/Progress.jsx';
import NotFound from './pages/NotFound.jsx';

const PaperExam = lazy(() => import('./pages/PaperExam.jsx'));
const WritingExam = lazy(() => import('./pages/WritingExam.jsx'));
const SpeakingExam = lazy(() => import('./pages/SpeakingExam.jsx'));
const Learn = lazy(() => import('./pages/Learn.jsx'));
const LearnModule = lazy(() => import('./pages/LearnModule.jsx'));

function Layout() {
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="site"><Link to="/" className="brand">IELTS Prep</Link><nav aria-label="Main"><NavLink to="/practice">Practise</NavLink><NavLink to="/learn">Learn</NavLink><NavLink to="/scores">Scores</NavLink><NavLink to="/progress">Progress</NavLink></nav></header>
    <div id="main"><Suspense fallback={<p className="loading">Loading…</p>}><Outlet /></Suspense></div>
    <footer className="site"><p>All practice papers, model answers and explanations here are original and were written for this site to match the published IELTS Academic format. Researchers quoted in some reading passages are invented. Bands are estimates.</p><p>This is an independent study site. It is not connected with or approved by IELTS, the British Council, IDP, Cambridge or VIT.</p></footer></>;
}

export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) scrollTo(0, 0); }, [pathname]);
  return <Routes><Route element={<Layout />}>
    <Route index element={<Home />} /><Route path="practice" element={<Practice />} />
    <Route path="practice/listening/:id" element={<PaperExam kind="listening" />} /><Route path="practice/reading/:id" element={<PaperExam kind="reading" />} />
    <Route path="practice/writing/:id" element={<WritingExam />} /><Route path="practice/speaking/:id" element={<SpeakingExam />} />
    <Route path="practice/:module" element={<ModulePage />} />
    <Route path="learn" element={<Learn />} /><Route path="learn/:module" element={<LearnModule />} />
    <Route path="scores" element={<Scores />} /><Route path="progress" element={<Progress />} /><Route path="*" element={<NotFound />} />
  </Route></Routes>;
}
