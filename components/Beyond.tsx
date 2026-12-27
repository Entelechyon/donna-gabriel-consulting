import { beyond } from '@/content/site'
import { conversations, type Conversation } from '@/lib/booking'
import BookingLink from './BookingLink'
import { tidy } from '@/lib/tidy'

export default function Beyond() {
  return (
    <section id="coaching" className="section bg-teal-mist">
      <div className="wrap">
        <p className="eyebrow">Coaching, workshops and&nbsp;speaking</p>
        <h2 className="h2 mt-3 max-w-[44rem]">I also work one-to-one and with&nbsp;organisations</h2>
        <p className="lede mt-4">
          For individuals, teams, schools and community groups. We&nbsp;agree&nbsp;what we’ll cover, and how,
          before the first&nbsp;session.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {beyond.formats.map((format) => (
            <div key={format.title} className="rounded-[1.5rem] bg-white p-6">
              <h3 className="text-2xl font-bold">{format.title}</h3>
              <p className="mt-2">{tidy(format.body)}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold">Topics people ask&nbsp;for</h3>
            <ul className="mt-4 space-y-2">
              {beyond.topics.map((topic) => (
                <li key={topic} className="flex gap-2.5">
                  <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-orange" />
                  <span>{tidy(topic)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold">Find your flourish</h3>
            <p className="mt-3 text-ink/80">My three-step approach sits behind all of&nbsp;it.</p>
            <ol className="mt-4 space-y-3">
              {beyond.flourish.map((item, index) => (
                <li key={item.step} className="flex gap-4 rounded-2xl bg-white p-4">
                  <span className="font-display text-2xl font-extrabold text-teal-deep">{index + 1}</span>
                  <span>
                    <strong className="font-display text-xl">{item.step}.</strong> {item.line}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <h3 className="mt-14 text-[1.75rem] font-bold sm:text-[2rem]">What would you like to talk&nbsp;about?</h3>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {(Object.keys(conversations) as Conversation[]).map((type) => (
            <div key={type} className="flex flex-col items-start rounded-[1.5rem] border-2 border-ink bg-white p-6">
              <h4 className="font-display text-2xl font-bold">{conversations[type].title}</h4>
              <p className="mb-3 mt-2">{tidy(conversations[type].description)}</p>
              <BookingLink type={type} compact className="text-link mt-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
