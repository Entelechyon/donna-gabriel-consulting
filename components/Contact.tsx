import { contact } from '@/content/site'
import { mailSettings } from '@/lib/contact-mail'
import BookingLink from './BookingLink'
import ContactForm from './ContactForm'
import Icon from './Icon'

export default function Contact() {
  // The form only appears once email delivery is set up, so a message is
  // never accepted and then lost.
  const canSend = Boolean(mailSettings(process.env))

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Book or ask a&nbsp;question</p>
          <h2 id="contact-title" className="h2 mt-3">Ready to come&nbsp;along?</h2>
          <p className="lede mt-4">
            Pick a program and tell Donna you’d like to come. She’ll&nbsp;reply&nbsp;with the next date and
            how to pay. Bookings&nbsp;are essential, so get in touch at least two days&nbsp;before.
          </p>

          <ul className="mt-8 space-y-4">
            <li>
              <a href={contact.phoneHref} className="group flex items-center gap-3 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-teal-mist">
                  <Icon name="chat" size={24} />
                </span>
                <span>
                  <span className="block font-display font-semibold">Call or text&nbsp;Donna</span>
                  <span className="text-xl underline-offset-4 group-hover:underline">{contact.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="group flex items-center gap-3 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-orange-soft">
                  <Icon name="mail" size={24} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display font-semibold">Email</span>
                  <span className="whitespace-nowrap text-[clamp(0.85rem,4.6vw,1.25rem)] underline-offset-4 group-hover:underline">{contact.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={contact.facebookAhe} className="group flex items-center gap-3 sm:gap-4">
                <span className="flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-pink-soft">
                  <Icon name="external" size={24} />
                </span>
                <span>
                  <span className="block font-display font-semibold">Facebook</span>
                  <span className="text-xl underline-offset-4 group-hover:underline">After Hours Events&nbsp;Melbourne</span>
                </span>
              </a>
            </li>
          </ul>

          <p className="mt-8 text-ink/80">
            Please leave out medical information, NDIS plan numbers and card&nbsp;details.
          </p>
          <a className="text-link" href="/privacy">How your information is used</a>
        </div>

        {canSend ? (
          <ContactForm />
        ) : (
          <div className="rounded-[1.75rem] border-2 border-ink p-6 sm:p-8">
            <h3 className="text-2xl font-bold">Not sure where to&nbsp;start?</h3>
            <p className="mb-5 mt-3">
              Arrange a free 30-minute chat with Donna about what you’re looking for. Email&nbsp;links&nbsp;open a draft you can change before you send&nbsp;it.
            </p>
            <BookingLink type="chat" className="btn btn-primary" />
          </div>
        )}
      </div>
    </section>
  )
}
