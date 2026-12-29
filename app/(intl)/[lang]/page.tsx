import { notFound } from 'next/navigation'
import { Actions, JsonLd } from '@/components/ui'
import { locales } from '@/content/locales'
import { languageAlternates, pageMeta, personLd } from '@/lib/seo'

type Props = { params: Promise<{ lang: string }> }
const ogLocale: Record<string, string> = { de: 'de_DE', ja: 'ja_JP', zh: 'zh_CN' }

export async function generateMetadata({ params }: Props) {
  const { lang } = await params
  const l = locales[lang] ?? notFound()
  // The preview image uses a Latin font, so it stays in English.
  const meta = pageMeta({ path: l.path, title: l.title, description: l.description, locale: ogLocale[lang], ogTitle: 'AI voice agents and business automation' })
  return { ...meta, alternates: { ...meta.alternates, languages: languageAlternates } }
}

export default async function LocalePage({ params }: Props) {
  const l = locales[(await params).lang] ?? notFound()
  return (
    <>
      <JsonLd data={personLd} />
      <header className="wrap page-head">
        <h1>{l.h1}</h1>
        <p className="lead">{l.intro}</p>
        <Actions book={l.book} email={l.emailLabel} />
      </header>
      <section className="wrap section split">
        <h2>{l.servicesTitle}</h2>
        <dl className="defs">{l.services.map((s) => <div key={s.name}><dt>{s.name}</dt><dd>{s.body}</dd></div>)}</dl>
      </section>
      <section className="wrap section split"><h2>{l.proofTitle}</h2><ul className="list">{l.proof.map((p) => <li key={p}>{p}</li>)}</ul></section>
      <section className="wrap section split"><h2>{l.aboutTitle}</h2><div className="prose">{l.about.map((p) => <p key={p}>{p}</p>)}</div></section>
      <section className="contact wrap">
        <h2>{l.contactTitle}</h2>
        <p>{l.contact} {l.english}</p>
        <Actions book={l.book} email={l.emailLabel} />
      </section>
    </>
  )
}
