import Link from 'next/link'
import { Actions, Contact, JsonLd } from '@/components/ui'
import { facts } from '@/content/site'
import { pageMeta, serviceLd } from '@/lib/seo'

const description = `Hire a senior AI engineer for voice agents, automation, custom CRMs and RAG. ${facts.years} years in software. Remote for the US, Canada, UK, Germany, Japan and China.`
export const metadata = pageMeta({ path: '/hire', title: 'Hire a Freelance AI Engineer: Voice, Agents & Automation', description })

const ways = [
  { t: 'Build me something', d: 'A voice agent, an automation or an internal tool, with a clear scope and a working version early.' },
  { t: 'Join my team', d: 'I work in your repo with your engineers on AI features, agents or backend.' },
  { t: 'Keep it running', d: 'Ongoing changes, monitoring and fixes for something I built, or something you inherited.' },
]
const steps = [
  { t: 'A 15-minute call', d: 'You describe the problem. I tell you if I can help.' },
  { t: 'A look at the process', d: 'I find where the time goes and what’s worth fixing first.' },
  { t: 'A first version', d: 'Small, working, and used by real people on your team.' },
  { t: 'Launch and tune', d: 'We go live, watch what happens and adjust.' },
]

export default function Hire() {
  return (
    <>
      <JsonLd data={serviceLd({ name: 'Freelance AI engineering', description, path: '/hire' })} />
      <header className="wrap page-head">
        <h1>Hire a senior AI engineer</h1>
        <p className="lead">I work remotely, in English, with companies in the US and Canada, and I’m open to projects in the UK, Germany, Japan and China.</p>
        <Actions />
      </header>
      <section className="wrap section split">
        <h2>Ways to work together</h2>
        <dl className="defs">{ways.map((i) => <div key={i.t}><dt>{i.t}</dt><dd>{i.d}</dd></div>)}</dl>
      </section>
      <section className="wrap section split">
        <h2>What happens next</h2>
        <ol className="defs">{steps.map((i) => <li key={i.t}><strong>{i.t}</strong><p>{i.d}</p></li>)}</ol>
      </section>
      <section className="wrap section split">
        <h2>Probably not a fit</h2>
        <div className="prose">
          <p>If you want the cheapest option, or AI for its own sake, I’m the wrong person. If you want something your team will still use next year, look at <Link href="/work">the work</Link> and get in touch.</p>
        </div>
      </section>
      <Contact title="Tell me what you need built" />
    </>
  )
}
