import PageIntro from '@/components/PageIntro'
import { EMAIL } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'

export const metadata = pageMetadata(
  '/privacy',
  'Website privacy | Donna Gabriel Consulting',
  'What you share when you ask Donna a question, book a call or attend an event, and how to contact Donna about your information.',
)

export default function Privacy() {
  return (
    <article>
      <PageIntro href="/" parent="Donna Gabriel" title="Website privacy">
        <p>You can read about training and events without giving your name. Please leave medical information, plan numbers and card details out of enquiries.</p>
      </PageIntro>
      <div className="inner section-padding reading-copy">
        <h2>When you visit</h2>
        <p>Vercel hosts this website. Your browser sends technical information such as your IP address and the page you request so the site can load.</p>
        <h2>When you contact Donna</h2>
        <p>Email links open your email app. You decide what to send. The first-visit checklist keeps your choices in the page while you use it. Selecting “Open email draft” copies your chosen questions to your email app.</p>
        <p>When the form is available, it sends your name, email address and message through Resend, including any phone number, topic or indication that you’re asking for someone else. A booking request for After Hours Events also carries the night, the name of the person coming, whether a support worker is coming and how you’d like to pay. The website doesn’t keep a copy. Resend stores account information, including email metadata, logs and API records, in the United States.</p>
        <p>Donna uses these details to respond. Messages may remain in email inboxes. If you’re helping someone, ask their permission and use your own contact details.</p>
        <h2>Bookings and payments</h2>
        <p>Scheduling links take you to Cal.com to choose a time and enter your details. Square processes card payments and Xero handles invoices. Donna uses a spreadsheet to track attendance.</p>
        <p>When you follow a link to another site, such as Facebook or Cal.com, its own privacy terms apply.</p>
        <h2>Questions about your information</h2>
        <p>To ask what information Donna holds, request a correction or raise a concern, email Donna.</p>
        <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
      </div>
    </article>
  )
}
