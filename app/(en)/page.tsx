import Link from 'next/link'
import { Call } from '@/components/Call'
import { Actions, Contact, JsonLd, Rows } from '@/components/ui'
import { facts, proof, site } from '@/content/site'
import { services } from '@/content/services'
import { alsoWorked, work } from '@/content/work'
import { languageAlternates, pageMeta, personLd, websiteLd } from '@/lib/seo'

const meta = pageMeta({
  path: '/',
  title: 'AI Engineer for Voice Agents & Business Automation',
  description: `Senior AI engineer for hire. Voice receptionists for ${facts.clinics} clinics, custom CRMs and automation that save local businesses time and money.`,
})
export const metadata = { ...meta, alternates: { ...meta.alternates, languages: languageAlternates } }

export default function Home() {
  return (
    <>
      <JsonLd data={personLd} />
      <JsonLd data={websiteLd} />

      <section className="hero wrap">
        <div>
          <h1>I build software that picks up the phone, so your team doesn’t have to.</h1>
          <p className="lead">
            I’m {site.name}, a senior AI engineer. I build voice receptionists, internal tools and automations for
            clinics, contractors and growing companies.
          </p>
          <Actions />
        </div>
        <Call />
      </section>

      <section className="wrap" aria-label="Results">
        <ul className="proof">
          {proof.map((p) => (
            <li key={p.label}><strong>{p.value}</strong> <span>{p.label}</span></li>
          ))}
        </ul>
      </section>

      <section className="wrap section">
        <h2>Recent work</h2>
        <Rows items={[...work.map((w) => ({ ...w, href: `/work/${w.slug}` })), ...alsoWorked]} />
      </section>

      <section className="wrap section">
        <h2>What I can build for you</h2>
        <Rows items={services.map((s) => ({ name: s.name, short: s.short, href: `/services/${s.slug}` }))} />
      </section>

      <section className="wrap section split">
        <h2>Before the AI part</h2>
        <div className="prose">
          <p>I’ve been a software engineer for {facts.years} years. I worked in large companies, led engineering teams, and helped build Lumi AI, which raised a {facts.raised} seed round.</p>
          <p>When ChatGPT arrived in late 2022, I started building with it. First to ship faster, then to put AI inside the products themselves.</p>
          <p>Today I mostly help local businesses in Indiana, Pittsburgh and across the US and Canada. Same engineering, but now I hear from the person whose day got easier.</p>
          <p><Link href="/about">More about me</Link></p>
        </div>
      </section>

      <Contact />
    </>
  )
}
