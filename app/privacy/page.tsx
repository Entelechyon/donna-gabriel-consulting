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
        <p>You can read about training and events without giving your name. Please&nbsp;leave medical information, plan numbers and card details out of&nbsp;enquiries.</p>
      </PageIntro>
      <div className="inner section-padding reading-copy">
        <h2>When you visit</h2>
        <p>Vercel hosts this website. Your&nbsp;browser&nbsp;sends technical information such as your IP address and the page you request so the site can&nbsp;load.</p>
        <h2>When you contact&nbsp;Donna</h2>
        <p>Email links open your email app. You&nbsp;decide&nbsp;what to send. The&nbsp;first-visit checklist keeps your choices in the page while you use it. Selecting&nbsp;“Open email draft” copies your chosen questions to your email&nbsp;app.</p>
        <p>When the form is available, it sends your name, email address and message through Resend, including any phone number, topic or indication that you’re asking for someone else. A&nbsp;booking&nbsp;request for After Hours Events also carries the night, the first and last name of each person coming, whether a support worker is coming and how you’d like to pay. The&nbsp;website doesn’t keep a copy. Resend&nbsp;stores account information, including email metadata, logs and API records, in the United&nbsp;States.</p>
        <p>Donna uses these details to respond. Messages&nbsp;may remain in email inboxes. If&nbsp;you’re&nbsp;helping someone, ask their permission and use your own contact&nbsp;details.</p>
        <h2>Bookings and payments</h2>
        <p>Scheduling links take you to Cal.com to choose a time and enter your details. Square&nbsp;processes card payments and Xero handles invoices. Donna&nbsp;uses&nbsp;a spreadsheet to track&nbsp;attendance.</p>
        <p>When you follow a link to another site, such as Facebook or Cal.com, its own privacy terms&nbsp;apply.</p>
        <h2>Questions about your&nbsp;information</h2>
        <p>To ask what information Donna holds, request a correction or raise a concern, email&nbsp;Donna.</p>
        <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a>
      </div>
    </article>
  )
}
