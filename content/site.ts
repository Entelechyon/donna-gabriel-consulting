// Every fact and line of copy on the site lives here, so Donna's details
// change in one place. Program details come from the DGC Table of Services
// and flyers; confirm prices, days and venues each year before publishing.

export const contact = {
  phoneDisplay: '0414 250 932',
  phoneHref: 'tel:+61414250932',
  smsHref: 'sms:+61414250932',
  email: 'info@donnagabriel.com.au',
  abn: '39 897 178 146',
  facebookAhe: 'https://www.facebook.com/AfterHoursEventsMelbourne',
  linkedin: 'https://www.linkedin.com/in/donna-gabriel-34693812/',
  instagram: 'https://www.instagram.com/donna_gabriel/',
  discoveryCall: 'https://calendly.com/donna-donnagabriel-yy4/discovery-call',
}

export const nav = [
  { label: 'Programs', href: '#programs' },
  { label: 'Your first time', href: '#first-time' },
  { label: 'For families', href: '#families' },
  { label: 'About Donna', href: '#about' },
  { label: 'Questions', href: '#questions' },
]

export const benefits = [
  {
    title: 'Join in',
    body: 'Dance, sing, play games and chat. There is always something to do and someone to do it with.',
  },
  {
    title: 'Be social',
    body: 'Practise starting a conversation and finding things in common, with a guide in the room.',
  },
  {
    title: 'Build confidence',
    body: 'Have a go at new things at your own pace. It gets easier every time you come.',
  },
  {
    title: 'Feel welcome',
    body: 'Meet a kind, like-minded community. Come on your own or bring a support worker.',
  },
]

export type Program = {
  id: 'after-hours' | 'social-club' | 'dgcreative'
  name: string
  tag: string
  since: string
  who: string
  summary: string
  when: string
  where: string
  cost: string
  goodToKnow: string[]
  cta: string
}

export const programs: Program[] = [
  {
    id: 'after-hours',
    name: 'After Hours Events',
    tag: 'Once a month',
    since: 'Since 2012',
    who: 'For neurodiverse adults, 18 and over',
    summary:
      'A proper night out with music, dancing, singing and guided social activities. Meet new people, catch up with friends and practise social skills while you have fun.',
    when: 'Third Wednesday of every month, 7pm to 10pm',
    where:
      'Oakleigh Bowling Club, corner of Drummond and Logie Streets, Oakleigh. Use the Logie Street entry.',
    cost: '$40 entry, GST included',
    goodToKnow: [
      'RSVP by the Monday before.',
      'Eat dinner first. A light supper is provided.',
      'Drinks are at bar prices.',
      'Dress is neat casual.',
      'Pre-book your taxi or Uber home for 9:50pm from Logie Street.',
    ],
    cta: 'Book for After Hours',
  },
  {
    id: 'social-club',
    name: 'The Social Club',
    tag: 'Every week',
    since: 'Since 2014',
    who: 'For young people with recognised learning differences',
    summary:
      'A weekly get-together to build confidence, friendships and independence in a safe, guided setting. Activities and themes change, and some weeks we go out for dinner.',
    when: 'Most Thursdays, 7pm to 9pm',
    where:
      'Windana Youth Hub, 4-6 Station Street, Moorabbin. Dinner nights are at a venue we confirm that week.',
    cost: '$50 a session, GST included',
    goodToKnow: [
      'RSVP each week.',
      'Eat dinner first. A light supper is provided.',
      'Bring a named water bottle.',
      'On dinner nights you buy your own meal.',
    ],
    cta: 'Book for The Social Club',
  },
  {
    id: 'dgcreative',
    name: 'DGCreative Day Program',
    tag: 'A creative day',
    since: 'Since 2022',
    who: 'For adults with recognised learning differences',
    summary:
      'A full day of dance, drama, singing, art, reading and writing. We build relationships and teamwork through creative work, and grow health and independence along the way.',
    when: 'First, second and fourth Wednesday of the month, 10am to 3pm, during school terms',
    where: 'Emmanuel Studios, 44 Downing Street, Oakleigh',
    cost: '$250 a day, GST included',
    goodToKnow: [
      'Numbers are limited, so book ahead.',
      'Bring a named water bottle and a healthy lunch.',
      'Bring lots of enthusiasm.',
    ],
    cta: 'Book for DGCreative',
  },
]

export const firstTime = [
  {
    title: 'Say hello',
    body: 'Call, text or email Donna and tell her which program you like the look of. A parent, carer or support worker can get in touch for you.',
  },
  {
    title: 'Book your spot',
    body: 'Bookings are essential. RSVP at least two days before. For After Hours, RSVP by the Monday before.',
  },
  {
    title: 'Plan your trip',
    body: 'Getting there and home is up to you, so sort it out before the day. For After Hours, pre-book a taxi or Uber for 9:50pm.',
  },
  {
    title: 'Come and join in',
    body: 'Come on your own or bring a support worker. Donna guides every session, so you always know what is happening next.',
  },
]

export const agreements = [
  'Turn off screens and join in.',
  'Say yes to suggestions and have a go at different things.',
  'Find eye contact, a smile and a conversation.',
  'Listen more than we speak.',
  'Speak up, and speak kindly.',
  'Never lend or ask for money.',
  'If there is a problem, tell Donna straight away.',
]

export const familyFacts = [
  {
    title: 'Who runs it',
    body: 'Donna Gabriel plans and guides the sessions. She is a qualified teacher with a Certificate III in Sexuality and Intellectual Disability and more than a decade running these programs.',
  },
  {
    title: 'Independence, with support if wanted',
    body: 'People can take part on their own or bring a dedicated support worker. Transport is each person’s responsibility and is arranged before the event.',
  },
  {
    title: 'Paying',
    body: 'Pay before the session by bank transfer or PayID and Donna emails a receipt. At After Hours you can also pay at the door by card (a Square fee applies) or cash.',
  },
  {
    title: 'NDIS plans',
    body: 'Donna Gabriel Consulting is not a registered NDIS provider. With a service agreement in place, Donna can send invoices to a plan manager each month. Please check with your plan manager that this suits your plan.',
  },
  {
    title: 'Cancelling',
    body: 'Please cancel at least two days ahead. Last-minute cancellations are invoiced, except for illness or an emergency.',
  },
]

export const credentials = [
  'Bachelor of Education (Drama, Dance, English)',
  'Certificate IV in Training and Assessment',
  'Certificate III in Sexuality and Intellectual Disability',
  'Certificate IV in Frontline Management',
  'Level 1 Coach',
  'Australian Calisthenics National Champion Team Coach',
  'Australian Sports Medal, Gymnastics Australia',
]

export const beyond = {
  formats: [
    {
      title: 'One-to-one coaching',
      body: 'Social and relationship coaching shaped around one person and what they want from life.',
    },
    {
      title: 'Workshops and programs',
      body: 'Sessions designed for your organisation, school or community group, using drama, movement and conversation.',
    },
    {
      title: 'Speaking and MC',
      body: 'Presentations and event hosting with energy, humour and plenty of audience involvement.',
    },
  ],
  topics: [
    'Life values, dreams, goals and pathways',
    'Assertive, kind, clear communication',
    'Balancing safety and independence',
    'Happy, healthy teams and relationships',
    'Emotional, mental and physical health',
    'Personal care and self-esteem',
    'Preparing for change, special occasions and public speaking',
    'Conflict resolution and problem solving',
    'Reducing stress and managing time',
    'Romantic relationships, including sexuality and sexual health',
  ],
  flourish: [
    { step: 'Regulate', line: 'Find your rhythm, so you can respond instead of react.' },
    { step: 'Liberate', line: 'Let go of the old patterns that hold you back.' },
    { step: 'Reimagine', line: 'Picture who you are becoming and what is possible.' },
  ],
}

export const voices = [
  {
    quote: [
      'Donna has been a constant source of wisdom and grounding in my life. Not through judgement or telling me what to do, but through her presence, compassion, and the gentle way she guides me back to myself.',
      'She holds space like no one else, allowing clarity and truth to surface naturally. I’m endlessly grateful for the impact she’s had on my life.',
    ],
    name: 'Brooke L.',
    role: 'Client',
  },
  {
    quote: [
      'No matter if it’s in the classroom or the studio, Donna’s lessons are always engaging, challenging, inspiring, and genuinely enjoyable.',
      'In her supportive, judgment-free space, creativity thrives and teamwork comes naturally. Donna enriches lives every day and fun is always guaranteed.',
    ],
    name: 'Elana T.',
    role: 'Colleague',
  },
]

export const faqs = [
  {
    q: 'Who can come?',
    a: 'After Hours Events is for neurodiverse adults aged 18 and over. The Social Club is for young people with recognised learning differences. DGCreative is for adults with recognised learning differences. If you are not sure which one fits, ask Donna.',
  },
  {
    q: 'Can I bring a support worker?',
    a: 'Yes. You can come on your own or bring a dedicated support worker.',
  },
  {
    q: 'Do I need an NDIS plan?',
    a: 'No. Anyone can book and pay for themselves. Donna Gabriel Consulting is not a registered NDIS provider. With a service agreement in place, Donna can invoice a plan manager each month, so check with your plan manager first.',
  },
  {
    q: 'How do I pay?',
    a: 'Pay before the session by bank transfer or PayID. Donna sends the details when you book and emails a receipt. At After Hours you can also pay at the door by card (a Square fee applies) or cash.',
  },
  {
    q: 'What if I can’t make it?',
    a: 'Tell Donna at least two days ahead. Last-minute cancellations are invoiced, except for illness or an emergency.',
  },
  {
    q: 'How do I get there and home?',
    a: 'You organise your own transport before the event. For After Hours, drop-off and pick-up is at the Logie Street entry, and it helps to pre-book a taxi or Uber for 9:50pm.',
  },
  {
    q: 'Is there food?',
    a: 'A light supper is provided at After Hours and The Social Club. It isn’t dinner, so please eat before you come. For DGCreative, bring a healthy lunch.',
  },
  {
    q: 'How do I find out the next date?',
    a: 'Donna emails dates and reminders to everyone on her list and posts them on the After Hours Events Melbourne Facebook page. Ask to be added when you get in touch.',
  },
]

export const enquiryTopics = [
  { value: 'After Hours Events', programId: 'after-hours' },
  { value: 'The Social Club', programId: 'social-club' },
  { value: 'DGCreative Day Program', programId: 'dgcreative' },
  { value: 'Coaching, workshops or speaking', programId: 'beyond' },
  { value: 'Not sure yet', programId: 'unsure' },
]

export const enquirerTypes = [
  'I’d like to come along',
  'I’m a family member or carer',
  'I’m a support worker or coordinator',
  'I’m from an organisation',
]
