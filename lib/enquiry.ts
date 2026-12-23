export const topics = [
  'After Hours Events',
  'The Social Club',
  'DGCreative Day Program',
  'Coaching',
  'Workshops',
  'Speaking',
  'Have a chat with Donna',
  'General Enquiry',
]

export type Enquiry = {
  name: string
  email: string
  phone: string
  service: string
  onBehalf: boolean
  message: string
}

export type FieldErrors = Partial<Record<keyof Enquiry, string>>

// A single address for Reply-To. Display names and lists are not accepted.
export function isEmail(value: string) {
  return value.length <= 254 && /^[^\s@,;:<>\\()[\]"]+@[^\s@,;:<>\\()[\]"]+\.[^\s@,;:<>\\()[\]"]+$/.test(value)
}

export function validateEnquiry(input: unknown) {
  const raw: Record<string, unknown> =
    input && typeof input === 'object' && !Array.isArray(input) ? input as Record<string, unknown> : {}
  const read = (field: string) => typeof raw[field] === 'string' ? raw[field].trim() : ''
  const values: Enquiry = {
    name: read('name'),
    email: read('email'),
    phone: read('phone'),
    service: read('service'),
    onBehalf: raw.onBehalf === true,
    message: read('message'),
  }
  const errors: FieldErrors = {}
  if (!values.name || values.name.length > 100 || /[\r\n]/.test(values.name)) {
    errors.name = 'Enter a name Donna can use, up to 100 characters.'
  }
  if (!isEmail(values.email)) {
    errors.email = 'Enter one email address, like alex@example.com.'
  }
  if (values.phone.length > 40 || /[\r\n]/.test(values.phone)) {
    errors.phone = 'Use up to 40 characters for your phone number or leave it blank.'
  }
  if (values.service && !topics.includes(values.service)) {
    errors.service = 'Choose a topic from the list or leave it blank.'
  }
  if (!values.message) {
    errors.message = 'Write a short message or question for Donna.'
  } else if (values.message.length > 3000) {
    errors.message = 'Please shorten your message to 3,000 characters or fewer.'
  }
  return { values, errors }
}
