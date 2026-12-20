import Image from 'next/image'
import CalendlyButton from './CalendlyButton'

export default function Hero() {
  return (
    <section className="container-custom grid md:grid-cols-2 gap-8 lg:gap-16 items-center py-8 sm:py-12 lg:py-16">
      <div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
          Donna Gabriel
        </h1>
        <p className="text-accent-dark font-bold text-xl sm:text-2xl lg:text-3xl mt-3">
          Get Donna Get Moving!
        </p>
        <p className="text-lg sm:text-xl lg:text-2xl mt-5 text-gray-800 leading-relaxed">
          I run social and relationship training and events for neurodiverse adults in Melbourne.
        </p>
        <p className="mt-4 text-gray-700">
          Want to talk through your options? Choose a time for a free 30-minute phone call.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-5">
          <CalendlyButton className="primary-button w-full sm:w-auto">Book a discovery call</CalendlyButton>
          <a href="/after-hours" className="text-link w-full justify-center sm:w-auto">
            Explore After Hours Events
          </a>
        </div>
      </div>
      <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl bg-black max-w-[500px] w-full mx-auto">
        <Image src="/images/hero.webp" alt="Donna Gabriel" fill className="object-cover"
          sizes="(max-width: 540px) 94vw, (max-width: 767px) 500px, (max-width: 1100px) 46vw, 500px"
          priority />
      </div>
    </section>
  )
}
