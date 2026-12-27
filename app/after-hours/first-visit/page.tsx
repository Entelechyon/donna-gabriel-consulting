import PageIntro from '@/components/PageIntro'
import VisitQuestions from '@/components/visit/VisitQuestions'
import { event } from '@/lib/after-hours'
import { EMAIL } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'
import { tidy } from '@/lib/tidy'

export const metadata = pageMetadata(
  '/after-hours/first-visit',
  'First visit & sensory guide | After Hours Events Melbourne',
  'What to expect at After Hours Events, Oakleigh Bowling Club: the step-free entrance, sound and lighting, quieter spots, taking a break and getting home.',
)

export default function FirstVisit() {
  return (
    <article>
      <PageIntro href="/after-hours" parent="After Hours Events" title="Your first visit">
        <p>Use this sensory guide to plan your evening. Tick&nbsp;any&nbsp;questions you want to ask Donna, then open an email draft at the&nbsp;end.</p>
      </PageIntro>
      <div className="inner section-padding">
        <p className="eyebrow">After Hours Events ·&nbsp;Melbourne</p>
        <p className="mt-4 max-w-[64ch]">
          {tidy(`${event.venue ? `Venue: ${event.venue}.` : 'The venue hasn’t been confirmed here yet.'} Check anything important to you before booking.`)}
        </p>
        <p className="mt-2 print:hidden">Your choices stay on this page until you leave or refresh it. Nothing&nbsp;is&nbsp;sent&nbsp;automatically.</p>
        <noscript>
          <p>With JavaScript off, copy the questions you want to ask into an email to {EMAIL}. Use your browser’s Print command for a paper copy.</p>
        </noscript>
        <VisitQuestions />
        <a className="text-link mt-6" href="/after-hours">Back to After Hours Events</a>
      </div>
    </article>
  )
}
