'use client'

import { useEffect, useState } from 'react'
import { contact, enquirerTypes, enquiryTopics } from '@/content/site'
import { mailtoHref } from '@/lib/enquiry'

const empty = { name: '', email: '', phone: '', topic: '', who: '', message: '', website: '' }
type Status = 'idle' | 'sending' | 'sent' | 'failed'

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState<Status>('idle')
  const [problem, setProblem] = useState('')

  // A "Book for ..." button anywhere on the page picks that program here.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLElement>('[data-program]')
      const topic = enquiryTopics.find((item) => item.programId === link?.dataset.program)
      if (topic) setForm((current) => ({ ...current, topic: topic.value }))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const set = (field: keyof typeof empty) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }))

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setStatus('sending')
    setProblem('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (response.ok) {
        setStatus('sent')
        setForm(empty)
        return
      }
      const data = await response.json().catch(() => ({}))
      setProblem(response.status === 400 && data.error ? data.error : '')
      setStatus('failed')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Book or ask a question</p>
          <h2 className="h2 mt-3">Ready to come along?</h2>
          <p className="lede mt-4">
            Pick a program and tell Donna you’d like to come. She’ll reply with the next date and
            how to pay. Bookings are essential, so get in touch at least two days before.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a href={contact.phoneHref} className="group flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal-mist">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-display font-semibold">Call or text Donna</span>
                  <span className="text-xl underline-offset-4 group-hover:underline">{contact.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="group flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange-soft">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold">Email</span>
                  <span className="break-words text-xl underline-offset-4 group-hover:underline">{contact.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={contact.facebookAhe} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-pink-soft">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.3-1.6 1.6-1.6h1.5V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.4H8v3h2.500V21h3z" />
                  </svg>
                </span>
                <span>
                  <span className="block font-display font-semibold">Facebook</span>
                  <span className="text-xl underline-offset-4 group-hover:underline">After Hours Events Melbourne</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="rounded-[1.75rem] border-2 border-ink p-6 sm:p-8">
          {status === 'sent' ? (
            <div role="status" className="py-10 text-center">
              <h3 className="text-3xl font-bold">Thanks, your message is on its way to Donna.</h3>
              <p className="mt-3">
                If it’s about an event in the next two days, call or text{' '}
                <a href={contact.phoneHref} className="font-bold underline">{contact.phoneDisplay}</a> as well.
              </p>
              <button type="button" className="btn btn-quiet mt-6" onClick={() => setStatus('idle')}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <h3 className="text-2xl font-bold">Send Donna a message</h3>

              <div>
                <label htmlFor="enquiry-topic" className="label">What are you asking about?</label>
                <select id="enquiry-topic" required className="field" value={form.topic} onChange={set('topic')}>
                  <option value="" disabled>Choose one</option>
                  {enquiryTopics.map((topic) => (
                    <option key={topic.value} value={topic.value}>{topic.value}</option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-name" className="label">Your name</label>
                  <input id="enquiry-name" required autoComplete="name" className="field" value={form.name} onChange={set('name')} />
                </div>
                <div>
                  <label htmlFor="enquiry-who" className="label">
                    About you <span className="font-sans font-normal text-ink/60">(optional)</span>
                  </label>
                  <select id="enquiry-who" className="field" value={form.who} onChange={set('who')}>
                    <option value="">Choose one</option>
                    {enquirerTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-email" className="label">Email</label>
                  <input id="enquiry-email" type="email" required autoComplete="email" className="field" value={form.email} onChange={set('email')} />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="label">
                    Phone <span className="font-sans font-normal text-ink/60">(optional)</span>
                  </label>
                  <input id="enquiry-phone" type="tel" autoComplete="tel" className="field" value={form.phone} onChange={set('phone')} />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="label">Your message</label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={4}
                  className="field"
                  placeholder="For example: I’d like to come to the next After Hours night."
                  value={form.message}
                  onChange={set('message')}
                />
                <p className="mt-2 text-base text-ink/70">
                  Donna uses your details only to reply to you. Please leave private health details
                  out of this form.
                </p>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="enquiry-website">Leave this empty</label>
                <input id="enquiry-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>

              {status === 'failed' && (
                <div role="alert" className="rounded-xl bg-pink-soft p-4">
                  {problem ? (
                    <p className="font-bold">{problem}</p>
                  ) : (
                    <p>
                      <strong>That didn’t send, sorry.</strong> Your message is still here. You can{' '}
                      <a href={mailtoHref(contact.email, form)} className="font-bold underline">
                        send it from your own email
                      </a>{' '}
                      or call {contact.phoneDisplay}.
                    </p>
                  )}
                </div>
              )}

              <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send to Donna'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
