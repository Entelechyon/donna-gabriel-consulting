// Kept free of imports so the plain Node tests can load it. Same rule as lib/enquiry.ts.
const isEmail = (value: string) =>
  value.length <= 254 && /^[^\s@,;:<>\\()[\]"]+@[^\s@,;:<>\\()[\]"]+\.[^\s@,;:<>\\()[\]"]+$/.test(value)

export const payments = [
  'Bank transfer before the night',
  'Card or cash at the door',
  'Invoice my plan manager',
]

export type Spot = {
  night: string
  guest: string
  forSomeoneElse: boolean
  booker: string
  email: string
  phone: string
  supportWorker: boolean
  payment: string
  note: string
}

export type SpotErrors = Partial<Record<'night' | 'guest' | 'booker' | 'email' | 'phone' | 'payment' | 'note', string>>

export function validateSpot(raw: Record<string, unknown>, nights: string[]) {
  const read = (field: string) => typeof raw[field] === 'string' ? (raw[field] as string).trim() : ''
  const values: Spot = {
    night: read('night'),
    guest: read('guest'),
    forSomeoneElse: raw.forSomeoneElse === true,
    booker: read('booker'),
    email: read('email'),
    phone: read('phone'),
    supportWorker: raw.supportWorker === true,
    payment: read('payment'),
    note: read('note'),
  }
  const name = (value: string) => value.length > 0 && value.length <= 100 && !/[\r\n]/.test(value)
  const errors: SpotErrors = {}
  if (!nights.includes(values.night)) errors.night = 'Choose the night you’d like to come to.'
  if (!name(values.guest)) errors.guest = 'Enter the name of the person coming, up to 100 characters.'
  if (values.forSomeoneElse && !name(values.booker)) errors.booker = 'Enter your own name, up to 100 characters.'
  if (!isEmail(values.email)) errors.email = 'Enter one email address, like alex@example.com.'
  if (values.phone.length > 40 || /[\r\n]/.test(values.phone)) {
    errors.phone = 'Use up to 40 characters for your phone number or leave it blank.'
  }
  if (!payments.includes(values.payment)) errors.payment = 'Choose how you’d like to pay.'
  if (values.note.length > 1000) errors.note = 'Please shorten your note to 1,000 characters or fewer.'
  return { values, errors }
}

// The words Donna reads, whether they arrive from the form or as an email draft.
export function spotMessage(spot: Spot) {
  return [
    'Booking request for After Hours Events',
    '',
    `Night: ${spot.night}, 7pm to 10pm`,
    `Coming: ${spot.guest}`,
    ...(spot.forSomeoneElse ? [`Booked by: ${spot.booker}, with their permission`] : []),
    `Support worker coming too: ${spot.supportWorker ? 'Yes' : 'No'}`,
    `Paying by: ${spot.payment}`,
    ...(spot.phone ? [`Phone: ${spot.phone}`] : []),
    ...(spot.note ? ['', `Note: ${spot.note}`] : []),
  ].join('\r\n')
}
