export const SITE_URL = 'https://www.donnagabriel.com'
export const EMAIL = 'donna@donnagabriel.com.au'
export const AFTER_HOURS = 'https://www.facebook.com/AfterHoursEventsMelbourne'

export const links = [
  { name: 'Programs', href: '/#programs' },
  { name: 'After Hours Events', href: '/after-hours' },
  { name: 'First visit', href: '/after-hours/first-visit' },
  { name: 'For families', href: '/#families' },
  { name: 'About Donna', href: '/#about' },
]

export function enquiryLink(subject: string, body?: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
    (body ? `&body=${encodeURIComponent(body)}` : '')
}
