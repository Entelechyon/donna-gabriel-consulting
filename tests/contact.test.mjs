import assert from 'node:assert/strict'
import test from 'node:test'
import { validateEnquiry } from '../lib/enquiry.ts'
import { mailSettings, enquiryMail } from '../lib/contact-mail.ts'

const recipient = 'inbox@example.org'
const smtp = { EMAIL_HOST: 'mail.example.org', EMAIL_USER: 'office@example.org', EMAIL_PASS: 'test' }
const enquiry = { name: ' Alex ', email: 'alex@example.com', message: 'When is the next event?' }

test('missing or malformed mail settings disable the form', () => {
  for (const env of [
    {}, { ...smtp, EMAIL_PASS: ' ' }, { ...smtp, EMAIL_HOST: '' },
    { ...smtp, EMAIL_PORT: '587abc' }, { ...smtp, EMAIL_SECURE: 'maybe' },
    { ...smtp, EMAIL_SECURE: 'false', EMAIL_PORT: '465' },
    { ...smtp, EMAIL_USER: 'not-an-address' }, { ...smtp, EMAIL_TO: 'invalid' },
  ]) {
    assert.equal(mailSettings(env, recipient), null)
  }
})

test('transport requires TLS using either STARTTLS or implicit TLS', () => {
  const config = mailSettings(smtp, recipient)
  assert.equal(config.transport.port, 587)
  assert.equal(config.transport.secure, false)
  assert.equal(config.transport.requireTLS, true)
  assert.equal(config.to, recipient)
  const tls = mailSettings({ ...smtp, EMAIL_PORT: '465' }, recipient)
  assert.equal(tls.transport.secure, true)
  assert.equal(tls.transport.port, 465)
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

test('a support worker can enquire without providing participant details', () => {
  const { values, errors } = validateEnquiry({
    ...enquiry, onBehalf: true, service: 'After Hours Events', message: 'Is there a quiet area?',
  })
  assert.deepEqual(errors, {})
  const settings = mailSettings({ ...smtp, EMAIL_FROM: 'forms@example.org', EMAIL_TO: 'test@example.org' }, recipient)
  const mail = enquiryMail(settings, values)
  assert.equal(mail.to, 'test@example.org')
  assert.equal(mail.from, 'forms@example.org')
  assert.equal(mail.replyTo, enquiry.email)
  assert.match(mail.subject, /After Hours Events/)
  assert.match(mail.text, /on behalf/)
  assert.match(mail.text, /quiet area/)
  assert.ok(!('html' in mail))
})
