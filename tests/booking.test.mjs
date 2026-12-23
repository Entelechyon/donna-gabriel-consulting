import assert from 'node:assert/strict'
import test from 'node:test'
import { bookingLinks, conversations } from '../lib/booking.ts'
import { bookingUrl, event, visit } from '../lib/after-hours.ts'
import { enquiryLink } from '../lib/site.ts'

const links = {
  CAL_CHAT_URL: 'https://cal.com/test-user/chat/',
  CAL_TRAINING_URL: 'https://cal.com/test-user/training',
  CAL_WORKSHOP_URL: 'https://cal.com/test-user/workshop',
}

test('each conversation maps to its own direct Cal.com event', () => {
  assert.deepEqual(bookingLinks(links), {
    chat: 'https://cal.com/test-user/chat',
    training: links.CAL_TRAINING_URL, workshop: links.CAL_WORKSHOP_URL,
  })
  assert.deepEqual(Object.values(conversations).map(c => c.title), [
    'Have a chat with Donna', 'Discuss training', 'Discuss a workshop',
  ])
})

test('one missing or unusable link does not break the other conversations', () => {
  for (const value of [undefined, '', 'https://cal.com/profile', 'https://cal.com.example.org/a/b', 'https://cal.com/a/b?test=1', 'http://cal.com/name/chat']) {
    const result = bookingLinks({ ...links, CAL_CHAT_URL: value })
    assert.equal(result.chat, null)
    assert.equal(result.training, links.CAL_TRAINING_URL)
    assert.equal(result.workshop, links.CAL_WORKSHOP_URL)
  }
  assert.deepEqual(bookingLinks({ ...links, CAL_CHAT_URL: links.CAL_TRAINING_URL }), {
    chat: null, training: null, workshop: links.CAL_WORKSHOP_URL,
  })
})

test('email drafts preserve the selected questions without sending them', () => {
  const questions = [visit[0].question, visit[3].question].join('\r\n')
  const link = new URL(enquiryLink('Noise & access', questions))
  assert.equal(link.protocol, 'mailto:')
  assert.equal(link.searchParams.get('subject'), 'Noise & access')
  assert.equal(link.searchParams.get('body'), questions)
})

test('a payment link requires the advertised date, venue, price and a valid hosted URL', () => {
  const full = { ...event, dates: ['test only'], cost: 'test only', venue: 'test only', squareUrl: 'https://square.link/u/test' }
  assert.equal(bookingUrl(full), full.squareUrl)
  for (const change of [{dates: []}, {cost: null}, {venue: ''}, {squareUrl: null}, {squareUrl: 'https://square.link.example.org/u/test'}]) {
    assert.equal(bookingUrl({ ...full, ...change }), null)
  }
})
