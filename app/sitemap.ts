import type { MetadataRoute } from 'next'
import { locales } from '@/content/locales'
import { services } from '@/content/services'
import { work } from '@/content/work'
import { abs, languageAlternates } from '@/lib/seo'

// /projects and the résumé are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { languages: languageAlternates }
  return [
    { url: abs('/'), alternates: languages },
    ...Object.values(locales).map((l) => ({ url: abs(l.path), alternates: languages })),
    ...['/work', '/services', '/about', '/hire'].map((p) => ({ url: abs(p) })),
    ...work.map((w) => ({ url: abs(`/work/${w.slug}`) })),
    ...services.map((s) => ({ url: abs(`/services/${s.slug}`) })),
  ]
}
