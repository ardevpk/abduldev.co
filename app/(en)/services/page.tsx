import { Contact, Rows } from '@/components/ui'
import { services } from '@/content/services'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  path: '/services',
  title: 'AI Automation, Voice Agent & Custom CRM Services',
  description: 'AI voice receptionists, Jane App booking agents, custom CRMs, n8n and GoHighLevel automation, and AI agent development from one senior engineer.',
})

export default function Services() {
  return (
    <>
      <section className="wrap page-head">
        <h1>Services</h1>
        <p className="lead">You work with me directly, from the first call to the last fix.</p>
      </section>
      <section className="wrap"><Rows items={services.map((s) => ({ name: s.name, short: s.short, href: `/services/${s.slug}` }))} /></section>
      <Contact />
    </>
  )
}
