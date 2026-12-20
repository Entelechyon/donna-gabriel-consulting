import Image from 'next/image'
import BookingLink from './BookingLink'
import Icon from './Icon'

export default function Hero() {
  return (
    <section className="container-custom grid md:grid-cols-[1.1fr_1fr] items-center gap-7 md:gap-10 lg:gap-16 py-8 sm:py-12 lg:py-16">
      <div>
        <p className="eyebrow">Donna Gabriel · Melbourne</p>
        <h1 className="mt-4 text-[2.35rem] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold leading-[1.07] tracking-[-0.04em]">
          Social events and <span className="text-primary-dark">relationship training</span>
        </h1>
        <p className="lead mt-5 max-w-[43ch]">
          I’m Donna. I run After Hours Events and social and relationship training for neurodiverse adults in Melbourne.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href="/after-hours" className="primary-button w-full sm:w-auto">
            Explore After Hours Events <Icon name="arrow" />
          </a>
          <BookingLink type="chat" className="text-link justify-center w-full sm:w-auto" />
        </div>
      </div>
      <div className="portrait relative w-full max-w-[480px] justify-self-center md:justify-self-end">
        <Image src="/images/hero.webp" alt="Donna Gabriel" width={1920} height={1920}
          className="w-full rounded-[1.25rem] sm:rounded-[1.75rem]"
          sizes="(max-width: 520px) 92vw, (max-width: 767px) 480px, (max-width: 1100px) 44vw, 480px"
          priority />
      </div>
    </section>
  )
}
