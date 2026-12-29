import Link from 'next/link'
import { site } from '@/content/site'
import { locales } from '@/content/locales'

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function Actions({ book = 'Book a 15-minute call', email = site.email }: { book?: string; email?: string }) {
  return (
    <div className="actions">
      <a className="button" href={site.booking}>{book}</a>
      <a className="link" href={`mailto:${site.email}`}>{email}</a>
    </div>
  )
}

export function Header() {
  return (
    <header className="header wrap">
      <Link className="brand" href="/">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/services">Services</Link>
        <Link href="/about">About</Link>
        <Link href="/hire">Hire me</Link>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <p>{site.name}, senior AI engineer</p>
      <ul>
        <li><a href={`mailto:${site.email}`}>Email</a></li>
        <li><a href={site.linkedin}>LinkedIn</a></li>
        <li><a href={site.github}>GitHub</a></li>
        <li><Link href="/" hrefLang="en">English</Link></li>
        {Object.values(locales).map((l) => (
          <li key={l.lang}><a href={l.path} hrefLang={l.lang} lang={l.lang}>{l.label}</a></li>
        ))}
      </ul>
    </footer>
  )
}

export function Contact({ title = 'What does your team waste the most time on?' }: { title?: string }) {
  return (
    <section className="contact wrap" id="contact">
      <h2>{title}</h2>
      <p>Tell me in a few lines. I’ll tell you whether it’s worth automating, even when the answer is no.</p>
      <Actions />
    </section>
  )
}

export function Rows({ items }: { items: { name: string; short: string; meta?: string; href: string }[] }) {
  return (
    <ul className="rows">
      {items.map((i) => (
        <li key={i.name}>
          <h3><Link href={i.href}>{i.name}</Link></h3>
          <div>
            <p>{i.short}</p>
            {i.meta && <p className="meta">{i.meta}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}
