'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { topics, validateEnquiry, type FieldErrors } from '@/lib/enquiry'
import { contact } from '@/content/site'
import { EMAIL, enquiryLink } from '@/lib/site'

const control = 'field mt-2'

export default function ContactForm() {
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [draft, setDraft] = useState(`mailto:${EMAIL}`)
  const pending = useRef(false)
  const feedback = useRef<HTMLParagraphElement>(null)

  // Leave the email address available without JS. Only offer the form once
  // its handler is attached, so personal details can never become a GET query.
  useEffect(() => setReady(true), [])
  // A "Book for ..." button elsewhere on the page picks that program here.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const topic = (event.target as HTMLElement).closest<HTMLElement>('[data-topic]')?.dataset.topic
      const select = document.getElementById('service') as HTMLSelectElement | null
      if (topic && select && topics.includes(topic)) select.value = topic
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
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

    // If the send fails, the visitor can open the same message as an email draft.
    const { name, phone, service, message } = checked.values
    setDraft(enquiryLink(
      `Website enquiry: ${service || 'General enquiry'}`,
      [message, '', name, phone].filter((line, index) => index < 2 || line).join('\r\n'),
    ))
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
    return errors[name] && <p id={name + '-error'} className="mt-2 font-bold text-pink">{errors[name]}</p>
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate
      onChange={() => { if (status === 'sent') setStatus('idle') }}
      className="min-w-0 rounded-[1.75rem] border-2 border-ink bg-white p-6 sm:p-8">
      <h3 className="mb-3 text-2xl font-bold">Send Donna a&nbsp;message</h3>
      <p className="mb-5">Please leave out medical, NDIS plan and card details.{' '}
        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-link">
          Privacy (opens in a new tab)
        </a>
      </p>
      <fieldset disabled={status === 'sending'} className="min-w-0 space-y-5">
        <div>
          <label htmlFor="name" className="font-display font-semibold">Your name (required)</label>
          <input {...attributes('name')} autoComplete="name" required />
          {error('name')}
        </div>
        <div>
          <label htmlFor="email" className="font-display font-semibold">Your email (required)</label>
          <input {...attributes('email')} type="email" autoComplete="email" required />
          {error('email')}
        </div>
        <div>
          <label htmlFor="phone" className="font-display font-semibold">Your phone (optional)</label>
          <input {...attributes('phone')} type="tel" autoComplete="tel" />
          {error('phone')}
        </div>
        <div>
          <label htmlFor="service" className="font-display font-semibold">Topic (optional)</label>
          <select {...attributes('service')}>
            <option value="">Not sure yet</option>
            {topics.map(topic => <option key={topic}>{topic}</option>)}
          </select>
          {error('service')}
        </div>
        <label className="flex min-h-12 gap-3 items-start cursor-pointer">
          <input type="checkbox" name="onBehalf" className="mt-1 h-5 w-5 shrink-0" />
          I’m asking for someone else with their permission&nbsp;(optional).
        </label>
        <div>
          <label htmlFor="message" className="font-display font-semibold">Message (required, up to 3,000&nbsp;characters)</label>
          <textarea {...attributes('message')} rows={5} required />
          {error('message')}
        </div>
        <button type="submit" className="primary-button w-full" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send to Donna'}
        </button>
      </fieldset>
      <div role="status">
        {status === 'sent' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 text-green-900">
            Thanks. Your&nbsp;message&nbsp;has been sent. This&nbsp;doesn’t reserve a place at an&nbsp;event.
          </p>
        )}
        {status === 'failed' && (
          <p ref={feedback} tabIndex={-1} className="mt-4 text-red-800">
            Sorry, that didn’t send. Your message is still above.{' '}
            <a className="font-bold underline underline-offset-4" href={draft}>Open it as an email to Donna</a>, or call or text her
            on <a className="whitespace-nowrap font-bold underline underline-offset-4" href={contact.phoneHref}>{contact.phoneDisplay}</a>.
          </p>
        )}
      </div>
    </form>
  )
}
