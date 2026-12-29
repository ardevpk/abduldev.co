import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Actions, Contact, JsonLd } from '@/components/ui'
import { services } from '@/content/services'
import { work } from '@/content/work'
import { breadcrumbLd, pageMeta, serviceLd } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))
const find = async (params: Props['params']) => {
  const { slug } = await params
  return services.find((s) => s.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const s = await find(params)
  return pageMeta({ path: `/services/${s.slug}`, title: s.title, description: s.description, ogTitle: s.h1 })
}

export default async function ServicePage({ params }: Props) {
  const s = await find(params)
  const path = `/services/${s.slug}`
  const example = work.find((w) => w.slug === s.work)
  return (
    <>
      <JsonLd data={serviceLd({ name: s.name, description: s.description, path })} />
      <JsonLd data={breadcrumbLd([{ name: 'Services', path: '/services' }, { name: s.name, path }])} />
      <header className="wrap page-head">
        <p className="meta"><Link href="/services">Services</Link> / {s.name}</p>
        <h1>{s.h1}</h1>
        <p className="lead">{s.intro}</p>
        <Actions />
      </header>
      <section className="wrap section split">
        <h2>Problems this fixes</h2>
        <dl className="defs">{s.problems.map((p) => <div key={p.problem}><dt>{p.problem}</dt><dd>{p.fix}</dd></div>)}</dl>
      </section>
      <section className="wrap section split">
        <h2>What you get</h2>
        <ul className="list">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
      </section>
      <section className="wrap section split">
        <h2>Tools I work with</h2>
        <div className="prose">
          <p>{s.tools.join(', ')}</p>
          {example && <p>See it in practice: <Link href={`/work/${example.slug}`}>{example.headline}</Link>.</p>}
        </div>
      </section>
      <section className="wrap section split">
        <h2>Common questions</h2>
        <dl className="defs">{s.faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
      </section>
      <Contact />
    </>
  )
}
