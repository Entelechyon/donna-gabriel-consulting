import type { Metadata } from 'next'
import { SITE_URL } from './site'

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Donna Gabriel Consulting, Melbourne' }
  return {
    title, description,
    alternates: { canonical: new URL(path, SITE_URL) },
    openGraph: {
      title, description, url: new URL(path, SITE_URL), siteName: 'Donna Gabriel Consulting',
      locale: 'en_AU', type: 'website', images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
