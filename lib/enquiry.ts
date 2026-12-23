import { enquirerTypes, enquiryTopics } from '@/content/site'

export type Enquiry = {
  name: string
  email: string
  phone: string
  topic: string
  who: string
  message: string
}

export type EnquiryResult = { ok: true; enquiry: Enquiry } | { ok: false; error: string }

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export function parseEnquiry(input: unknown): EnquiryResult {
  const data = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>

  // "website" is a hidden field that people never see. Only bots fill it in.
  if (text(data.website, 200)) return { ok: false, error: 'Rejected.' }

  const enquiry: Enquiry = {
    name: text(data.name, 120),
    email: text(data.email, 200),
    phone: text(data.phone, 40),
    topic: text(data.topic, 80),
    who: text(data.who, 80),
    message: text(data.message, 4000),
  }

  if (!enquiry.name) return { ok: false, error: 'Please add your name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return { ok: false, error: 'Please add an email address so Donna can reply.' }
  }
  if (!enquiryTopics.some((topic) => topic.value === enquiry.topic)) {
    return { ok: false, error: 'Please choose what you are asking about.' }
  }
  if (enquiry.who && !enquirerTypes.includes(enquiry.who)) enquiry.who = ''
  if (!enquiry.message) return { ok: false, error: 'Please add a short message.' }

  return { ok: true, enquiry }
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function enquiryEmail(enquiry: Enquiry) {
  const rows: [string, string][] = [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone || 'Not given'],
    ['Asking about', enquiry.topic],
    ['Who', enquiry.who || 'Not given'],
  ]
  // Strip line breaks so nothing typed into the form can add email headers.
  const subject = `Website enquiry: ${enquiry.topic} (${enquiry.name})`.replace(/[\r\n]+/g, ' ')
  const plain = [...rows.map(([label, value]) => `${label}: ${value}`), '', enquiry.message].join('\n')
  const html = [
    ...rows.map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`),
    `<p>${escapeHtml(enquiry.message).replace(/\n/g, '<br>')}</p>`,
  ].join('\n')
  return { subject, plain, html }
}

export function mailtoHref(to: string, enquiry: Partial<Enquiry>) {
  const subject = `Website enquiry${enquiry.topic ? `: ${enquiry.topic}` : ''}`
  const body = [
    enquiry.message,
    '',
    enquiry.name,
    enquiry.phone,
    enquiry.who,
  ]
    .filter((line, index) => index < 2 || Boolean(line))
    .join('\n')
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.trim())}`
}
