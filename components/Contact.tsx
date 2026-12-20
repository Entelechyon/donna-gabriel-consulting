import { mailSettings } from '@/lib/contact-mail'
import { EMAIL } from '@/lib/site'
import BookingLink from './BookingLink'
import ContactForm from './ContactForm'

export default function Contact() {
  const canSend = Boolean(mailSettings(process.env))
  return (
    <section id="contact" className="section-padding bg-mist" aria-labelledby="contact-title">
      <div className="container-custom grid gap-7 lg:gap-16 lg:grid-cols-2 items-start">
        <div>
          <h2 id="contact-title" className="section-title">Contact Donna</h2>
          <p className="lead mt-4">Ask about training, an event or anything you need to know before you decide.</p>
          <a className="text-link mt-2 text-lg" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <p className="text-gray-700 mt-2">Select the address to open your email app, or copy it into a new message.</p>
          <p className="text-gray-700 mt-3">Please leave out medical information, NDIS plan numbers and card details.</p>
          <a className="text-link" href="/privacy">How your information is used</a>
        </div>
        {canSend ? <ContactForm /> : (
          <div className="panel">
            <h3 className="text-2xl font-bold">Prefer a phone call?</h3>
            <p className="mt-3 mb-5">Arrange a free 30-minute chat with Donna about what you’re looking for.</p>
            <BookingLink type="chat" className="secondary-button" />
          </div>
        )}
      </div>
    </section>
  )
}
