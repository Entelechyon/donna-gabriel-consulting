import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/after-hours', '/after-hours/first-visit', '/privacy'].map(path => ({ url: SITE_URL + path }))
}
