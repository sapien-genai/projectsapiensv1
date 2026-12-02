import { useEffect } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import CompanyHeader from './CompanyHeader';
import CompanyFooter from './CompanyFooter';
import ClientInquiryForm from './ClientInquiryForm';
import { Results } from './VisibilityChecker';
import sample from '../data/sampleVisibilityReport.json';
import type { Report, ReportPreview } from '../../supabase/functions/visibility-report/core/types';
import './CompanyHome.css';
import './CompanyPreview.css';

/**
 * A complete, unlocked report for an invented business, so visitors can see
 * what they will get before running their own. The data comes from
 * scripts/build-sample-report.ts, which feeds invented inputs through the real
 * report engine; this page renders it with the same component a real report uses.
 */
const { preview, report } = sample as unknown as { preview: ReportPreview; report: Report };
const RUN_YOUR_OWN = '/ai-visibility/#instant-report';
const description = 'See a complete example of the free AI visibility report: assistant answers, mentions, gaps to verify, page checks and a prioritized action plan.';

export default function SampleReportPage() {
  useEffect(() => {
    document.title = 'Sample AI Visibility Report — Project Sapiens';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, []);
  return <div className="company-site min-h-screen bg-[#f4f2ec] text-[#172820] selection:bg-[#d8eb94]">
    <a href="#main" className="sr-only focus:not-sr-only focus:block focus:p-4">Skip to content</a>
    <CompanyHeader />
    <main id="main" className="mx-auto max-w-6xl px-6 md:px-10">
      <header className="company-hero py-16 md:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#68745b]">Sample report</p>
        <h1 className="mt-7 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-6xl">See the full report before you run your own.</h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#526055]">This is everything the free report contains, from the first score to the last recommendation: what each assistant said, where the business was and was not mentioned, what to verify, and what to change first.</p>
        <a href={RUN_YOUR_OWN} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">Run your free report <ArrowUpRight aria-hidden="true" size={19} /></a>
      </header>

      <p role="note" className="mb-6 flex gap-3 rounded-xl border border-[#172820]/25 bg-white p-5 leading-relaxed text-[#172820]">
        <Info size={22} className="mt-0.5 shrink-0" aria-hidden="true" />
        <span><strong>Illustrative example.</strong> {preview.business.name} is not a real business. Its website and the ChatGPT, Claude, and Gemini answers below were written by Project Sapiens to show the format. Your report is built from your real pages and the assistants’ real answers.</span>
      </p>

      <section aria-labelledby="instant-report-title" className="rounded-2xl border border-[#d4e3ed] bg-[linear-gradient(180deg,#d5e9f8_0%,#f2f8fc_30%,#fff_60%)] p-6 md:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#68745b]">Sample report</p>
        <Results preview={preview} report={report} busy={false} onUnlock={event => event.preventDefault()} onReset={() => window.location.assign(RUN_YOUR_OWN)} />
      </section>

      <section className="my-14 rounded-2xl bg-white p-8 md:my-20 md:p-12">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Now see what AI says about your business.</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#526055]">Enter your website and get this report for your own company. It is free and takes a few minutes.</p>
        <a href={RUN_YOUR_OWN} className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#111] px-6 py-3 font-semibold text-white hover:bg-[#2b4032] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">Run your free report <ArrowUpRight aria-hidden="true" size={18} /></a>
      </section>

      <ClientInquiryForm previewOnly={import.meta.env.DEV} topic="AI visibility report" />
    </main>
    <CompanyFooter />
  </div>;
}
