import { AFTER_HOURS, EMAIL, enquiryLink } from '@/lib/site'
import { bookingUrl, event, upcomingEventDays } from '@/lib/after-hours'
import { mailSettings } from '@/lib/contact-mail'
import { pageMetadata } from '@/lib/utils'
import Funding from '@/components/Funding'
import Icon from '@/components/Icon'
import PageIntro from '@/components/PageIntro'
import SpotForm from '@/components/SpotForm'
import { tidy } from '@/lib/tidy'

export const metadata = pageMetadata(
  '/after-hours',
  'After Hours Events: social nights for neurodiverse adults, Melbourne',
  'A monthly night out for neurodiverse adults, 18 and over: music, dancing, singing and guided social activities. Third Wednesday, 7pm to 10pm, Oakleigh Bowling Club. $40 entry.',
)

// Rebuilt hourly so past nights drop off the booking list by themselves.
export const revalidate = 3600

const nextEvent = enquiryLink(
  'Next After Hours event',
  'Hi Donna, could you send me the next date, start and finish times, venue, ticket price and how to book? Thank you.',
)
const onBehalf = enquiryLink(
  'After Hours enquiry for someone I support',
  'Hi Donna, I have permission to ask about After Hours for someone I support. How do we book, and is there a separate cost for a support person?',
)

export default function AfterHours() {
  const square = bookingUrl(event)
  const nights = upcomingEventDays()
  const canSend = Boolean(mailSettings(process.env))
  return (
    <article>
      <PageIntro href="/" parent="Donna Gabriel" title="After Hours Events">
        <p>A monthly night out for neurodiverse adults, 18 and over, in Oakleigh, Melbourne. There’s&nbsp;music, dancing, singing and guided social&nbsp;activities.</p>
      </PageIntro>
      <div className="inner section-padding">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12 items-start">
          <section aria-labelledby="upcoming">
            <p className="eyebrow">Melbourne · 2027</p>
            <h2 id="upcoming" className="section-title mt-3">Upcoming events</h2>
            {!square && <p className="mt-4">Want to come along? Bookings&nbsp;are essential. Save&nbsp;your&nbsp;spot below, or email, call or text&nbsp;Donna.</p>}
            <div className="mt-5">
              {square ? (
                <a className="primary-button w-full sm:w-auto" href={square}>Book on Square <Icon name="external" /></a>
              ) : (
                <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-center">
                  <a className="primary-button w-full sm:w-auto" href="#book">Save my spot</a>
                  <a className="text-link justify-center" href={nextEvent}><Icon name="mail" size={18} />Email Donna instead</a>
                </div>
              )}
            </div>
            <dl className="facts mt-6">
              <div>
                <dt>Dates &amp; times</dt>
                <dd>{event.dates.length ? <ul>{event.dates.map(date => <li key={date}>{tidy(date)}</li>)}</ul> : 'To be confirmed'}</dd>
              </div>
              <div><dt>Venue</dt><dd>{tidy(event.venue || 'To be confirmed')}</dd></div>
              <div><dt>Accessibility</dt><dd>{tidy(event.access || 'Venue access details to be confirmed')}</dd></div>
              <div><dt>Ticket price</dt><dd>{tidy(event.cost || 'To be confirmed')}</dd></div>
              <div><dt>2027 flyer</dt><dd>{event.flyer
                ? <a className="text-link" href={event.flyer}>View the 2027 flyer <Icon name="arrow" /></a>
                : 'Awaiting the new flyer'}</dd></div>
              <div><dt>Booking</dt><dd>{square ? 'Use the Square link above.' : tidy('Bookings are essential. Save your spot below, or email, call or text Donna, by the Monday before. Your place is booked once she replies.')}</dd></div>
            </dl>
            <a className="text-link mt-3" href={AFTER_HOURS}>After Hours Events on Facebook <Icon name="external" size={18} /></a>
          </section>
          <aside className="rounded-[1.75rem] bg-ink p-6 text-white sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold">First time coming&nbsp;along?</h2>
            <p className="my-4 text-lg">You might want to know how loud it gets, where to enter or how to take a break. Choose&nbsp;the questions that matter to&nbsp;you.</p>
            <a className="light-button" href="/after-hours/first-visit">Plan your first visit <Icon name="arrow" /></a>
          </aside>
        </div>

        {!square && nights.length > 0 && (
          <section id="book" aria-labelledby="book-title" className="mt-9 scroll-mt-24 border-t border-line pt-9 lg:mt-12 lg:pt-12">
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.2fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
              <div className="lg:col-start-1 lg:row-start-1">
                <p className="eyebrow">Booking</p>
                <h2 id="book-title" className="section-title mt-3">Save your spot</h2>
                <p className="mt-4">Tell Donna which night and who’s coming. It&nbsp;takes&nbsp;about a minute. Support&nbsp;workers, family and carers can book for someone else, and one booking can name everyone from the same&nbsp;house.</p>
                <ul className="mt-5 space-y-2">
                  {['Your place is booked once Donna replies.', 'You don’t pay here. Pay by bank transfer before the night, or by card or cash at the door.', 'Please book by the Monday before.'].map(line => (
                    <li key={line} className="flex gap-2.5">
                      <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-orange" />
                      <span>{tidy(line)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                <SpotForm nights={nights} canSend={canSend} />
              </div>
              <section className="reading-copy border-t border-line pt-8 lg:col-start-1 lg:row-start-2">
                <h2>How to ask about an&nbsp;event</h2>
                <p>Email links open a draft. You&nbsp;can&nbsp;change the words before sending. You&nbsp;can&nbsp;also copy Donna’s&nbsp;address.</p>
                <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>

                <h2>Helping someone else&nbsp;book?</h2>
                <p>Ask the person’s permission first. Use&nbsp;your&nbsp;own contact details. You&nbsp;can&nbsp;ask about access, places and costs without sharing their diagnosis or plan&nbsp;number.</p>
                <a href={onBehalf} className="text-link mt-2">Email on someone’s behalf</a>

                <h2>How do I&nbsp;pay?</h2>
                <p>Check the price, what it includes and the cancellation terms with Donna before paying. Donna&nbsp;uses&nbsp;Square for card payments and Xero for invoices. Please&nbsp;don’t&nbsp;send card details by&nbsp;email.</p>
                <h2>Can I use my NDIS&nbsp;funding?</h2>
                <Funding />
              </section>
            </div>
          </section>
        )}

        {(square || nights.length === 0) && (
        <section className="reading-copy mt-9 border-t border-line pt-9 lg:mt-12 lg:pt-12">
          <h2>How to ask about an&nbsp;event</h2>
          <p>Email links open a draft. You&nbsp;can&nbsp;change the words before sending. You&nbsp;can&nbsp;also copy Donna’s&nbsp;address.</p>
          <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>

          <h2>Helping someone else&nbsp;book?</h2>
          <p>Ask the person’s permission first. Use&nbsp;your&nbsp;own contact details. You&nbsp;can&nbsp;ask about access, places and costs without sharing their diagnosis or plan&nbsp;number.</p>
          <a href={onBehalf} className="text-link mt-2">Email on someone’s behalf</a>

          <h2>How do I&nbsp;pay?</h2>
          <p>Check the price, what it includes and the cancellation terms with Donna before paying. Donna&nbsp;uses&nbsp;Square for card payments and Xero for invoices. Please&nbsp;don’t&nbsp;send card details by&nbsp;email.</p>
          <h2>Can I use my NDIS&nbsp;funding?</h2>
          <Funding />
        </section>
        )}
        <p className="mt-9 border-t border-line pt-6 font-bold text-teal-deep">After Hours Events is supported by Arts Access, CASA and Impact&nbsp;SS.</p>
      </div>
    </article>
  )
}
