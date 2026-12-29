import { Contact, JsonLd } from '@/components/ui'
import { facts } from '@/content/site'
import { pageMeta, personLd } from '@/lib/seo'

export const metadata = pageMeta({
  path: '/about',
  title: `About: ${facts.years} Years in Software, Now AI for Real Businesses`,
  description: `Senior AI engineer with ${facts.years} years in software. Enterprise background, led engineering teams, helped build Lumi AI (${facts.raised} seed). LLM work since 2022.`,
})

const timeline = [
  { t: 'First, plain software', d: 'Web apps, APIs and cloud infrastructure, mostly in Python and Django. Some of it inside large companies, some for startups.' },
  { t: 'Then teams and scale', d: 'I led engineers and scaled products before AI could write a line for us.' },
  { t: 'Late 2022, ChatGPT', d: `I started using AI to build faster, then to build new things: agents, search over company documents, AI features in SaaS products. One of them, Lumi AI, raised a ${facts.raised} seed round.` },
  { t: 'Now, businesses with phones ringing', d: `Voice agents for ${facts.clinics} clinics and ${facts.trades} construction and auto repair companies. Internal tools for local teams in Indiana and Pittsburgh.` },
]

export default function About() {
  return (
    <>
      <JsonLd data={personLd} />
      <header className="wrap page-head">
        <h1>I was shipping software before AI could help</h1>
        <p className="lead">{facts.years} years in, I use it every day. I still read every line.</p>
      </header>
      <section className="wrap section split">
        <h2>How I got here</h2>
        <dl className="defs">{timeline.map((i) => <div key={i.t}><dt>{i.t}</dt><dd>{i.d}</dd></div>)}</dl>
      </section>
      <section className="wrap section split">
        <h2>Why local businesses</h2>
        <div className="prose">
          <p>A small company feels good software right away. The phone gets answered. The Friday report is already done.</p>
          <p>The savings are easy to see too. Teams that spent thousands of dollars a year on subscriptions now pay about {facts.serverCost} a month for servers. Together, the systems I’ve built have brought in leads worth more than $750,000.</p>
        </div>
      </section>
      <section className="wrap section split">
        <h2>How code gets shipped</h2>
        <div className="prose">
          <p>AI writes some of the code. It never gets the final say. Each change goes through automated checks, and every line is reviewed before it’s merged.</p>
        </div>
      </section>
      <section className="wrap section split">
        <h2>Certifications</h2>
        <ul className="list">
          <li>CrewAI, multi-agent systems</li>
          <li>LangChain Academy, building agents</li>
        </ul>
      </section>
      <Contact />
    </>
  )
}
