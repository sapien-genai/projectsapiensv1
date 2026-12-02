import ClientLogoCarousel from './ClientLogoCarousel';
import CompanyFooter from './CompanyFooter';
import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import CompanyHeader from './CompanyHeader';
import VisibilityChecker from './VisibilityChecker';
import OpenAISolutions from './OpenAISolutions';
import ClientInquiryForm from './ClientInquiryForm';
import HeroSculpture from './HeroSculpture';
import BirdGlyph from './flock/BirdGlyph';
import { VISIBILITY_QUESTIONS, VISIBILITY_ASSISTANTS } from '../data/aiVisibility';
import './CompanyHome.css';
import './CompanyPreview.css';

export default function CompanyHome() {
 useEffect(() => { document.title = 'Project Sapiens — AI Visibility & AI Solutions'; document.querySelector('meta[name="description"]')?.setAttribute('content', 'Understand how AI sees your business with a free AI visibility report. Build practical AI solutions for your workflows, customers, and products.'); }, []);
 return <div className="company-site sp-site">
<a className="sp-skip" href="#main">Skip to content</a>
<CompanyHeader/>
<main id="main">
<div className="wrap">
<section className="hero">
<div className="hero-top">
<a className="eyebrow" href="/openai-partner-network/">Member of the <span className="sp-partner-blue">OpenAI Partner Network</span></a>
<span className="eyebrow status">
<i className="dot">
</i> Strategy → Product → Progress</span>
</div>
<h1>Make AI work<br />
<em>for your business.</em>
</h1>
<div className="hero-bottom">
<div>
<p className="intro">Understand how AI sees your company—and build practical solutions that help your business move forward. Start with a free AI visibility report, or talk to us about a workflow, customer experience, or product.</p>
<div className="hero-ctas">
<a className="pill" href="#instant-report">Get your free AI report</a>
<a className="textlink" href="#contact">Discuss a project</a>
</div>
<p className="!mt-7 max-w-md !text-sm !leading-relaxed text-[#555]">The studio behind the first official AI agent for the Olympic Games, with AI built for NBA and NFL teams. <a className="font-semibold text-[#111] underline underline-offset-4" href="/about/">See our record</a></p>
</div>
</div>
<HeroSculpture />
</section>
</div>
<section id="ai-visibility" aria-labelledby="ai-visibility-title" className="wrap relative border-t border-[#ddd] !py-16 md:!py-24">
<div className="sp-section-heading"><p className="sp-eyebrow">AI Visibility</p><h2 id="ai-visibility-title">Search ranks pages.<br />AI describes companies.</h2></div>
<div className="grid gap-10 md:grid-cols-[.65fr_1.35fr] md:gap-[35px]">
<div>
<p className="max-w-sm leading-relaxed text-[#555]">People ask {VISIBILITY_ASSISTANTS.slice(0, -1).join(', ')}, and {VISIBILITY_ASSISTANTS[VISIBILITY_ASSISTANTS.length - 1]} who to hire and what to buy. We test what those assistants say about your business, and show you what to change.</p>
</div>
<ol className="grid list-none gap-px border border-[#e2e5df] bg-[#e2e5df] p-0 sm:grid-cols-2">
{VISIBILITY_QUESTIONS.map((item, i) => <li key={item.name} className="bg-white p-7">
<small className="text-[11px] uppercase tracking-[1.5px] text-[#16745e]">0{i + 1} / {item.name}</small>
<h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em]">{item.question}</h3>
</li>)}
</ol>
</div>
<div className="mt-10 md:mt-12"><VisibilityChecker openReportPage /></div>
<p className="sp-report-account mt-6 text-[#526055]">Already have an account? <a className="font-semibold underline underline-offset-4" href="/ai-visibility/dashboard/">Open your workspace</a>.</p>
</section>
<div className="partner-band">
<a className="partner-lockup" href="/openai-partner-network/" aria-label="Learn about Project Sapiens and the OpenAI Partner Network">
<span className="membership-mark" aria-hidden="true"><ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
<div>
<small>PROJECT SAPIENS IS A MEMBER OF THE</small>
<strong className="sp-partner-blue">OpenAI Partner Network</strong>
</div>
</a>
<p>OpenAI technology.<br />Independent expertise. Hands-on delivery.</p>
<a href="#solutions">Explore what we can build <span><ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
</a>
</div>
<ClientLogoCarousel />
<div className="wrap">
<OpenAISolutions />
</div>
<section className="work" id="work">
<div className="wrap">
<div className="section-top">
<div className="eyebrow">Out in the world</div>
<h2>Ideas are good.<br />Built is better.</h2>
</div>
<div className="work-layout">
<div>
<span className="eyebrow">Live product / Sports discovery</span>
<h3>Find the game.<br />Find your way<br />to watch.</h3>
<p>Hotline Sports brings schedules, broadcast information, and personalized watch options into one useful guide.</p>
<a className="textlink" href="https://hotlinesports.com/" target="_blank" rel="noopener">Explore Hotline Sports <ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></a>
</div>
<a className="sports-art actual-product" href="https://hotlinesports.com/" target="_blank" rel="noopener">
<img className="hotline-wordmark" src="/hotline-sports-logo.png" alt="Hotline Sports" />
<img className="product-screen" src="/hotline-preview.jpg" alt="Hotline Sports game discovery interface" loading="lazy" />
<span>Explore the live product <ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
</a>
</div>
<div className="research" id="research">
<div>
<span className="eyebrow">Ongoing research / Pronunciation intelligence</span>
<h3>Every name matters.</h3>
<p>Exploring how speech systems can get people’s names right—with verified references and phoneme mappings.</p>
<a className="textlink" href="/field-notes/pronunciation-intelligence/">Inside the research <ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></a>
</div>
<div>
<div className="wave" aria-hidden="true">
<i style={{"height": "15px"}}>
</i>
<i style={{"height": "24px"}}>
</i>
<i style={{"height": "35px"}}>
</i>
<i style={{"height": "38px"}}>
</i>
<i style={{"height": "25px"}}>
</i>
<i style={{"height": "31px"}}>
</i>
<i style={{"height": "56px"}}>
</i>
<i style={{"height": "65px"}}>
</i>
<i style={{"height": "47px"}}>
</i>
<i style={{"height": "22px"}}>
</i>
<i style={{"height": "64px"}}>
</i>
<i style={{"height": "87px"}}>
</i>
<i style={{"height": "75px"}}>
</i>
<i style={{"height": "30px"}}>
</i>
<i style={{"height": "56px"}}>
</i>
<i style={{"height": "96px"}}>
</i>
<i style={{"height": "98px"}}>
</i>
<i style={{"height": "58px"}}>
</i>
<i style={{"height": "35px"}}>
</i>
<i style={{"height": "90px"}}>
</i>
<i style={{"height": "110px"}}>
</i>
<i style={{"height": "83px"}}>
</i>
<i style={{"height": "23px"}}>
</i>
<i style={{"height": "70px"}}>
</i>
<i style={{"height": "105px"}}>
</i>
<i style={{"height": "96px"}}>
</i>
<i style={{"height": "49px"}}>
</i>
<i style={{"height": "42px"}}>
</i>
<i style={{"height": "87px"}}>
</i>
<i style={{"height": "94px"}}>
</i>
<i style={{"height": "63px"}}>
</i>
<i style={{"height": "16px"}}>
</i>
<i style={{"height": "60px"}}>
</i>
<i style={{"height": "77px"}}>
</i>
<i style={{"height": "63px"}}>
</i>
<i style={{"height": "29px"}}>
</i>
<i style={{"height": "34px"}}>
</i>
<i style={{"height": "51px"}}>
</i>
<i style={{"height": "47px"}}>
</i>
<i style={{"height": "30px"}}>
</i>
<i style={{"height": "18px"}}>
</i>
<i style={{"height": "25px"}}>
</i>
<i style={{"height": "22px"}}>
</i>
</div>
<div className="eyebrow" style={{"textAlign": "center"}}>Human detail. Technical depth.</div>
</div>
</div>
</div>
</section>
<div className="wrap">

<section className="wrap border-t border-[#ddd] !py-16 md:!py-24" aria-labelledby="company-faq-title">
<div className="sp-section-heading"><p className="sp-eyebrow">Working with Project Sapiens</p><h2 id="company-faq-title">A few useful answers.</h2></div>
<div className="grid gap-8 md:grid-cols-2">
{[
  ['How can Project Sapiens help my business?', 'AI Visibility helps you understand how ChatGPT, Claude, and Gemini describe your business, with a free report and practical improvements. AI Solutions covers workflow automation, knowledge tools, voice experiences, and custom products—including agents where useful.'],
  ['Can you improve an existing AI prototype?', 'Yes. We review its behavior, data quality, integrations, user experience, and evaluation process, then agree on the work needed to make it more useful and dependable.'],
  ['Do you offer fractional AI leadership?', 'Yes. We help set direction, prioritize a roadmap, and guide product and technical decisions. Engagements can be focused projects, fractional AI leadership, or ongoing advisory.'],
  ['How does a project start?', 'Tell us what you want to build or improve, who will use it, and any timing or budget constraints. We discuss fit and agree on scope, responsibilities, timing, and fees before work begins.'],
].map(([question, answer]) => <div key={question}><h3 className="text-lg font-semibold">{question}</h3><p className="mt-3 leading-relaxed text-[#555]">{answer}</p></div>)}
</div>
<p className="mt-8 leading-relaxed text-[#555]">Explore <a className="underline underline-offset-4" href="/ai-visibility/">AI Visibility</a> to understand and improve how AI describes your business, or <a className="underline underline-offset-4" href="/ai-solutions/">AI Solutions</a> to build tools around the way you work; our <a className="underline underline-offset-4" href="/academy/login">academy</a> is a separate learning resource.</p>
</section>
<section id="company" className="section about relative">
<div>
<div className="eyebrow">The way we think</div>
<h2>Curious minds.<br />Working hands.</h2>
</div>
<div>
<p>The interesting part of AI is what people can do with it.</p>
<p className="small">Founded by Tony Marks, Project Sapiens brings experience in conversational AI, voice, and digital products to the work of building useful software. We connect strategic judgment with hands-on development, from the first question to the next iteration.</p>
<a className="textlink" href="/about/#founder">Meet the founder <ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></a>
</div>
</section>
<section className="section" id="field-notes" style={{"paddingTop": "0"}}>
<div className="section-top">
<div className="eyebrow">Field Notes</div>
<div><h2>Thinking in public.</h2><a className="textlink" href="/field-notes/" style={{display: "inline-block", marginTop: "22px"}}>Explore all Field Notes <ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></a></div>
</div>
<div className="notes">
<a className="note" href="/field-notes/the-nuclear-lesson/">
<small>NO. 06 / AI & JUDGMENT</small>
<h3>What We Choose<br />to Delegate</h3>
<span className="arrow"><ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
</a>
<a className="note" href="/field-notes/attention-is-all-you-need/">
<small>NO. 05 / RESEARCH & PRODUCT</small>
<h3>What “Attention Is All You Need” Actually Changed</h3>
<span className="arrow"><ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
</a>
<a className="note" href="/field-notes/ai-brand-visibility/">
<small>NO. 02 / AI & DISCOVERY</small>
<h3>AI Brand<br />Visibility</h3>
<span className="arrow"><ArrowUpRight className="sp-inline-arrow" aria-hidden="true" /></span>
</a>
</div>
</section>
</div>
<section className="engagement wrap relative">
<div className="eyebrow">Work with us</div>
<h2>Experienced help.<br />The right level.</h2>
<p>Project-based strategy and development, fractional AI leadership, and ongoing advisory.</p>
<a className="pill group" href="/work-with-us/">Explore working together <BirdGlyph className="sp-inline-arrow !h-[1.35em] !w-[1.35em] transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
</section>
<div className="wrap inquiry-wrap">
<ClientInquiryForm previewOnly={import.meta.env.DEV} />
</div>
</main>
<CompanyFooter />{import.meta.env.DEV && <div className="sp-preview-label">LOCAL PREVIEW · NOT PUBLISHED</div>}</div>;
}
