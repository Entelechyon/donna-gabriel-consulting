import assert from 'node:assert/strict'
import test from 'node:test'
import { validateEnquiry } from '../lib/enquiry.ts'
import { payments, spotMessage, validateSpot } from '../lib/spot.ts'

const nights = ['Wednesday 20 January 2027']
const spot = {
  night: nights[0], guests: [{ first: ' Sam ', last: 'Example' }], forSomeoneElse: true, booker: 'Alex Helper',
  email: 'alex@example.com', phone: '', supportWorker: true, payment: payments[1], note: '',
}

test('a booking request needs a listed night, a name, an email and a way to pay', () => {
  assert.deepEqual(Object.keys(validateSpot({}, nights).errors), ['night', 'guests', 'email', 'payment'])
  assert.deepEqual(validateSpot(spot, nights).errors, {})
  assert.ok(validateSpot({ ...spot, night: 'Wednesday 20 January 2026' }, nights).errors.night)
  assert.ok(validateSpot({ ...spot, booker: '' }, nights).errors.booker)
  assert.equal(validateSpot({ ...spot, forSomeoneElse: false, booker: '' }, nights).errors.booker, undefined)
  assert.ok(validateSpot({ ...spot, payment: 'Later' }, nights).errors.payment)
  // Everyone needs both names, because the roll is kept by first and last name.
  assert.ok(validateSpot({ ...spot, guests: [{ first: 'Sam', last: '' }] }, nights).errors.guests)
  assert.ok(validateSpot({ ...spot, guests: [{ first: 'Sam', last: 'Example' }, { first: '', last: 'Lee' }] }, nights).errors.guests)
  assert.deepEqual(validateSpot({ ...spot, guests: [{ first: 'Sam', last: 'Example' }, { first: '', last: '' }] }, nights).values.guests, ['Sam Example'])
})

test('the words Donna reads name the night, the guest, the helper and the payment', () => {
  const { values } = validateSpot({ ...spot, note: 'Uses the Logie Street gate' }, nights)
  const message = spotMessage(values)
  for (const line of ['Night: Wednesday 20 January 2027, 7pm to 10pm', 'Coming: Sam Example',
    'Booked by: Alex Helper, with their permission', 'Support worker coming too: Yes',
    'Paying by: Card or cash at the door', 'Note: Uses the Logie Street gate']) {
    assert.ok(message.includes(line), line)
  }
  // The same words pass the checks on the route that emails Donna.
  const house = spotMessage(validateSpot({ ...spot, guests: [
    { first: 'Sam', last: 'Example' }, { first: 'Kim', last: 'Lee', firstTime: true }, { first: 'Jo', last: 'Tran' },
  ] }, nights).values)
  for (const line of ['Coming (3 people):', '1. Sam Example', '2. Kim Lee (first time)', '3. Jo Tran']) assert.ok(house.includes(line), line)
  assert.deepEqual(validateEnquiry({
    name: values.booker, email: values.email, service: 'After Hours Events', onBehalf: true, message,
  }).errors, {})
})
