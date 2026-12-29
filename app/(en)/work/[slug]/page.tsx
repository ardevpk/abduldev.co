import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Contact, JsonLd } from '@/components/ui'
import { services } from '@/content/services'
import { work } from '@/content/work'
import { breadcrumbLd, pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => work.map(({ slug }) => ({ slug }))
const find = async (params: Props['params']) => {
  const { slug } = await params
  return work.find((w) => w.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const w = await find(params)
  return pageMeta({ path: `/work/${w.slug}`, title: w.title, description: w.description, ogTitle: w.headline })
}

export default async function CaseStudyPage({ params }: Props) {
  const w = await find(params)
  const service = services.find((s) => s.slug === w.service)!
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: 'Work', path: '/work' }, { name: w.name, path: `/work/${w.slug}` }])} />
      <article>
        <header className="wrap page-head">
          <p className="meta"><Link href="/work">Work</Link> / {w.meta}</p>
          <h1>{w.headline}</h1>
        </header>
        <section className="wrap section split"><h2>The problem</h2><div className="prose"><p>{w.problem}</p></div></section>
        <section className="wrap section split">
          <h2>What I built</h2>
          <dl className="defs">{w.built.map((b) => <div key={b.title}><dt>{b.title}</dt><dd>{b.body}</dd></div>)}</dl>
        </section>
        {w.hard && <section className="wrap section split"><h2>The hard part</h2><div className="prose"><p>{w.hard}</p></div></section>}
        {w.result && <section className="wrap section split"><h2>Where it stands</h2><div className="prose"><p>{w.result}</p></div></section>}
        <section className="wrap section split">
          <h2>Built with</h2>
          <div className="prose">
            <p>{w.stack.join(', ')}</p>
            <p>Need something like this? See <Link href={`/services/${service.slug}`}>{service.name}</Link>.</p>
          </div>
        </section>
      </article>
      <Contact />
    </>
  )
}
