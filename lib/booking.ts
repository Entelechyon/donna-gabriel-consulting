export const conversations = {
  chat: {
    title: 'Have a chat with Donna',
    description: 'A free 30-minute phone call. Ask about events or talk through where to start.',
    fallback: 'Email about a free chat',
    request: 'Hi Donna, could we arrange a free 30-minute chat?',
  },
  training: {
    title: 'Discuss training',
    description: 'For individuals, families and support workers interested in social and relationship training.',
    fallback: 'Email about training',
    request: 'Hi Donna, I’d like to talk about social and relationship training. When would suit you?',
  },
  workshop: {
    title: 'Discuss a workshop',
    description: 'For schools and organisations. Talk about your group and what you’d like them to learn.',
    fallback: 'Email about a workshop',
    request: 'Hi Donna, could we arrange a time to discuss a workshop for our group?',
  },
}

export type Conversation = keyof typeof conversations

// Only accept complete public event links. A missing or duplicated destination
// must never send visitors to the wrong calendar or an account sign-in screen.
export function bookingLinks(env: Record<string, string | undefined>) {
  const valid = (input?: string) => {
    const url = input?.trim().replace(/\/$/, '')
    return url && /^https:\/\/cal\.com\/[a-z0-9_-]+\/[a-z0-9_-]+$/i.test(url) ? url : null
  }
  const links = {
    chat: valid(env.CAL_CHAT_URL),
    training: valid(env.CAL_TRAINING_URL),
    workshop: valid(env.CAL_WORKSHOP_URL),
  }
  const values = Object.values(links)
  for (const key of Object.keys(links) as Conversation[]) {
    if (values.filter(url => url === links[key]).length > 1) links[key] = null
  }
  return links
}
