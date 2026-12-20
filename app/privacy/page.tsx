import { EMAIL } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'

export const metadata = pageMetadata(
  '/privacy',
  'Website privacy | Donna Gabriel Consulting',
  'What you share when you ask Donna a question, book a call or attend an event, and how to contact Donna about your information.',
)

export default function Privacy() {
  return (
    <article className="reading">
      <h1>Website privacy</h1>
      <p className="text-lg mt-5">You can read about training and events without giving your name. Please leave medical information, plan numbers and card details out of enquiries.</p>
      <h2>When you visit</h2>
      <p>Vercel hosts this website. Your browser sends technical information such as your IP address and the page you request so the site can load.</p>
      <h2>When you contact Donna</h2>
      <p>Email links open your email app. You decide what to send. If the contact form is available, it emails Donna your name, email address and message, plus any phone number, topic or indication that you’re asking for someone else.</p>
      <p>Donna uses these details to respond to your enquiry. Messages pass through email providers and may remain in email inboxes. If you’re helping someone, ask their permission and use your own contact details.</p>
      <h2>Bookings and payments</h2>
      <p>Calendly handles discovery call bookings. Square processes card payments and Xero handles invoices. Donna uses a spreadsheet to track attendance.</p>
      <p>When you follow a link to another site, such as Facebook or Calendly, its own privacy terms apply.</p>
      <h2>Questions about your information</h2>
      <p>To ask what information Donna holds, request a correction or raise a concern, email Donna.</p>
      <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
    </article>
  )
}
