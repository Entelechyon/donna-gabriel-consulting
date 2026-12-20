'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { topics, validateEnquiry, type FieldErrors } from '@/lib/enquiry'
import { EMAIL } from '@/lib/site'

const control = 'block mt-2 w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-3 text-base'

export default function ContactForm() {
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const pending = useRef(false)
  const feedback = useRef<HTMLParagraphElement>(null)

  // Leave the email address available without JS. Only offer the form once
  // its handler is attached, so personal details can never become a GET query.
  useEffect(() => setReady(true), [])
  useEffect(() => {
    const first = Object.keys(errors)[0]
    if (first) document.getElementById(first)?.focus()
    else if (status === 'sent' || status === 'failed') feedback.current?.focus()
  }, [errors, status])

  if (!ready) return null

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const checked = validateEnquiry({
      ...Object.fromEntries(data),
      onBehalf: data.has('onBehalf'),
    })
    setErrors(checked.errors)
    if (Object.keys(checked.errors).length) {
      setStatus('idle')
      return
    }

    pending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checked.values),
      })
      const result = await response.json()
      if (response.status === 400 && result.errors) {
        setErrors(result.errors)
        setStatus('idle')
      } else if (response.ok && result.sent === true) {
        form.reset()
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

  function attributes(name: keyof FieldErrors) {
    return {
      id: name,
      name,
      className: control,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? name + '-error' : undefined,
    }
  }

  function error(name: keyof FieldErrors) {
    return errors[name] && <p id={name + '-error'} className="mt-2 text-red-800">{errors[name]}</p>
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate
      onChange={() => { if (status === 'sent') setStatus('idle') }}
      className="min-w-0 bg-white rounded-xl p-5 sm:p-8 shadow-md">
      <h3 className="text-2xl font-bold mb-3">Send a message</h3>
      <p className="mb-5">Please leave out medical, NDIS plan and card details.{' '}
        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-link">
          Privacy (opens in a new tab)
        </a>
      </p>
      <fieldset disabled={status === 'sending'} className="min-w-0 space-y-5">
        <div>
          <label htmlFor="name" className="font-medium">Your name (required)</label>
          <input {...attributes('name')} autoComplete="name" required />
          {error('name')}
        </div>
        <div>
          <label htmlFor="email" className="font-medium">Your email (required)</label>
          <input {...attributes('email')} type="email" autoComplete="email" required />
          {error('email')}
        </div>
        <div>
          <label htmlFor="phone" className="font-medium">Your phone (optional)</label>
          <input {...attributes('phone')} type="tel" autoComplete="tel" />
          {error('phone')}
        </div>
        <div>
          <label htmlFor="service" className="font-medium">Topic (optional)</label>
          <select {...attributes('service')}>
            <option value="">Not sure yet</option>
            {topics.map(topic => <option key={topic}>{topic}</option>)}
          </select>
          {error('service')}
        </div>
        <label className="flex min-h-12 gap-3 items-start cursor-pointer">
          <input type="checkbox" name="onBehalf" className="mt-1 h-5 w-5 shrink-0" />
          I’m asking for someone else with their permission (optional).
        </label>
        <div>
          <label htmlFor="message" className="font-medium">Message (required, up to 3,000 characters)</label>
          <textarea {...attributes('message')} rows={5} required />
          {error('message')}
        </div>
        <button type="submit" className="primary-button w-full" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </fieldset>
      <div role="status">
        {status === 'sent' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 text-green-900">
            Thanks. Your message has been sent. This doesn’t reserve a place at an event.
          </p>
        )}
        {status === 'failed' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 text-red-800">
            We couldn’t confirm delivery. Your message is still above. Copy it and email{' '}
            <a className="text-link [overflow-wrap:anywhere]" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
