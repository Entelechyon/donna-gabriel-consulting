import { agreements, firstTime } from '@/content/site'
import { tidy } from '@/lib/tidy'

export default function FirstTime() {
  return (
    <section id="first-time" className="section bg-orange-soft">
      <div className="wrap">
        <p className="eyebrow">Your first time</p>
        <h2 className="h2 mt-3">How it works, step by&nbsp;step</h2>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {firstTime.map((step, index) => (
            <li key={step.title} className="rounded-[1.5rem] bg-white p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-xl font-bold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-2xl font-bold">{step.title}</h3>
              <p className="mt-2">{tidy(step.body)}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[1.5rem] bg-white p-6">
          <span className="font-display text-xl font-semibold">Coming to After Hours for the first&nbsp;time?</span>
          <span>The first-visit guide covers the entrance, sound, lighting, breaks and getting&nbsp;home.</span>
          <a href="/after-hours/first-visit" className="text-link">
            Open the first-visit guide
          </a>
        </p>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h3 className="text-[1.75rem] font-bold sm:text-[2rem]">What we all agree&nbsp;to</h3>
            <p className="mt-3 text-ink/80">
              Everyone who comes makes the same choices. They&nbsp;keep&nbsp;things friendly, fair and safe.
              We&nbsp;welcome courteous, reliable people who want to share and&nbsp;learn.
            </p>
          </div>
          <ul className="gap-x-8 sm:columns-2">
            {agreements.map((item) => (
              <li key={item} className="mb-3 flex break-inside-avoid gap-3 border-b border-ink/15 pb-3">
                <svg className="mt-1 h-6 w-6 shrink-0 text-teal-deep" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span className="font-bold">{tidy(item)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
