import Image from 'next/image'
import Bubbles from './Bubbles'
import { benefits } from '@/content/site'

export default function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-teal-mist">
      <div className="wrap grid items-end gap-6 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="pb-4 lg:pb-20">
          <p className="eyebrow">Melbourne · Since 2012</p>
          <h1 className="mt-4 text-[2.6rem] font-extrabold sm:text-6xl lg:text-[4.4rem]">
            Safe social fun for neurodiverse adults.
          </h1>
          <p className="lede mt-6">
            Meet people, have a laugh and grow healthy friendships. Donna Gabriel runs a monthly
            night out, a weekly social club and a creative day program in Oakleigh and Moorabbin.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#programs" className="btn btn-primary">
              Find your program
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
        <ul className="wrap grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <li key={benefit.title}>
              <h2 className="font-display text-2xl font-bold text-orange">{benefit.title}</h2>
              <p className="mt-2 text-white/85">{benefit.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
