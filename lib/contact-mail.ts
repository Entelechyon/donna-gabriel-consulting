import type { Enquiry } from './enquiry'

// Shared by the server component at build time and the POST handler at runtime.
// Keep credentials entirely out of client props.
export function mailSettings(env: Record<string, string | undefined>, defaultTo: string) {
  const host = env.EMAIL_HOST?.trim()
  const user = env.EMAIL_USER?.trim()
  const pass = env.EMAIL_PASS
  const from = env.EMAIL_FROM?.trim() || user
  const to = env.EMAIL_TO?.trim() || defaultTo
  const port = Number(env.EMAIL_PORT || (env.EMAIL_SECURE === 'true' ? 465 : 587))
  const secure = env.EMAIL_SECURE ? env.EMAIL_SECURE === 'true' : port === 465

  if (!host || /[\s/@]/.test(host) || !user || !pass?.trim() || !from || !to) return null
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null
  if (env.EMAIL_SECURE && !['true', 'false'].includes(env.EMAIL_SECURE)) return null
  if ((port === 465 && !secure) || (port === 587 && secure)) return null
  if (![from, to].every(address => /^[^\s,;<>@]+@[^\s,;<>@]+\.[^\s,;<>@]+$/.test(address))) return null

  return {
    from,
    to,
    transport: {
      host, port, secure, requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 10000,
    },
  }
}

export function enquiryMail(
  settings: { from: string; to: string },
  enquiry: Enquiry,
) {
  return {
    from: settings.from,
    to: settings.to,
    replyTo: enquiry.email,
    subject: `Website enquiry — ${enquiry.service || 'General enquiry'}`,
    text: [
      `Name: ${enquiry.name}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone || 'Not supplied'}`,
      ...(enquiry.onBehalf ? ['Enquiring on behalf of someone else'] : []),
      '',
      enquiry.message,
    ].join('\n'),
  }
}
