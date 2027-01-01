import assert from 'node:assert/strict'
import test from 'node:test'
import { tidy } from '../lib/tidy.ts'

const show = text => tidy(text).replaceAll('\u00a0', '_').replaceAll('\u2060', '^')

test('the start of a sentence stays with the words after it', () => {
  assert.equal(
    show('Social events for neurodiverse adults in Melbourne. Meet people and spend time together.'),
    'Social events for neurodiverse adults in Melbourne. Meet_people_and spend time_together.',
  )
  assert.equal(show('$50 a session in 2026, GST included. Ask Donna about 2027.'),
    '$50 a session in 2026, GST included. Ask_Donna_about_2027.')
})

test('the last line is never one word, and long words are left to wrap', () => {
  assert.equal(show('Certificate IV in Frontline Management'), 'Certificate IV in Frontline_Management')
  assert.equal(show('Read the internationalisation documentation'), 'Read the internationalisation documentation')
  assert.equal(show('After Hours Events'), 'After Hours Events')
})

test('nothing is added, removed or reordered', () => {
  const text = 'No. Anyone can book and pay for themselves. An invoice doesn’t guarantee funding.'
  assert.equal(tidy(text).replaceAll('\u00a0', ' '), text)
  assert.equal(show('Please cancel two days ahead. Last-minute cancellations are invoiced.'),
    'Please cancel two days ahead. Last-^minute_cancellations are_invoiced.')
  for (const part of tidy(text).split(' ')) assert.ok(part.length <= 26, part)
})
