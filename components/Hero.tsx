import Image from 'next/image'
import Bubbles from './Bubbles'
import { bookHref } from './Programs'
import { programs } from '@/content/site'
import { nextEventDay } from '@/lib/after-hours'

export default function Hero() {
  const afterHours = programs[0]
  const nextDay = nextEventDay()

  return (
    <section className="overflow-hidden bg-teal-mist">
      <div className="wrap grid items-end gap-6 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="pb-4 lg:pb-20">
          <p className="eyebrow">Educator, presenter and coach<span className="hidden sm:inline"> · Melbourne</span></p>
          <h1 className="mt-4 text-[2.9rem] font-extrabold sm:text-6xl lg:text-[4.6rem]">
            Hi, I’m Donna&nbsp;Gabriel.
          </h1>
          <p className="lede mt-6">
            I’m a teacher, a performer and a social and relationship coach. I&nbsp;help&nbsp;people speak up,
            connect and enjoy themselves, on the dance floor, one-to-one and in&nbsp;workshops.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#work" className="btn btn-primary">
              Ways to work with me
            </a>
            <a href="#contact" className="btn btn-quiet">
              Talk to Donna
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <Bubbles className="absolute -left-[12%] bottom-[8%] w-[124%] max-w-none" />
          <p className="absolute left-0 top-[6%] z-10 -rotate-6 font-hand text-[2rem] leading-none text-ink sm:text-[2.4rem] lg:-left-6">
            Get Donna &amp;
            <br />
            get moving!
          </p>
          <Image
            src="/images/donna-mic.webp"
            alt="Donna Gabriel in a bright pink dress, holding a microphone and smiling"
            width={568}
            height={1800}
            priority
            sizes="(max-width: 1024px) 40vw, 300px"
            className="relative ml-auto mr-[12%] block h-[21rem] w-auto object-contain object-bottom sm:h-[26rem] lg:mr-[18%] lg:h-[34rem]"
          />
        </div>
      </div>

      <div className="bg-ink text-white">
        <div className="wrap flex flex-col gap-5 py-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p>
            <span className="block font-display text-base font-semibold uppercase tracking-[0.14em] text-orange">
              Next After Hours&nbsp;Event
            </span>
            <span className="mt-1 block font-display text-2xl font-bold">
              {nextDay ? `${nextDay}, 7pm to 10pm` : afterHours.when}
            </span>
            <span className="mt-1 block text-white/85">Oakleigh Bowling Club. $40&nbsp;entry,&nbsp;GST&nbsp;included.</span>
          </p>
          <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-center">
            <a href={bookHref(afterHours)} data-topic={afterHours.topic} className="btn btn-primary whitespace-nowrap">
              {afterHours.cta}
            </a>
            <a href="/after-hours" className="inline-flex min-h-12 items-center justify-center font-semibold underline underline-offset-4">
              About the night
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
