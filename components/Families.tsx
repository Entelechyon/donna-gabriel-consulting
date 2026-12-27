import { familyFacts } from '@/content/site'
import { tidy } from '@/lib/tidy'

export default function Families() {
  return (
    <section id="families" className="section bg-ink text-white">
      <div className="wrap">
        <p className="eyebrow !text-orange">The practical details, in plain&nbsp;words</p>
        <h2 className="h2 mt-3 max-w-[44rem]">For families, carers and support&nbsp;coordinators</h2>
        <p className="lede mt-4 max-w-[40rem] !text-white/85">
          If you’re helping someone decide, this is what you’ll want to know before they come&nbsp;along.
        </p>

        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {familyFacts.map((fact) => (
            <div key={fact.title} className="border-t-2 border-white/25 pt-4">
              <dt className="font-display text-xl font-bold text-orange">{fact.title}</dt>
              <dd className="mt-2 text-white/85">{tidy(fact.body)}</dd>
            </div>
          ))}
          <div className="border-t-2 border-white/25 pt-4">
            <dt className="font-display text-xl font-bold text-orange">Have a question?</dt>
            <dd className="mt-2 text-white/85">
              Donna is happy to talk it through before anyone books.
              <a href="#contact" className="btn btn-light mt-4 flex w-fit">
                Ask Donna
              </a>
              <a href="https://www.ndis.gov.au/media/7824/download" className="mt-3 block underline underline-offset-4">
                NDIS guide to social and recreation support (PDF)
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
