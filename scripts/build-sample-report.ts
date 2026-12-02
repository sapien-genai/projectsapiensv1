// Builds the illustrative report shown at /ai-visibility/sample-report/.
//
// The business, its website and the assistant answers are INVENTED. They are fed through the real
// report engine (page parsing, mention detection, scoring, evidence checks, preview) so the sample
// always has the same shape as a real report. No network or AI provider is called.
//
// Run after changing the report format:  npm run build:sample-report
import { writeFile } from 'node:fs/promises';
import { runReport, toPreview, readableReport } from '../supabase/functions/visibility-report/core/pipeline.ts';
import type { Provider } from '../supabase/functions/visibility-report/core/providers.ts';
import type { AssistantId } from '../supabase/functions/visibility-report/core/types.ts';

const NAME = 'Alder & Finch Physical Therapy';
const RUN_DOMAIN = 'alderfinchpt.com';          // the engine only fetches public-looking hostnames
const SHOWN_DOMAIN = 'alderfinchpt.example';     // .example is reserved and can never be a real site
const origin = `https://${RUN_DOMAIN}`;
const GENERATED_AT = '2026-12-01T15:00:00.000Z';

// --- the invented website ----------------------------------------------------
const quotes = {
  home: 'Alder & Finch Physical Therapy helps active adults in Riverton recover from injury and get back to the things they love.',
  services: 'We offer a full range of services tailored to your needs.',
  newPatients: 'No referral needed. You can book your first visit directly, and most new patients are seen within three days.',
  about: 'Founded in 2014 by physical therapists Dana Alder and Marcus Finch, the clinic has two treatment rooms and a rehab gym on Canal Street.',
  sports: 'Our sports rehab program covers running injuries, ACL and meniscus recovery, and return-to-sport testing.',
};
interface SitePage { path: string; title: string; description: string; h1: string; body: string[]; links?: string[]; schema?: object }
const pages: SitePage[] = [
  { path: '/', title: 'Alder & Finch Physical Therapy | Riverton', description: 'Physical therapy and sports rehab in Riverton. Book directly, no referral needed.', h1: 'Move well again.',
    body: [quotes.home, 'One-to-one sessions with a licensed physical therapist, every visit. We treat back and neck pain, sports injuries, and recovery after surgery.', 'Open Monday to Friday, 7am to 6pm, and Saturday mornings.', 'Most people who come to us have already tried resting and waiting. We start with a full assessment of how you move, explain what we find in plain language, and agree a plan with clear milestones. You will leave every session knowing what to do at home and why. Our rehab gym has the equipment to take you from early recovery through to full training loads, so you do not need to move to a different provider as you improve. We keep your doctor or surgeon informed when that helps your care.'],
    links: ['/about/', '/services/', '/services/sports-rehab/', '/new-patients/', '/contact/'], schema: { '@context': 'https://schema.org', '@type': 'MedicalBusiness', name: NAME } },
  { path: '/about/', title: 'About | Alder & Finch Physical Therapy', description: 'Meet the physical therapists behind Alder & Finch in Riverton.', h1: 'About the clinic',
    body: [quotes.about, 'Every patient works with the same therapist from first assessment to discharge. Both founders hold doctorates in physical therapy and are board-certified orthopedic specialists.'], links: ['/', '/services/', '/contact/'] },
  { path: '/services/', title: 'Services | Alder & Finch Physical Therapy', description: 'Physical therapy services in Riverton.', h1: 'Services',
    body: [quotes.services, 'Orthopedic physical therapy. Sports rehab. Post-surgical rehab. Dry needling. Running gait analysis.', 'Sessions last 50 minutes. Ask us which service is right for you.'], links: ['/', '/services/sports-rehab/', '/new-patients/'] },
  { path: '/services/sports-rehab/', title: 'Sports Rehab | Alder & Finch Physical Therapy', description: 'Sports injury rehab in Riverton for runners and field athletes.', h1: 'Sports rehab',
    body: [quotes.sports, 'We work with adult recreational athletes and high school teams. Programs are built around your sport and season, with strength testing at each stage.'], links: ['/', '/services/', '/new-patients/'] },
  { path: '/new-patients/', title: 'New Patients | Alder & Finch Physical Therapy', description: 'What to expect at your first physical therapy visit.', h1: 'New patients',
    body: [quotes.newPatients, 'Your first visit is a 50-minute assessment. Bring any imaging reports and wear clothes you can move in. We will give you a written plan before you leave.'], links: ['/', '/contact/'] },
  { path: '/insurance/', title: 'Insurance and Pricing | Alder & Finch Physical Therapy', description: 'Insurance plans accepted and self-pay rates.', h1: 'Insurance and pricing',
    body: ['We are in network with most major insurance plans in the region and offer a self-pay rate for patients without coverage.', 'Call the front desk with your member number and we will confirm your benefits before your first visit.'], links: ['/', '/contact/'] },
  { path: '/contact/', title: 'Contact | Alder & Finch Physical Therapy', description: 'Find and contact Alder & Finch Physical Therapy in Riverton.', h1: 'Contact us',
    body: ['Visit us at 48 Canal Street, Riverton. Free parking is behind the building.', 'Call or book online. We reply to messages within one working day.'], links: ['/'] },
  { path: '/blog/runners-knee/', title: 'Runner’s Knee: What Helps | Alder & Finch Physical Therapy', description: 'A physical therapist’s guide to runner’s knee.', h1: 'Runner’s knee: what actually helps',
    body: ['Pain around the kneecap is the most common running injury we see. Most cases improve with load management and hip and quad strengthening over six to eight weeks.', 'If pain lasts beyond two weeks of reduced running, an assessment can rule out other causes.'], links: ['/', '/services/sports-rehab/'] },
];
const html = (page: SitePage) => `<!doctype html><html lang="en"><head><title>${page.title}</title><meta name="description" content="${page.description}"><link rel="canonical" href="${origin}${page.path}"><meta property="og:title" content="${page.title}"><meta property="og:description" content="${page.description}">${page.schema ? `<script type="application/ld+json">${JSON.stringify(page.schema)}</script>` : ''}</head><body><nav>${(page.links ?? []).map(link => `<a href="${origin}${link}">${link}</a>`).join(' ')}</nav><main><h1>${page.h1}</h1>${page.body.map(p => `<p>${p}</p>`).join('')}</main></body></html>`;
const files: Record<string, [string, string]> = {
  '/robots.txt': ['text/plain', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml`],
  '/sitemap.xml': ['application/xml', `<?xml version="1.0"?><urlset>${pages.map(p => `<url><loc>${origin}${p.path}</loc></url>`).join('')}</urlset>`],
};
const fetchImpl = (async (input: RequestInfo | URL) => {
  const url = new URL(String(input));
  const page = pages.find(p => p.path === url.pathname);
  if (page) return new Response(html(page), { headers: { 'content-type': 'text/html; charset=utf-8' } });
  const file = files[url.pathname];
  if (file) return new Response(file[1], { headers: { 'content-type': file[0] } });
  return new Response('<html><body>Not found</body></html>', { status: 404, headers: { 'content-type': 'text/html' } });
}) as typeof fetch;

// --- the invented assistant answers -------------------------------------------
const QUERIES = ['Who are the best physical therapists in Riverton?', 'Where can I get sports injury rehab in Riverton without a doctor’s referral?'];
const guide = { url: 'https://rivertonhealthguide.example/physical-therapy', title: 'Riverton Health Guide: Physical therapy' };
const runners = { url: 'https://rivertonrunners.example/injury-resources', title: 'Riverton Runners: Injury resources' };
const own = { url: `${origin}/new-patients/`, title: 'New Patients | Alder & Finch Physical Therapy' };
const answers: Record<AssistantId, { about: string; aboutSources: typeof guide[]; category: [string, typeof guide[]][] }> = {
  chatgpt: {
    about: 'Alder & Finch Physical Therapy is an independent physical therapy clinic in Riverton. It offers one-to-one orthopedic and sports rehabilitation for active adults, including recovery after surgery and running injuries, and lets patients book directly.',
    aboutSources: [own],
    category: [
      ['Well-regarded options in Riverton include Summit Motion Clinic, known for its large team and extended hours; Alder & Finch Physical Therapy, a smaller practice offering one-to-one sessions; and Cedar Ridge Physiotherapy, which focuses on older adults and balance.', [guide]],
      ['For sports injuries without a referral, Riverton Sports Rehab accepts direct bookings and works with local teams. Summit Motion Clinic also offers a sports program. It is worth confirming with your insurer whether a referral is needed for coverage.', [guide, runners]],
    ],
  },
  claude: {
    about: 'Alder & Finch Physical Therapy appears to be a physical therapy practice in Riverton. I could not find much detail about its services or team, so I would suggest checking its website or calling the clinic directly.',
    aboutSources: [],
    category: [
      ['A few clinics come up consistently for Riverton: Summit Motion Clinic, Cedar Ridge Physiotherapy, and Riverton Sports Rehab. Reviews most often mention appointment availability and therapist continuity, so it is worth asking about both.', [guide]],
      ['Riverton Sports Rehab and Peak Line Performance both advertise direct access, meaning you can book without a referral. Summit Motion Clinic asks new patients to check with their insurer first.', [runners]],
    ],
  },
  gemini: {
    about: 'Alder & Finch Physical Therapy is a clinic in Riverton founded in 2014 that provides orthopedic physical therapy and sports rehab. New patients need a physician referral before their first appointment.',
    aboutSources: [guide],
    category: [
      ['Top-rated physical therapy clinics in Riverton include Summit Motion Clinic and Cedar Ridge Physiotherapy. Both have several therapists and accept most insurance plans.', [guide]],
      ['You can book sports rehab directly at Riverton Sports Rehab or at Alder & Finch Physical Therapy, which states that no referral is needed and offers return-to-sport testing.', [own, runners]],
    ],
  },
};
const provider = (id: AssistantId, label: string): Provider => ({
  id, label, model: 'illustrative',
  ask: async prompt => {
    const set = answers[id];
    const index = QUERIES.findIndex(query => prompt.startsWith(query));
    const [text, citations] = index < 0 ? [set.about, set.aboutSources] : set.category[index];
    return { text, citations, searched: true, model: 'illustrative' };
  },
  complete: async () => '',
});

// --- the extraction, grading and planning steps, scripted ----------------------
const pageId = (prompt: string, path: string, key: string) => {
  const match = prompt.match(new RegExp(`\\{"id":"(page-\\d+)","url":"${origin}${path}"`));
  if (!match) throw new Error(`No evidence id for ${path} in the ${key} prompt.`);
  return match[1];
};
const complete = async (prompt: string) => {
  if (prompt.includes('preparing a test')) return JSON.stringify({ name: NAME, category: 'physical therapy clinic', summary: 'One-to-one physical therapy and sports rehab for active adults in Riverton, with direct booking and no referral needed.', audience: 'active adults and athletes in Riverton', queries: QUERIES });
  if (prompt.includes('You are grading')) {
    if (prompt.includes(answers.claude.about)) return JSON.stringify({ recognition: 45, accuracy: 60, summary: 'Recognizes the name as a Riverton physical therapy practice but offers no detail about services or team.', contradictions: [], competitors: ['Summit Motion Clinic', 'Cedar Ridge Physiotherapy', 'Riverton Sports Rehab', 'Peak Line Performance'] });
    if (prompt.includes(answers.gemini.about)) return JSON.stringify({ recognition: 85, accuracy: 55, summary: 'Identifies the clinic and its founding year, but says a physician referral is required.',
      contradictions: [{ claim: 'New patients need a physician referral before their first appointment.', pageId: pageId(prompt, '/new-patients/', 'grading'), quote: 'No referral needed. You can book your first visit directly', detail: 'The assistant says a referral is required; the New Patients page says none is needed.' }],
      competitors: ['Summit Motion Clinic', 'Cedar Ridge Physiotherapy', 'Riverton Sports Rehab'] });
    return JSON.stringify({ recognition: 95, accuracy: 90, summary: 'Describes the clinic accurately as a one-to-one orthopedic and sports rehab practice with direct booking.', contradictions: [], competitors: ['Summit Motion Clinic', 'Cedar Ridge Physiotherapy', 'Riverton Sports Rehab'] });
  }
  if (prompt.includes('Prepare an actionable business-specific website')) {
    const home = pageId(prompt, '/', 'plan'), services = pageId(prompt, '/services/', 'plan'), about = pageId(prompt, '/about/', 'plan'), sports = pageId(prompt, '/services/sports-rehab/', 'plan');
    return JSON.stringify({
      summary: 'The site states clearly who the clinic serves and that no referral is needed, and the sports rehab page is specific. The main services page is generic, and insurance information is not linked from the homepage. In this run one assistant repeated the no-referral detail and another said the opposite.',
      strengths: [
        { detail: 'The sports rehab page names specific conditions and tests, which gives assistants concrete language to repeat.', evidenceId: sports, quote: quotes.sports },
        { detail: 'The About page states the founding year, founders and location in plain sentences.', evidenceId: about, quote: quotes.about },
      ],
      actions: [
        { title: 'Replace the generic opening on the Services page with what you treat and for whom', priority: 'high', classification: 'opportunity',
          evidenceId: 'claude-0', quote: 'Summit Motion Clinic, Cedar Ridge Physiotherapy, and Riverton Sports Rehab',
          observation: 'In this single run, this category answer named three other clinics and not Alder & Finch. It does not show why, and one answer is not a pattern.',
          why: 'A services page that opens with a sentence any clinic could use gives a reader, human or machine, little to distinguish the practice.',
          targetEvidenceId: services, changeKind: 'edit_copy', existingQuote: quotes.services,
          replacement: 'Alder & Finch provides one-to-one orthopedic physical therapy, sports rehab, and post-surgical rehab for active adults in Riverton. Every 50-minute session is with a licensed physical therapist, and you can book without a referral.',
          steps: ['Open the Services page in your website editor.', 'Replace the first sentence with the proposed wording, after checking each fact.', 'Keep the existing list of services beneath it.', 'Publish, then view the page source to confirm the new sentence is in the HTML.'],
          example: '', owner: 'Clinic owner and whoever edits the website', effort: 'About 30 minutes', validation: 'Confirm the published page shows the new opening. Repeat the same two category questions in a month and compare like with like.' },
        { title: 'Link the Insurance and Pricing page from the homepage', priority: 'medium', classification: 'opportunity',
          evidenceId: home, quote: quotes.home,
          observation: 'The captured homepage links to five pages; the insurance page appears in the sitemap only. A rendered menu may differ from this capture.',
          why: 'Cost and coverage are common questions before booking. A page reachable only through the sitemap is easier to miss.',
          targetEvidenceId: home, changeKind: 'add_link', existingQuote: quotes.home, linkTarget: `${origin}/insurance/`,
          steps: ['Check the live homepage menu and footer for an insurance link.', 'If there is none, add “Insurance and pricing” to the main menu.', 'Add one sentence near the booking button that links to the page.'],
          example: '', owner: 'Whoever edits the website', effort: 'About 15 minutes', validation: 'Load the homepage and follow the new link. Re-run this report and confirm the link is listed for the homepage.' },
        { title: 'Check how the no-referral policy appears across the site', priority: 'medium', classification: 'verify',
          evidenceId: 'gemini-1', quote: 'states that no referral is needed and offers return-to-sport testing',
          observation: 'This answer repeated the no-referral detail and cited the New Patients page. A separate named-business answer from the same assistant said a referral is required.',
          why: 'Whether a referral is needed decides if some people book at all. Conflicting statements are worth tracing to their source.',
          targetEvidenceId: home, changeKind: 'inspect', existingQuote: quotes.home,
          steps: ['placeholder'], example: '', owner: 'Clinic owner', effort: 'About 20 minutes', validation: 'List every page and outside profile that mentions referrals and confirm they agree. Repeat the named-business question afterward.' },
      ],
    });
  }
  throw new Error(`Unscripted prompt: ${prompt.slice(0, 80)}`);
};

const raw = await runReport(RUN_DOMAIN, `${origin}/`, {
  providers: [provider('chatgpt', 'ChatGPT'), provider('claude', 'Claude'), provider('gemini', 'Gemini')],
  complete, fetchOptions: { resolveHost: async () => ['93.184.216.34'], fetchImpl }, now: () => new Date(GENERATED_AT),
});
if (raw.audit) raw.audit.checkedAt = GENERATED_AT;
raw.method = 'Illustrative example. The business, its website and every assistant answer on this page were written to demonstrate the report format; no assistant was queried. A real report asks each assistant each question once through its developer API, with web search enabled where the provider allows it.';
const report = readableReport(raw);
const mentioned = report.assistants.reduce((sum, a) => sum + a.discovery.filter(d => d.mentioned).length, 0);
if (report.audit?.status !== 'complete' || report.audit.actions.length !== 3) throw new Error(`Expected a complete plan with 3 actions, got ${report.audit?.status} with ${report.audit?.actions.length}.`);
if (mentioned !== 2) throw new Error(`Expected 2 of 6 category mentions, got ${mentioned}.`);
if (report.assistants.find(a => a.id === 'gemini')?.issues.length !== 1) throw new Error('Expected one contradiction for Gemini.');
const output = JSON.stringify({ preview: toPreview(report), report }, null, 1).replaceAll(RUN_DOMAIN, SHOWN_DOMAIN);
await writeFile('src/data/sampleVisibilityReport.json', output + '\n');
console.log(`Wrote the sample report: ${report.audit.pages.length} pages, ${mentioned}/6 category mentions, ${report.audit.actions.length} actions, ${Math.round(output.length / 1024)} KB.`);
