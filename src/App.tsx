import { lazy, Suspense } from 'react';
import CompanyHome from './components/CompanyHome';
import WorkWithUsPage from './components/WorkWithUsPage';
import ServicePage from './components/ServicePage';
import AiSolutionsPage from './components/AiSolutionsPage';
import AiVisibilityPage from './components/AiVisibilityPage';

const CompanyLegalPage = lazy(() => import('./components/CompanyLegalPage'));
const PartnerNetworkPage = lazy(() => import('./components/PartnerNetworkPage'));
const AboutPage = lazy(() => import('./components/CompanyAboutPage'));
const FieldNotesPage = lazy(() => import('./components/FieldNotesPage'));

const VisibilityAccount = lazy(() => import('./components/visibility/VisibilityAccount'));

const AcademyApp = lazy(() => import('./AcademyApp'));
const SampleReportPage = lazy(() => import('./components/SampleReportPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

// Every address the learning platform answers. Anything else that is not a company page is a 404.
const ACADEMY_PATHS = /^\/(academy|admin|billing|snapshots|dev)(\/|$)/;

/** `path` is supplied by the build-time pre-renderer; in the browser it comes from the address bar. */
export default function App({ path: fixedPath }: { path?: string }) {
  const path = (fixedPath ?? window.location.pathname).replace(/\/+$/, '') || '/';
  const payment = fixedPath === undefined ? new URLSearchParams(window.location.search).get('payment') : null;
  // Keep existing payment callbacks and all academy deep links on the original app.
  if (path === '/' && payment !== 'success' && payment !== 'cancel') {
    return <CompanyHome />;
  }
  if (path === '/field-notes' || path.startsWith('/field-notes/')) return <Suspense fallback={<div role="status" className="p-8">Loading Field Notes…</div>}><FieldNotesPage slug={path.slice('/field-notes/'.length) || undefined} /></Suspense>;
  if (path === '/openai-partner-network') return <Suspense fallback={<div role="status" className="p-8">Loading partner information…</div>}><PartnerNetworkPage /></Suspense>;
  if (path === '/about') return <Suspense fallback={<div role="status" className="p-8">Loading About Project Sapiens…</div>}><AboutPage /></Suspense>;
  if (path === '/terms' || path === '/privacy') return <Suspense fallback={<div role="status" className="p-8">Loading…</div>}><CompanyLegalPage kind={path === '/terms' ? 'terms' : 'privacy'} /></Suspense>;
  if (path === '/ai-solutions') return <AiSolutionsPage />;
  if (path === '/work-with-us') return <WorkWithUsPage />;
  if (path === '/custom-ai-agents' || path === '/voice-ai-development') return <ServicePage slug={path.slice(1)} />;
  if (path === '/ai-visibility/dashboard' || path === '/ai-visibility/login') return <Suspense fallback={<div className="min-h-screen bg-[#f4f2ec] p-8 text-[#172820]" role="status">Loading your visibility dashboard…</div>}><VisibilityAccount /></Suspense>;
  if (path === '/ai-visibility') return <AiVisibilityPage />;
  if (path === '/ai-visibility/sample-report') return <Suspense fallback={<div className="min-h-screen bg-[#f4f2ec] p-8 text-[#172820]" role="status">Loading the sample report…</div>}><SampleReportPage /></Suspense>;
  if (path !== '/' && !ACADEMY_PATHS.test(path)) return <Suspense fallback={<div role="status" className="p-8">Loading…</div>}><NotFoundPage /></Suspense>;
  return <Suspense fallback={<div className="min-h-screen bg-surface p-8">Loading learning platform…</div>}><AcademyApp /></Suspense>;
}
