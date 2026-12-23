import { beyond, contact } from '@/content/site'

export default function Beyond() {
  return (
    <section id="coaching" className="section bg-teal-mist">
      <div className="wrap">
        <p className="eyebrow">Coaching, workshops and speaking</p>
        <h2 className="h2 mt-3 max-w-[44rem]">Donna also works one-to-one and with organisations</h2>
        <p className="lede mt-4">
          For individuals, teams, schools and community groups. What we cover, and how, is agreed
          with you before the first session.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {beyond.formats.map((format) => (
            <div key={format.title} className="rounded-[1.5rem] bg-white p-6">
              <h3 className="text-2xl font-bold">{format.title}</h3>
              <p className="mt-2">{format.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold">Topics people ask for</h3>
            <ul className="mt-4 space-y-2">
              {beyond.topics.map((topic) => (
                <li key={topic} className="flex gap-2.5">
                  <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-orange" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold">Find your flourish</h3>
            <p className="mt-3 text-ink/80">Donna’s three-step approach sits behind all of it.</p>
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
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <a href={contact.discoveryCall} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Book a discovery call
              </a>
              <a href="#contact" data-program="beyond" className="btn btn-quiet">
                Send an enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
