// Only enter information approved for publication. Empty values show the
// enquiry state. Keep these facts shared between the listing and the guide.
type EventDetails = {
  flyer: string | null
  dates: string[]
  venue: string | null
  access: string | null
  cost: string | null
  squareUrl: string | null
}

export const event: EventDetails = {
  flyer: null, // 2027 flyer, local path under public, e.g. /after-hours/flyer.pdf
  dates: ['Third Wednesday of every month, 7pm to 10pm'], // Date and start and end times in Melbourne, one line per event
  venue: 'Oakleigh Bowling Club, corner of Drummond and Logie Streets, Oakleigh', // Venue, street address and suburb
  access: null, // Step-free route, accessible toilet and any barriers
  cost: '$40 entry, GST included. A light supper is provided and drinks are at bar prices.', // Approved price and inclusions
  squareUrl: null, // Approved hosted Square booking link for the listed event
}

export function bookingUrl(details: EventDetails) {
  if (!details.dates.some(date => date.trim()) || !details.venue?.trim() || !details.cost?.trim()) return null
  const url = details.squareUrl?.trim()
  return url && /^https:\/\/(?:square\.link|checkout\.square\.site|[a-z0-9-]+\.square\.site)\/[a-z0-9_/-]+(?:\?[^\s#]+)?$/i.test(url)
    ? url : null
}

type Stop = {
  title: string
  question: string
  fact: string | null
  photoLabel: string
  photo: { src: string; alt: string; width: number; height: number } | null
}

export const visit: Stop[] = [
  {
    title: 'Getting there',
    question: 'Where can I get dropped off? Which entrance should I use?',
    fact: 'Drop-off and pick-up is at the Logie Street entry. Pre-book a taxi or Uber home for 9:50pm.', // Transport, parking, drop-off point and entrance
    photoLabel: 'Street entrance',
    photo: null,
  },
  {
    title: 'When you arrive',
    question: 'Who do I look for? What happens in the first few minutes? Can I watch before joining in?',
    fact: null, // Check-in, first activity and choice of participation
    photoLabel: 'Welcome area',
    photo: null,
  },
  {
    title: 'Moving around',
    question: 'Is there a step-free route to the room? Where are the accessible toilets?',
    fact: event.access,
    photoLabel: 'Route into the room',
    photo: null,
  },
  {
    title: 'Sound and lighting',
    question: 'Will there be music, sudden noises or flashing lights? How busy might the room get?',
    fact: null, // Sound, light, seating and expected crowd levels
    photoLabel: 'Inside the room',
    photo: null,
  },
  {
    title: 'Taking a break',
    question: 'Is there a quieter place to sit? Can I step outside and come back in?',
    fact: null, // Actual break options, boundaries and re-entry
    photoLabel: 'Break options',
    photo: null,
  },
  {
    title: 'Heading home',
    question: 'Can I leave early? Which exit should I use, and where can someone meet me?',
    fact: null, // Finish, departure and pick-up
    photoLabel: 'Exit and pick-up point',
    photo: null,
  },
]
