'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact } from '@/content/site'
import { enquiryLink } from '@/lib/site'
import { MOST, payments, spotMessage, validateSpot, type SpotErrors } from '@/lib/spot'

const control = 'field mt-2'
const label = 'font-display font-semibold'
const link = 'font-bold underline underline-offset-4'

// A booking request for one After Hours night. With email sending switched on
// it goes straight to Donna. Without it, the same details open as an email
// draft, so the form is useful either way. Nothing is stored on the website.
export default function SpotForm({ nights, canSend }: { nights: string[]; canSend: boolean }) {
  const [ready, setReady] = useState(false)
  const [forSomeoneElse, setForSomeoneElse] = useState(false)
  const [people, setPeople] = useState(1)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'drafted' | 'failed'>('idle')
  const [errors, setErrors] = useState<SpotErrors>({})
  const [draft, setDraft] = useState('')
  const [attempt, setAttempt] = useState(0)
  const pending = useRef(false)
  const feedback = useRef<HTMLParagraphElement>(null)

  // The fields are in the page from the start, so they show straight away. The
  // button waits for its handler, and the form posts, so personal details can
  // never become a GET query. The email link beside it works without scripts.
  useEffect(() => setReady(true), [])
  useEffect(() => {
    const first = Object.keys(errors)[0]
    if (first) document.getElementById('spot-' + first)?.focus()
    else if (status !== 'idle' && status !== 'sending') feedback.current?.focus()
    // Only after a press of the button, never while someone is typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt, status])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const checked = validateSpot({
      ...Object.fromEntries(data),
      guests: Array.from({ length: people }, (_, row) => ({
        first: data.get(`first-${row}`), last: data.get(`last-${row}`), firstTime: data.has(`new-${row}`),
      })),
      forSomeoneElse: data.has('forSomeoneElse'),
      supportWorker: data.get('supportWorker') === 'yes',
    }, nights)
    setErrors(checked.errors)
    setAttempt(count => count + 1)
    if (Object.keys(checked.errors).length) {
      setStatus('idle')
      return
    }

    const spot = checked.values
    const message = spotMessage(spot)
    const sender = spot.forSomeoneElse ? spot.booker : spot.guests[0]
    const mailto = enquiryLink(`Booking for After Hours Events, ${spot.night}`, message)
    setDraft(mailto)
    if (!canSend) {
      setStatus('drafted')
      window.location.href = mailto
      return
    }

    pending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: sender,
          email: spot.email,
          phone: spot.phone,
          service: 'After Hours Events',
          onBehalf: spot.forSomeoneElse,
          message,
        }),
      })
      const result = await response.json()
      if (response.ok && result.sent === true) {
        form.reset()
        setForSomeoneElse(false)
        setPeople(1)
        setStatus('sent')
      } else {
        setStatus('failed')
      }
    } catch {
      setStatus('failed')
    } finally {
      pending.current = false
    }
  }

  function attributes(name: keyof SpotErrors) {
    return {
      id: 'spot-' + name,
      name,
      className: control,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `spot-${name}-error` : undefined,
    }
  }

  function error(name: keyof SpotErrors) {
    return errors[name] && <p id={`spot-${name}-error`} className="mt-2 font-bold text-pink">{errors[name]}</p>
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate
      onChange={event => {
        if (status === 'sent' || status === 'drafted') setStatus('idle')
        // A message goes away as soon as its field is changed.
        const name = (event.target as EventTarget as HTMLInputElement).name
        const field = (/^(first|last)-/.test(name) ? 'guests' : name) as keyof SpotErrors
        if (errors[field]) setErrors(({ [field]: _fixed, ...rest }) => rest)
      }}
      className="min-w-0 rounded-[1.75rem] border-2 border-ink bg-white p-6 sm:p-8">
      <fieldset disabled={status === 'sending'} className="min-w-0 space-y-5">
        <div>
          <label htmlFor="spot-night" className={label}>Which night?</label>
          <select {...attributes('night')} defaultValue={nights[0]} required>
            {nights.map(night => <option key={night}>{night}</option>)}
          </select>
          {error('night')}
        </div>
        <fieldset aria-describedby={errors.guests ? 'spot-guests-error' : undefined}>
          <legend className={label}>Who’s coming?</legend>
          <p className="mt-1 text-ink/75">First and last name for each person, so Donna can add them to the&nbsp;list.</p>
          {Array.from({ length: people }, (_, row) => (
            <div key={row} className="mt-3 grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={row ? `spot-first-${row}` : 'spot-guests'} className="text-base">
                  First name{people > 1 && <span className="sr-only">, person {row + 1}</span>}
                </label>
                <input id={row ? `spot-first-${row}` : 'spot-guests'} name={`first-${row}`} className="field mt-1"
                  autoComplete={row || forSomeoneElse ? 'off' : 'given-name'} aria-invalid={Boolean(errors.guests)} />
              </div>
              <div>
                <label htmlFor={`spot-last-${row}`} className="text-base">
                  Last name{people > 1 && <span className="sr-only">, person {row + 1}</span>}
                </label>
                <input id={`spot-last-${row}`} name={`last-${row}`} className="field mt-1"
                  autoComplete={row || forSomeoneElse ? 'off' : 'family-name'} aria-invalid={Boolean(errors.guests)} />
              </div>
              <label className="col-span-2 -mt-1 flex min-h-11 cursor-pointer items-center gap-3 text-base">
                <input type="checkbox" name={`new-${row}`} className="h-5 w-5 shrink-0" />
                First time at After Hours
              </label>
            </div>
          ))}
          {error('guests')}
          <div className="mt-2 flex flex-wrap gap-x-6">
            {people < MOST && (
              <button type="button" className="text-link" onClick={() => setPeople(people + 1)}>
                + Add another person
              </button>
            )}
            {people > 1 && (
              <button type="button" className="text-link" onClick={() => setPeople(people - 1)}>
                Remove the last one
              </button>
            )}
          </div>
        </fieldset>
        <label className="flex min-h-12 cursor-pointer items-start gap-3">
          <input type="checkbox" name="forSomeoneElse" className="mt-1 h-5 w-5 shrink-0"
            checked={forSomeoneElse} onChange={event => setForSomeoneElse(event.target.checked)} />
          I’m booking for someone else, with their&nbsp;permission.
        </label>
        {forSomeoneElse && (
          <div>
            <label htmlFor="spot-booker" className={label}>Your name</label>
            <input {...attributes('booker')} autoComplete="name" required />
            {error('booker')}
          </div>
        )}
        <div>
          <label htmlFor="spot-email" className={label}>Email for Donna’s&nbsp;reply</label>
          <input {...attributes('email')} type="email" autoComplete="email" required />
          {error('email')}
        </div>
        <div>
          <label htmlFor="spot-phone" className={label}>Phone (optional)</label>
          <input {...attributes('phone')} type="tel" autoComplete="tel" />
          {error('phone')}
        </div>
        <fieldset>
          <legend className={label}>Is a support worker coming&nbsp;too?</legend>
          <div className="mt-2 flex gap-8">
            {['No', 'Yes'].map(answer => (
              <label key={answer} className="flex min-h-12 cursor-pointer items-center gap-3">
                <input type="radio" name="supportWorker" value={answer.toLowerCase()}
                  defaultChecked={answer === 'No'} className="h-5 w-5" />
                {answer}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset id="spot-payment" tabIndex={-1} aria-describedby={errors.payment ? 'spot-payment-error' : undefined}>
          <legend className={label}>How would you like to pay?</legend>
          <p className="mt-1 text-ink/75">Entry is $40 for each person.</p>
          <div className="mt-2">
            {payments.map(payment => (
              <label key={payment} className="flex min-h-12 cursor-pointer items-center gap-3">
                <input type="radio" name="payment" value={payment} className="h-5 w-5 shrink-0" required />
                {payment}
              </label>
            ))}
          </div>
          {error('payment')}
        </fieldset>
        <div>
          <label htmlFor="spot-note" className={label}>Anything Donna should know?&nbsp;(optional)</label>
          <p className="mt-1 text-ink/75">Please leave out medical, NDIS plan and card&nbsp;details.</p>
          <textarea {...attributes('note')} rows={3} />
          {error('note')}
        </div>
        <button type="submit" className="primary-button w-full" disabled={!ready || status === 'sending'}>
          {status === 'sending' ? 'Sending…' : canSend ? 'Send to Donna' : 'Open my booking email'}
        </button>
        <p className="text-ink/75">
          {canSend
            ? 'This sends your booking request to Donna by email. '
            : 'This opens an email with your details filled in. Press send in your email app. '}
          <a href="/privacy" target="_blank" rel="noopener noreferrer" className={link}>
            Privacy (opens in a new tab)
          </a>
        </p>
      </fieldset>
      <noscript>
        <p className="mt-4 font-bold">This form needs scripts switched on. You can email, call or text Donna instead.</p>
      </noscript>
      <div role="status">
        {status === 'sent' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 font-bold text-green-900">
            Thanks. Donna&nbsp;has&nbsp;your booking request. Your&nbsp;place&nbsp;is booked once she&nbsp;replies.
          </p>
        )}
        {status === 'drafted' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 font-bold text-green-900">
            Your email app should have opened. Press send there to reach Donna. Nothing opened?{' '}
            <a className={link} href={draft}>Try the email again</a>, or call or text Donna
            on <a className={`whitespace-nowrap ${link}`} href={contact.phoneHref}>{contact.phoneDisplay}</a>.
          </p>
        )}
        {status === 'failed' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 text-red-800">
            Sorry, that didn’t send. Your details are still above.{' '}
            <a className={link} href={draft}>Open them as an email to Donna</a>, or call or text her
            on <a className={`whitespace-nowrap ${link}`} href={contact.phoneHref}>{contact.phoneDisplay}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
