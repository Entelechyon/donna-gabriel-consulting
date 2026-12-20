import assert from 'node:assert/strict'
import test from 'node:test'
import { validateEnquiry } from '../lib/enquiry.ts'
import { mailSettings, sendEnquiry } from '../lib/contact-mail.ts'

const env = {
  RESEND_API_KEY: 'test',
  CONTACT_FROM_EMAIL: 'website@mail.example.org',
  CONTACT_TO_EMAIL: 'inbox@example.org',
}
const enquiry = { name: ' Alex ', email: 'alex@example.com', message: 'When is the next event?' }

test('incomplete or malformed settings never enable the form', () => {
  for (const bad of [
    {}, { ...env, RESEND_API_KEY: ' ' }, { ...env, RESEND_API_KEY: 'bad key' },
    { ...env, CONTACT_FROM_EMAIL: undefined }, { ...env, CONTACT_TO_EMAIL: undefined },
    { ...env, CONTACT_FROM_EMAIL: 'no domain' }, { ...env, CONTACT_TO_EMAIL: 'one@a.io, two@b.io' },
    { ...env, CONTACT_FROM_EMAIL: 'name@a.io\r\nBcc: one@b.io' },
  ]) {
    assert.equal(mailSettings(bad), null)
  }
})

test('the preview cannot accidentally use Donna’s production recipient', () => {
  const live = { ...env, CONTACT_TO_EMAIL: ' Donna@donnagabriel.com.au ' }
  assert.equal(mailSettings({ ...live, VERCEL_ENV: 'preview' }), null)
  assert.equal(mailSettings({ ...live, VERCEL_ENV: 'production' }).to, live.CONTACT_TO_EMAIL.trim())
  assert.equal(mailSettings({ ...env, VERCEL_ENV: 'preview' }).to, env.CONTACT_TO_EMAIL)
})

test('short questions are welcome without a phone, topic or on-behalf flag', () => {
  const { values, errors } = validateEnquiry(enquiry)
  assert.deepEqual(errors, {})
  assert.equal(values.name, 'Alex')
  assert.equal(values.phone, '')
  assert.equal(values.onBehalf, false)
  assert.equal(values.service, '')
})

test('missing and invalid fields produce specific errors in form order', () => {
  assert.deepEqual(Object.keys(validateEnquiry(null).errors), ['name', 'email', 'message'])
  const { errors } = validateEnquiry({
    name: '  ', email: ['invalid'], phone: '1'.repeat(41), service: 'unknown', message: 'a'.repeat(3001),
  })
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'phone', 'service', 'message'])
  assert.ok(validateEnquiry({ ...enquiry, message: '   ' }).errors.message)
})

test('only one reply address is allowed and the subject uses a recognised topic', () => {
  for (const email of ['hello', 'a@b.c, d@e.org', 'a@b.c\r\nCc: d@e.org', 'Alex <a@b.c>']) {
    assert.ok(validateEnquiry({ ...enquiry, email }).errors.email)
  }
  assert.ok(validateEnquiry({ ...enquiry, service: 'Speaking\nOther' }).errors.service)
})

test('Resend receives one plain-text enquiry with a trusted sender and a visitor reply address', async () => {
  const { values, errors } = validateEnquiry({
    ...enquiry, onBehalf: true, service: 'After Hours Events', message: 'Is there a quiet area?',
    from: 'other@example.org', to: 'elsewhere@example.org',
  })
  assert.deepEqual(errors, {})
  const requests = []
  const accepted = await sendEnquiry(mailSettings(env), values, async (url, options) => {
    requests.push({ url, options })
    return Response.json({ id: 'mocked-message' })
  })
  assert.equal(accepted, true)
  assert.equal(requests.length, 1)
  const { url, options } = requests[0]
  assert.equal(url, 'https://api.resend.com/emails')
  assert.equal(options.method, 'POST')
  assert.equal(options.headers.Authorization, 'Bearer ' + env.RESEND_API_KEY)
  assert.equal(options.headers['Content-Type'], 'application/json')
  assert.ok(options.signal instanceof AbortSignal)
  assert.equal(options.cache, 'no-store')
  assert.equal(options.redirect, 'error')
  const mail = JSON.parse(options.body)
  assert.deepEqual(mail.to, [env.CONTACT_TO_EMAIL])
  assert.equal(mail.from, env.CONTACT_FROM_EMAIL)
  assert.equal(mail.reply_to, enquiry.email)
  assert.match(mail.subject, /After Hours Events/)
  assert.match(mail.text, /on behalf/)
  assert.match(mail.text, /quiet area/)
  assert.ok(!('html' in mail))
})

test('only a successful response with a provider message ID confirms submission', async () => {
  const { values } = validateEnquiry(enquiry)
  for (const response of [
    Response.json({ message: 'Rejected' }, { status: 403 }),
    Response.json({ id: 'error-id' }, { status: 429 }),
    Response.json({ id: ' ' }), Response.json({}), new Response('invalid JSON'),
  ]) {
    assert.equal(await sendEnquiry(mailSettings(env), values, async () => response), false)
  }
})

test('an ambiguous network failure never triggers an automatic resend', async () => {
  let calls = 0
  const accepted = await sendEnquiry(mailSettings(env), validateEnquiry(enquiry).values, async () => {
    calls++
    throw new DOMException('Timed out', 'TimeoutError')
  })
  assert.equal(calls, 1)
  assert.equal(accepted, false)
})
