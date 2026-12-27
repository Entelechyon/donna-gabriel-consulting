import BookingLink from './BookingLink'

export default function Ways() {
  return (
    <section id="work" className="section bg-orange-soft">
      <div className="wrap">
        <p className="eyebrow">Work with me</p>
        <h2 className="h2 mt-3">Three ways to get&nbsp;started</h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col items-start rounded-[1.5rem] bg-white p-6">
            <h3 className="text-2xl font-bold">Come to one of my&nbsp;programs</h3>
            <p className="mb-3 mt-2">
              After Hours Events is a night out for neurodiverse adults on the third Wednesday of
              every month. It’s&nbsp;the&nbsp;easiest place to&nbsp;start.
            </p>
            <a href="#programs" className="text-link mt-auto">
              See the programs
            </a>
          </div>

          <div className="flex flex-col items-start rounded-[1.5rem] bg-white p-6">
            <h3 className="text-2xl font-bold">Work with me&nbsp;one-to-one</h3>
            <p className="mb-3 mt-2">
              Social and relationship coaching for one person. We&nbsp;agree&nbsp;what we’ll cover before the
              first&nbsp;session.
            </p>
            <a href="#coaching" className="text-link mt-auto">
              How coaching works
            </a>
          </div>

          <div className="flex flex-col items-start rounded-[1.5rem] bg-white p-6">
            <h3 className="text-2xl font-bold">Bring me to your&nbsp;group</h3>
            <p className="mb-3 mt-2">
              Workshops, speaking and MC work for organisations, schools and community&nbsp;groups.
            </p>
            <a href="#coaching" className="text-link mt-auto">
              Workshops and speaking
            </a>
          </div>
        </div>

        <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 rounded-[1.5rem] bg-white p-6">
          <span className="font-display text-xl font-semibold">Not sure where you&nbsp;fit?</span>
          <span>Start with a free 30-minute phone&nbsp;call.</span>
          <BookingLink type="chat" />
        </p>
      </div>
    </section>
  )
}
