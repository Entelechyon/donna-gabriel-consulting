import assert from 'node:assert/strict'
import test from 'node:test'
import { validateEnquiry } from '../lib/enquiry.ts'
import { payments, spotMessage, validateSpot } from '../lib/spot.ts'

const nights = ['Wednesday 20 January 2027']
const spot = {
  night: nights[0], guest: ' Sam Example ', forSomeoneElse: true, booker: 'Alex Helper',
  email: 'alex@example.com', phone: '', supportWorker: true, payment: payments[1], note: '',
}

test('a booking request needs a listed night, a name, an email and a way to pay', () => {
  assert.deepEqual(Object.keys(validateSpot({}, nights).errors), ['night', 'guest', 'email', 'payment'])
  assert.deepEqual(validateSpot(spot, nights).errors, {})
  assert.ok(validateSpot({ ...spot, night: 'Wednesday 20 January 2026' }, nights).errors.night)
  assert.ok(validateSpot({ ...spot, booker: '' }, nights).errors.booker)
  assert.equal(validateSpot({ ...spot, forSomeoneElse: false, booker: '' }, nights).errors.booker, undefined)
  assert.ok(validateSpot({ ...spot, payment: 'Later' }, nights).errors.payment)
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
  assert.deepEqual(validateEnquiry({
    name: values.booker, email: values.email, service: 'After Hours Events', onBehalf: true, message,
  }).errors, {})
})
