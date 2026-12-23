import { familyFacts } from '@/content/site'

export default function Families() {
  return (
    <section id="families" className="section bg-ink text-white">
      <div className="wrap">
        <p className="eyebrow !text-orange">For families, carers and support coordinators</p>
        <h2 className="h2 mt-3 max-w-[40rem]">The practical details, in plain words</h2>

        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {familyFacts.map((fact) => (
            <div key={fact.title} className="border-t-2 border-white/25 pt-4">
              <dt className="font-display text-xl font-bold text-orange">{fact.title}</dt>
              <dd className="mt-2 text-white/85">{fact.body}</dd>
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
