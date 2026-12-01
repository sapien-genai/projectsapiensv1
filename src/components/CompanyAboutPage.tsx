import CompanyFooter from './CompanyFooter';
import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import CompanyHeader from './CompanyHeader';
import './CompanyHome.css';
import './CompanyPreview.css';
import './AboutPage.css';

// Company history as supplied by the founder. Keep entries to what he has confirmed; do not embellish what was built.
// An entry may end with a source URL and link label when an outside page corroborates it.
const milestones = [
  ['2013', 'New Balance, Boston Marathon.', 'Our first major product, built with New Balance for the Boston Marathon.'],
  ['2015', 'Virgin Atlantic.', 'Virgin Atlantic signed us to build for its airline customers.'],
  ['2016', 'The first AI chatbot for a pro sports team.', 'KAI (Kings Artificial Intelligence) launched with the Sacramento Kings on Messenger and the web, then as an AI assistant on iOS and Android. By version two it handled more than 10,000 distinct fan questions with live scores, player stats, and schedules.', 'https://www.nba.com/kings/blog/kai-advanced-sports-bot-messenger', 'The Kings on KAI 2.0 (2017)'],
  ['2016', 'The first official AI agent for the Olympic Games.', 'Built with Facebook and the Olympics for Rio 2016, the same summer.'],
  ['2017', 'The NFL and the NBA.', 'Multiple NFL and NBA teams signed on: the Denver Broncos’ first chatbot, then the Arizona Cardinals and the Chicago Bears, along with voice AI for iOS and Android.'],
  ['2018', 'Four Olympic Games.', 'PyeongChang 2018, then Tokyo and Beijing, plus the Youth Olympic Games, Special Olympics, Olympic qualifiers, and the Olympic Channel.'],
  ['2021', 'Inside OpenAI’s developer beta.', 'Invited in the summer of 2021, well before generative AI reached the public.'],
  ['2025', 'Project Sapiens.', 'The Sapien AI domain and brand were acquired. The company and the work continue as Project Sapiens, alongside our own products, including Hotline Sports.'],
];

// Past work grouped by field, in the founder's words. Add to it only what he confirms.
const clients = [
  ['Sports teams', ['Sacramento Kings: KAI, the first AI chatbot for a pro sports team', 'Denver Broncos: the team’s first chatbot', 'Arizona Cardinals: team chatbot', 'Chicago Bears: team chatbot']],
  ['The Olympic movement', ['Rio 2016: the first official AI agent for the Games, with Facebook', 'PyeongChang 2018', 'Tokyo and Beijing Games', 'Youth Olympic Games, Olympic qualifiers, and the Olympic Channel', 'Special Olympics']],
  ['Travel and retail', ['New Balance: Boston Marathon product', 'Virgin Atlantic: AI for airline customers', 'Publix: build-your-own-sub ordering with AI', 'The Home Depot: personal shopper pilot', 'Baskin-Robbins: Messenger bot']],
  ['Advisory', ['AI integration consulting for corporations and businesses', 'Member of Microsoft’s Startup Hub', 'Invited into OpenAI’s developer beta in 2021', 'Member of the OpenAI Partner Network today']],
] as const;

const record = [
  ['1st', 'Official AI agent for the Olympic Games', 'Rio 2016, built with Facebook.'],
  ['1st', 'AI chatbot for a pro sports team', 'KAI, with the Sacramento Kings.'],
  ['4', 'Olympic Games', 'Rio, PyeongChang, Tokyo, and Beijing.'],
];

export default function AboutPage() {
  useEffect(() => {
    if (window.location.hash === '#founder') document.getElementById('founder')?.scrollIntoView();
    document.title = 'About Project Sapiens — AI for the Olympic Games, the NBA and the NFL';
    const meta = document.querySelector('meta[name="description"]');
    const previous = meta?.getAttribute('content') ?? '';
    meta?.setAttribute('content', 'Project Sapiens built the first official AI agent for the Olympic Games and the first AI chatbot for a pro sports team, with work for NFL and NBA teams, Virgin Atlantic, New Balance, and Publix.');
    return () => { meta?.setAttribute('content', previous); };
  }, []);
  return <div className="company-site ps-about">
    <a className="ps-about-skip" href="#main">Skip to content</a>
    <CompanyHeader />
    <main id="main" className="ps-about-shell">
      <section className="ps-about-hero">
        <p className="ps-about-label">About / Project Sapiens</p>
        <h1>Proven at the Olympics.<br />Built for business<span>.</span></h1>
        <div className="ps-about-hero-bottom"><p>For more than a decade we have built AI for the Olympic Games, NFL and NBA teams, Virgin Atlantic, New Balance, and Publix. Project Sapiens is the studio behind that work. Today we bring the same experience to businesses that want AI to do something useful.</p><span>Independent expertise.<br />Hands-on delivery.</span></div>
      </section>
      <section className="ps-about-section" aria-labelledby="record-title"><p className="ps-about-label">01 / The record</p><div><h2 id="record-title">The Olympics. The NBA.<br />The NFL.</h2><p className="ps-about-lead">We were building conversational AI for the biggest names in sport years before ChatGPT. Assistants, voice interfaces, and intelligent search, shipped to their fans and customers.</p><div className="ps-about-principles">{record.map(([figure, title, body]) => <div key={title}><span className="!text-4xl !font-semibold !leading-none !tracking-tight">{figure}</span><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
      <section className="ps-about-section" aria-labelledby="experience-title"><p className="ps-about-label">02 / How we got here</p><div><h2 id="experience-title">From a marathon<br />to the Olympic Games.</h2><div className="ps-about-timeline">{milestones.map(([date, title, body, source, sourceLabel]) => <div key={title}><span>{date}</span><div><h3>{title}</h3><p>{body}</p>{source && <a className="mt-3 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4" href={source} target="_blank" rel="noopener noreferrer">{sourceLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>}</div></div>)}</div><p className="ps-about-caption">The company has carried more than one name since 2013. From 2016 to 2025 it worked as Sapien AI.</p></div></section>
      <section className="ps-about-section" aria-labelledby="clients-title"><p className="ps-about-label">03 / Who we have built for</p><div><h2 id="clients-title">Teams, Games,<br />and household names.</h2><div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">{clients.map(([group, items]) => <div key={group} className="border-t border-[#d9ddd6] pt-5"><h3 className="!text-lg">{group}</h3><ul className="mt-4 list-none space-y-2 p-0 text-[#555d56]">{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}</div></div></section>
      <section className="ps-about-section" aria-labelledby="approach-title"><p className="ps-about-label">04 / Our approach</p><div><h2 id="approach-title">The product has to work<br />beyond the demo.</h2><p className="ps-about-lead">A compelling prototype is a starting point. The real work is connecting it to real information, understanding where it can fail, and making it clear enough for people to use.</p><div className="ps-about-principles">{[
        ['Start with people.', 'Understand the audience, the problem, and what a better experience would look like before choosing the technology.'],
        ['Build to learn.', 'Use working software to test the important assumptions. Let evidence guide the next decision.'],
        ['Make it dependable.', 'Treat evaluation, data quality, and the path to production as part of the product itself.'],
      ].map(([title, body], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></div>)}</div></div></section>
      <section className="ps-about-founder" id="founder" aria-labelledby="founder-title">
        <figure><img src="/images/tony-marks-portrait.jpg" alt="Pencil portrait of Tony Marks, founder of Project Sapiens" width="2048" height="2048" /><figcaption>Tony Marks / Founder, Project Sapiens</figcaption></figure>
        <div><p className="ps-about-label">Leadership</p><h2 id="founder-title">Led by Tony Marks.</h2><p className="ps-about-lead">Tony has led this work from the first project: the Olympic Games, the NBA, the NFL, Virgin Atlantic.</p><p>He leads every Project Sapiens engagement personally, alongside building Hotline Sports and researching pronunciation intelligence.</p><a className="ps-about-link" href="/field-notes/">Read Tony’s Field Notes <ArrowUpRight size={19}/></a></div>
      </section>
      <section className="ps-about-partner" aria-labelledby="partner-title"><a className="ps-about-label" href="/openai-partner-network/">Member of the OpenAI Partner Network</a><h2 id="partner-title">Powerful technology.<br />Practical experience.</h2><p>Project Sapiens combines OpenAI technology with independent expertise in product strategy, design, and development. We help organizations turn new capabilities into products and workflows people can use.</p><a className="ps-about-link" href="/#solutions">Explore our solutions <ArrowUpRight size={19}/></a></section>
      <section className="ps-about-section" aria-labelledby="current-title"><p className="ps-about-label">05 / What we’re building</p><div><h2 id="current-title">Ideas with work behind them.</h2><div className="ps-about-work">{[
        ['Hotline Sports', 'Making sports schedules, broadcasts, and watch options easier to navigate.', '/#work', 'Explore the product'],
        ['Pronunciation intelligence', 'Exploring how speech systems can get one of the most human details right: people’s names.', '/field-notes/pronunciation-intelligence/', 'Inside the research'],
        ['Field Notes', 'Observations on AI, product design, and the decisions behind working systems.', '/field-notes/', 'Read the collection'],
      ].map(([title, body, href, label]) => <a href={href} key={title}><h3>{title}</h3><p>{body}</p><span>{label} <ArrowUpRight size={18}/></span></a>)}</div></div></section>
      <section className="ps-about-cta"><p className="ps-about-label">Work with us</p><h2>Something worth<br />building together?</h2><p>Project-based strategy and development, fractional AI leadership, and ongoing advisory.</p><a className="ps-about-button" href="/work-with-us/">Explore working together <ArrowUpRight size={20}/></a><a className="ps-about-link" href="/#contact">Let’s talk <ArrowUpRight size={18}/></a></section>
    </main>
    <CompanyFooter />
  </div>;
}
