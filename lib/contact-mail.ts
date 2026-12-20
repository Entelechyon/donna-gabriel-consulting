import type { Enquiry } from './enquiry'

// Server only. The page uses a boolean at build time and the API checks again
// at request time. A preview must explicitly configure its own recipient.
export function mailSettings(env: Record<string, string | undefined>) {
  const apiKey = env.RESEND_API_KEY?.trim()
  const from = env.CONTACT_FROM_EMAIL?.trim()
  const to = env.CONTACT_TO_EMAIL?.trim()
  if (!apiKey || /\s/.test(apiKey) || !from || !to) return null
  const address = /^[^\s,;:<>@"]+@[^\s,;:<>@"]+\.[^\s,;:<>@"]+$/
  if (!address.test(from) || !address.test(to)) return null
  if (env.VERCEL_ENV === 'preview' && to.toLowerCase() === 'donna@donnagabriel.com.au') return null

  return { apiKey, from, to }
}

type Settings = NonNullable<ReturnType<typeof mailSettings>>

export async function sendEnquiry(
  settings: Settings,
  enquiry: Enquiry,
  request: typeof fetch = fetch,
): Promise<boolean> {
  const mail = {
    from: settings.from,
    to: [settings.to],
    reply_to: enquiry.email,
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

  try {
    const response = await request('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${settings.apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'DonnaGabrielWebsite/1.0',
      },
      body: JSON.stringify(mail),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) return false
    const result = await response.json()
    return typeof result?.id === 'string' && result.id.trim().length > 0
  } catch {
    // A timeout can happen after acceptance. Don't retry automatically, expose
    // provider errors or log the enquiry or credentials.
    return false
  }
}
