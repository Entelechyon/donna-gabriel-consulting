import { mailSettings } from '@/lib/contact-mail'
import { EMAIL } from '@/lib/site'
import CalendlyButton from './CalendlyButton'
import ContactForm from './ContactForm'

export default function Contact() {
  const canSend = Boolean(mailSettings(process.env, EMAIL))

  return (
    <section id="contact" className="section-padding bg-gray-light" aria-labelledby="contact-title">
      <div className="container-custom">
        <h2 id="contact-title" className="section-title text-center mb-8">Contact Donna</h2>
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start max-w-5xl mx-auto">
          {canSend && <ContactForm />}
          <div className={canSend ? 'grid gap-6' : 'contents'}>
            <div className="min-w-0 space-y-4 bg-white rounded-xl p-5 sm:p-8 shadow-md">
              <h3 className="text-2xl font-bold">Email Donna</h3>
              <p>Ask about the next event, training or anything you need to know before you decide.</p>
              <a className="text-link [overflow-wrap:anywhere]" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <p>Open the link in your email app or copy the address. Send your message from your own inbox.</p>
              <p>
                Helping someone else? Ask their permission first and use your own contact details.
                Please leave out medical, NDIS plan and card details.{' '}
                <a className="text-link" href="/privacy">Privacy</a>
              </p>
            </div>
            <div className="min-w-0 space-y-4 bg-white rounded-xl p-5 sm:p-8 shadow-md">
              <h3 className="text-2xl font-bold">Prefer to talk?</h3>
              <CalendlyButton className="secondary-button">Book a discovery call</CalendlyButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
