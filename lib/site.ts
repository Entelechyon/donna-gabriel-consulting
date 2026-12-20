export const SITE_URL = 'https://www.donnagabriel.com'
export const EMAIL = 'donna@donnagabriel.com.au'
export const AFTER_HOURS = 'https://www.facebook.com/AfterHoursEventsMelbourne'
export const CALENDAR = 'https://calendly.com/donna-donnagabriel-yy4/discovery-call'

export const links = [
  { name: 'After Hours Events', href: '/after-hours' },
  { name: 'Services', href: '/#services' },
  { name: 'About Donna', href: '/#about' },
  { name: 'Approach', href: '/#methodology' },
  { name: 'Contact', href: '/#contact' },
]

export function enquiryLink(subject: string, body?: string) {
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
    (body ? `&body=${encodeURIComponent(body)}` : '')
}
