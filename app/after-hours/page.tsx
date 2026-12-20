import { AFTER_HOURS, EMAIL, enquiryLink } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'
import Funding from '@/components/Funding'

export const metadata = pageMetadata(
  '/after-hours',
  'After Hours Events Melbourne | Donna Gabriel',
  'Social events for neurodiverse adults in Melbourne. Ask Donna about the next date, venue, ticket price, access and bringing a support worker.',
)

const nextEvent = enquiryLink(
  'Next After Hours event',
  'Hi Donna, could you send me the next date, start and finish times, venue, ticket price and how to book? Thank you.',
)
const onBehalf = enquiryLink(
  'After Hours enquiry for someone I support',
  'Hi Donna, I have permission to ask about After Hours for someone I support. How do we book, and is there a separate cost for a support person?',
)

export default function AfterHours() {
  return (
    <article className="reading">
      <p className="mb-2 font-semibold text-primary-dark">DGC Training &amp; Events · Melbourne</p>
      <h1>After Hours Events</h1>
      <p className="mt-5 text-lg">Social events for neurodiverse adults in Melbourne. Come to meet people and spend time together.</p>
      <section className="rounded-xl bg-gray-light p-5 sm:p-7 mt-6">
        <h2 className="!mt-0">When is the next event?</h2>
        <p>There are no dates listed here yet. Ask Donna for the next date, times, venue, ticket price and how to book.</p>
        <a href={nextEvent} className="primary-button mt-5 w-full sm:w-auto">Email Donna for event details</a>
        <p className="mt-3">This opens a draft in your email app. You can change the words before sending. An enquiry doesn’t reserve a place.</p>
        <p>Or copy this address<br /><strong>{EMAIL}</strong></p>
        <a className="text-link mt-2" href={AFTER_HOURS}>After Hours Events on Facebook</a>
      </section>

      <h2>Planning your first visit</h2>
      <p>It’s OK to ask questions before you decide. Here are some you can copy into your email.</p>
      <ul className="list-disc pl-6 mt-4 space-y-3">
        <li>Which entrance do I use, and who do I look for when I arrive?</li>
        <li>What happens first? Can I watch for a while before joining in?</li>
        <li>How loud is the music? Are there flashing lights or a quieter place to take a break?</li>
        <li>Is there step-free access from the drop-off point to the room and an accessible toilet?</li>
        <li>Can I bring a friend or support worker? Do they need a ticket?</li>
      </ul>

      <h2>Helping someone else book?</h2>
      <p>Ask the person’s permission first. Use your own contact details. You can ask about access, places and costs without sharing their diagnosis or plan number.</p>
      <a href={onBehalf} className="text-link mt-2">Email on someone’s behalf</a>

      <h2>How do I pay?</h2>
      <p>Check the price, what it includes and the cancellation terms with Donna before paying. Donna uses Square for card payments and Xero for invoices. Please don’t send card details by email.</p>
      <h2>Can I use my NDIS funding?</h2>
      <Funding />
      <p className="border-t mt-8 pt-6">After Hours Events is supported by Arts Access, CASA and Impact SS.</p>
      <a className="text-link mt-3" href="/#contact">Other ways to contact Donna</a>
    </article>
  )
}
