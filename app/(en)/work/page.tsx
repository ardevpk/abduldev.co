import { Contact, Rows } from '@/components/ui'
import { alsoWorked, work } from '@/content/work'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  path: '/work',
  title: 'AI Voice Agent & Automation Case Studies',
  description: 'Real projects: AI receptionists for clinics, a Pittsburgh contractor’s back office, and custom software that replaced expensive subscriptions.',
})

export default function Work() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Work</h1>
        <p className="lead">A short list on purpose. Clients are described, not named, because their operations are their business.</p>
      </section>
      <section className="wrap"><Rows items={[...work.map((w) => ({ ...w, href: `/work/${w.slug}` })), ...alsoWorked]} /></section>
      <Contact />
    </>
  )
}
