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
  flyer: '/after-hours/flyer-2027.jpg', // 2027 flyer, local path under public, e.g. /after-hours/flyer.pdf
  dates: [
    'Third Wednesday of every month, 7pm to 10pm',
    '2027: 20 January, 17 February, 17 March, 21 April, 19 May, 16 June, 21 July, 18 August, 15 September, 20 October, 17 November, 15 December',
  ], // Date and start and end times in Melbourne, one line per event
  venue: 'Oakleigh Bowling Club, corner of Drummond and Logie Streets, Oakleigh', // Venue, street address and suburb
  access: 'There is a step-free route from the Logie Street gate into the room, and the toilets are accessible. The Drummond Street gate has four steps with a handrail.', // Step-free route, accessible toilet and any barriers
  cost: '$40 entry, GST included. A light supper is provided and drinks are at bar prices.', // Approved price and inclusions
  squareUrl: null, // Approved hosted Square booking link for the listed event
}

// The 2027 flyer's dates, used to show the next one on the homepage.
export const eventDays = [
  '2027-01-20', '2027-02-17', '2027-03-17', '2027-04-21', '2027-05-19', '2027-06-16',
  '2027-07-21', '2027-08-18', '2027-09-15', '2027-10-20', '2027-11-17', '2027-12-15',
]

const written = new Intl.DateTimeFormat('en-AU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

// The event days still to come in Melbourne, written out, soonest first.
export function upcomingEventDays(now: Date = new Date()) {
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Melbourne' }).format(now)
  return eventDays.filter(date => date >= today).map(date => written.format(new Date(date + 'T12:00:00Z')))
}

// The next event day, or null once the list runs out.
export function nextEventDay(now: Date = new Date()) {
  return upcomingEventDays(now)[0] ?? null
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
  // A link to Google Street View. Google allows links and embeds, not saved screenshots.
  streetView?: { href: string; label: string }[]
}

const streetView = (lat: number, lng: number, heading: number) =>
  `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lng}&heading=${heading}`
const logieGate = { href: streetView(-37.894471, 145.0899568, 232), label: 'See the Logie Street side on Google Street View' }
const drummondGate = { href: streetView(-37.894966, 145.0904679, 295), label: 'See the Drummond Street gate on Google Street View' }

export const visit: Stop[] = [
  {
    title: 'Getting there',
    question: 'Where can I get dropped off? Which entrance should I use?',
    fact: 'There are two gates and you can be dropped off at either. The Logie Street gate has a ramp and no steps, and it’s where most taxis pull up. The Drummond Street gate has four steps with a handrail. The outside lights are turned on for every event. Pre-book a taxi or Uber home for 9:50pm.', // Transport, parking, drop-off point and entrance
    photoLabel: 'Street entrance',
    photo: null,
    streetView: [logieGate, drummondGate],
  },
  {
    title: 'When you arrive',
    question: 'Who do I look for? What happens in the first few minutes? Can I watch before joining in?',
    fact: 'Look for Donna or Elana, her main helper, when you come in. Pete and Zane are usually there to help too. Light music will be playing while people arrive. Say hello, pay if you haven’t already, and get a drink from the bar if you’d like one. There’s a whiteboard where you can write a song request. Once most people are here, Donna stops the music to welcome everyone and might start a game. You can watch for as long as you like. Nobody has to join in.', // Check-in, first activity and choice of participation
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
    fact: 'There is music all evening. A couple of small party lights spin, and they’re usually pointed at a corner. They don’t flash, and Donna is happy to turn them off if you ask. The room is large, so it doesn’t usually feel crowded.', // Sound, light, seating and expected crowd levels
    photoLabel: 'Inside the room',
    photo: null,
  },
  {
    title: 'Taking a break',
    question: 'Is there a quieter place to sit? Can I step outside and come back in?',
    fact: 'The bar area is quieter, and you can sit there if the main room gets too much. You can also sit outside and come back in whenever you like.', // Actual break options, boundaries and re-entry
    photoLabel: 'Break options',
    photo: null,
  },
  {
    title: 'Heading home',
    question: 'Can I leave early? Which exit should I use, and where can someone meet me?',
    fact: 'You can leave whenever you like, by either gate. The Drummond Street gate has four steps with a handrail, and the Logie Street gate has none. Whoever is picking you up can come inside to meet you, or park on Logie Street.', // Finish, departure and pick-up
    photoLabel: 'Exit and pick-up point',
    photo: null,
    streetView: [logieGate],
  },
]
