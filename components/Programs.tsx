import Image from 'next/image'
import { benefits, programs, type Program } from '@/content/site'
import { mailSettings } from '@/lib/contact-mail'
import { enquiryLink } from '@/lib/site'
import { tidy } from '@/lib/tidy'

const accents: Record<Program['id'], { bar: string; chip: string }> = {
  'after-hours': { bar: 'bg-orange', chip: 'bg-orange-soft' },
  'social-club': { bar: 'bg-teal', chip: 'bg-teal-mist' },
  dgcreative: { bar: 'bg-pink', chip: 'bg-pink-soft' },
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[4.5rem_1fr] gap-3 border-t border-line py-3">
      <dt className="font-display font-semibold">{term}</dt>
      {/* A narrow column: even lines read better than one long and one short. */}
      <dd className="[text-wrap:balance]">{children}</dd>
    </div>
  )
}

// With the form switched on, booking buttons pick the program in it.
// Without it, they open an email draft the visitor can edit.
export function bookHref(program: Program) {
  // After Hours has its own "save my spot" form on its page.
  if (program.id === 'after-hours') return '/after-hours#book'
  return mailSettings(process.env)
    ? '#contact'
    : enquiryLink(
        `Question about ${program.name}`,
        `Hi Donna, I’m interested in ${program.name}. Could you tell me the plans and dates for 2027? Thank you.`,
      )
}

export default function Programs() {
  return (
    <section id="programs" className="section">
      <div className="wrap">
        <p className="eyebrow">The programs</p>
        <h2 className="h2 mt-3">Three ways to join&nbsp;in</h2>
        <p className="lede mt-4">
          I guide each one myself. Pick&nbsp;the&nbsp;one that suits you, or come to more than&nbsp;one.
        </p>

        <ul className="mt-10 grid gap-x-8 gap-y-7 rounded-[1.75rem] bg-ink p-7 text-white sm:grid-cols-2 sm:p-9 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <li key={benefit.title}>
              <h3 className="font-display text-2xl font-bold text-orange">{benefit.title}</h3>
              <p className="mt-2 text-white/85">{tidy(benefit.body)}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 overflow-hidden rounded-[1.75rem]">
          <Image
            src="/images/community1.webp"
            alt="A big group of people at one of Donna's events, smiling, waving and giving thumbs up"
            width={2400}
            height={1043}
            sizes="(max-width: 1200px) 100vw, 1100px"
            className="aspect-[4/3] h-auto w-full object-cover sm:aspect-auto"
          />
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {programs.map((program) => (
            <article
              key={program.id}
              id={program.id}
              className="flex flex-col overflow-hidden rounded-[1.75rem] border-2 border-ink bg-white"
            >
              <div className={`h-3 ${accents[program.id].bar}`} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="flex flex-wrap gap-2 font-display text-sm font-semibold">
                  <span className={`rounded-full px-3 py-1 ${accents[program.id].chip}`}>
                    {program.tag}
                  </span>
                  <span className="rounded-full border border-line px-3 py-1">{program.since}</span>
                </p>
                <h3 className="mt-4 text-[1.75rem] font-bold">{program.name}</h3>
                <p className="mt-1 font-bold text-teal-deep">{tidy(program.who)}</p>
                <p className="mt-3">{tidy(program.summary)}</p>

                <dl className="mt-5">
                  <Detail term="When">{tidy(program.when)}</Detail>
                  <Detail term="Where">{tidy(program.where)}</Detail>
                  <Detail term="Cost">{tidy(program.cost)}</Detail>
                </dl>

                <div className="border-t border-line pt-4">
                  <h4 className="font-display font-semibold">Good to know</h4>
                  <ul className="mt-2 space-y-1.5">
                    {program.goodToKnow.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className={`mt-[0.6em] h-2 w-2 shrink-0 rounded-full ${accents[program.id].bar}`} />
                        <span>{tidy(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-7">
                  <a href={bookHref(program)} data-topic={program.topic} className="btn btn-primary w-full">
                    {program.cta}
                  </a>
                  {program.id === 'after-hours' && (
                    <a href="/after-hours/first-visit" className="text-link mt-2 w-full justify-center">
                      Plan your first visit
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
