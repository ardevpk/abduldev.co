import '../../globals.css'
import { notFound } from 'next/navigation'
import { Footer } from '@/components/ui'
import { locales } from '@/content/locales'
import { site } from '@/content/site'

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(locales).map((lang) => ({ lang }))

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const l = locales[(await params).lang] ?? notFound()
  return (
    <html lang={l.lang}>
      <body>
        <header className="header wrap"><a className="brand" href={l.path}>{site.name}</a></header>
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
