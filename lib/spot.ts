// Kept free of imports so the plain Node tests can load it. Same rule as lib/enquiry.ts.
const isEmail = (value: string) =>
  value.length <= 254 && /^[^\s@,;:<>\\()[\]"]+@[^\s@,;:<>\\()[\]"]+\.[^\s@,;:<>\\()[\]"]+$/.test(value)

export const MOST = 10 // people on one booking
const FIRST_TIME = ' (first time)'

export const payments = [
  'Bank transfer before the night',
  'Card or cash at the door',
  'Invoice my plan manager',
]

export type Spot = {
  night: string
  guests: string[] // each person's first and last name, for the roll
  forSomeoneElse: boolean
  booker: string
  email: string
  phone: string
  supportWorker: boolean
  payment: string
  note: string
}

export type SpotErrors = Partial<Record<'night' | 'guests' | 'booker' | 'email' | 'phone' | 'payment' | 'note', string>>

export function validateSpot(raw: Record<string, unknown>, nights: string[]) {
  const read = (field: string) => typeof raw[field] === 'string' ? (raw[field] as string).trim() : ''
  const { missingName, ...values }: Spot & { missingName: boolean } = {
    night: read('night'),
    // Rows left completely empty are ignored. At most ten people a booking.
    guests: (Array.isArray(raw.guests) ? raw.guests : [])
      .map(person => {
        const part = (key: string) => {
          const value = person && typeof person === 'object' ? (person as Record<string, unknown>)[key] : ''
          return typeof value === 'string' ? value.trim() : ''
        }
        const isNew = person && typeof person === 'object' && (person as Record<string, unknown>).firstTime === true
        return { first: part('first'), last: part('last'), isNew }
      })
      .filter(person => person.first || person.last)
      .slice(0, MOST)
      .map(person => `${person.first} ${person.last}`.trim() + (person.isNew ? FIRST_TIME : '')),
    missingName: (Array.isArray(raw.guests) ? raw.guests : []).some(person => {
      const filled = (key: string) =>
        typeof (person as Record<string, unknown> | null)?.[key] === 'string' && ((person as Record<string, string>)[key]).trim() !== ''
      return filled('first') !== filled('last')
    }),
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
  if (!values.guests.length || missingName || !values.guests.every(guest => name(guest.replace(FIRST_TIME, '')))) {
    errors.guests = 'Enter a first and last name for each person coming.'
  }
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
    ...(spot.guests.length === 1
      ? [`Coming: ${spot.guests[0]}`]
      : [`Coming (${spot.guests.length} people):`, ...spot.guests.map((guest, index) => `${index + 1}. ${guest}`)]),
    ...(spot.forSomeoneElse ? [`Booked by: ${spot.booker}, with their permission`] : []),
    `Support worker coming too: ${spot.supportWorker ? 'Yes' : 'No'}`,
    `Paying by: ${spot.payment}`,
    ...(spot.phone ? [`Phone: ${spot.phone}`] : []),
    ...(spot.note ? ['', `Note: ${spot.note}`] : []),
  ].join('\r\n')
}
