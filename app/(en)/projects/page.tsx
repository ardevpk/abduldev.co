import { Contact } from '@/components/ui'
import { archive } from '@/content/archive'
import { pageMeta } from '@/lib/seo'

export const metadata = {
  ...pageMeta({ path: '/projects', title: 'Project archive', description: 'Earlier projects by Abdul Rehman, 2021 to 2024.' }),
  robots: { index: false, follow: true },
}

export default function Projects() {
  const total = archive.reduce((n, g) => n + g.items.length, 0)
  return (
    <>
      <header className="wrap page-head">
        <h1>Project archive</h1>
        <p className="lead">{total} earlier projects, from 2021 to 2024. Mostly Django and Python, with AI showing up more as the years go on.</p>
      </header>
      {archive.map((g) => (
        <section key={g.title} className="wrap section split">
          <h2>{g.title}</h2>
          <ul className="archive">
            {g.items.map((i) => (
              <li key={i.slug} id={i.slug}>
                <h3>{i.href ? <a href={i.href}>{i.name}</a> : i.name}</h3>
                <span className="meta">{i.year}</span>
                <p>{i.body}</p>
                <p className="meta">{i.stack}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Contact />
    </>
  )
}
