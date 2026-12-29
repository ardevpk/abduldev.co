import './globals.css'
import { Footer, Header } from '@/components/ui'

export const metadata = { title: 'Page not found | Abdul Rehman', robots: { index: false } }

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <Header />
        <main id="main" className="wrap page-head">
          <h1>That page isn’t here</h1>
          <p className="lead">It may have moved when I rebuilt the site. <a href="/">Go to the homepage</a>.</p>
        </main>
        <Footer />
      </body>
    </html>
  )
}
