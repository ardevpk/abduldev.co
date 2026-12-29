import type { Metadata } from 'next'
import { site } from '@/content/site'
import { locales } from '@/content/locales'

export const abs = (path: string) => (path === '/' ? site.url : `${site.url}${path}`)

export const languageAlternates = {
  en: abs('/'),
  ...Object.fromEntries(Object.values(locales).map((l) => [l.lang, abs(l.path)])),
  'x-default': abs('/'),
}

export function pageMeta(p: { path: string; title: string; description: string; locale?: string; ogTitle?: string }): Metadata {
  const image = `/og?t=${encodeURIComponent(p.ogTitle ?? p.title)}`
  return {
    metadataBase: new URL(site.url),
    title: `${p.title} | ${site.name}`,
    description: p.description,
    authors: [{ name: site.name, url: site.url }],
    alternates: { canonical: abs(p.path) },
    openGraph: {
      type: 'website',
      url: abs(p.path),
      siteName: site.name,
      title: p.title,
      description: p.description,
      locale: p.locale ?? 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: p.ogTitle ?? p.title }],
    },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
  }
}

const personId = `${site.url}/#person`

export const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: site.url,
  jobTitle: 'Senior AI Engineer',
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  knowsAbout: ['AI voice agents', 'AI receptionists', 'Business process automation', 'AI agents', 'Retrieval-augmented generation', 'Custom CRM development', 'n8n', 'GoHighLevel', 'Python'],
}

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: site.url,
  name: site.name,
  inLanguage: ['en', ...Object.values(locales).map((l) => l.lang)],
  publisher: { '@id': personId },
}

export const serviceLd = (s: { name: string; description: string; path: string }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  url: abs(s.path),
  provider: { '@type': 'Person', '@id': personId, name: site.name, url: site.url },
  areaServed: ['United States', 'Canada', 'United Kingdom', 'Germany', 'Japan', 'China'].map((name) => ({ '@type': 'Country', name })),
})

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.name, item: abs(i.path) })),
})
