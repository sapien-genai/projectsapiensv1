import type { ReactNode } from 'react';
import { summarize } from './findings';
import type { ReportPreview } from '../../../supabase/functions/visibility-report/core/types';

/**
 * The first thing a visitor reads in their report: what was found, in plain
 * terms, before any score. Recognition, readability and unprompted mentions
 * are different measurements, so each gets its own figure. The mention count
 * is the hardest to earn and is often zero for a business that outside sources
 * rarely write about; leading with it alone made capable sites look invisible.
 */

function Finding({ label, figure, children }: { label: string; figure: string; children: ReactNode }) {
  return <div className="rounded-xl border border-[#172820]/15 bg-white p-5">
    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#68745b]">{label}</p>
    <p className="mt-3 text-3xl font-semibold tracking-tight text-[#172820]">{figure}</p>
    <p className="mt-2 text-sm leading-relaxed text-[#526055]">{children}</p>
  </div>;
}

export default function FindingsSummary({ preview }: { preview: ReportPreview }) {
  const s = summarize(preview);
  const pages = preview.investigation;
  return <section aria-labelledby="findings-title" className="mt-8">
    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#68745b]">What we found</p>
    <h3 id="findings-title" className="mt-2 max-w-3xl text-2xl font-semibold leading-snug tracking-tight md:text-3xl">{s.headline}</h3>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <Finding label="Known by name" figure={s.assessed ? `${s.identified} of ${s.assessed}` : 'Not assessed'}>
        {s.assessed ? <>assistants identified your business when asked about it directly.{s.partial > 0 && ` ${s.partial} more gave a partial description.`}</> : 'The named-business answers could not be assessed in this run.'}
      </Finding>
      <Finding label="Readable website" figure={pages ? `${pages.read} of ${pages.sampled}` : preview.signalsScore === null ? 'Not read' : 'Homepage read'}>
        {pages ? 'sampled pages were read by our automated fetch, the starting point for any assistant that looks you up.' : preview.signalsScore === null ? 'Our fetch could not read the homepage, so the website checks are unavailable.' : 'Our fetch read the homepage and ran basic checks on it.'}
      </Finding>
      <Finding label="Named unprompted" figure={s.answers ? `${s.mentions} of ${s.answers}` : 'Not available'}>
        {s.answers ? <>category answers mentioned you when the question did not. {s.mentions === 0 ? 'This is the hardest of the three to earn, and a zero here is a starting point, not a verdict on your business.' : 'These are mentions, which are not the same as recommendations.'}</> : 'No usable category answers came back in this run.'}
      </Finding>
    </div>
    {preview.locked.recommendations > 0 && <p className="mt-5 text-[#172820]">Your report includes <strong>{preview.locked.recommendations} next {preview.locked.recommendations === 1 ? 'step' : 'steps'}</strong> in priority order, each tied to a specific page or answer.</p>}
  </section>;
}
