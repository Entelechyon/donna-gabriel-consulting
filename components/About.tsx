import Image from 'next/image'

export default function About() {
  const credentials = [
    'B.Ed ASM',
    'Motivational Presenter',
    'Certified Coach & Facilitator',
    'Australian Calisthenics National Champion',
  ]

  return (
    <section id="about" className="section-padding bg-white w-full">
      <div className="container-custom">
        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative order-last md:order-first h-[290px] sm:h-[380px] md:h-[470px] w-full rounded-2xl overflow-hidden bg-mist">
            <Image
              src="/images/speaking.webp"
              alt="Donna Gabriel presenting"
              fill
              className="object-contain scale-125"
              loading="lazy"
              sizes="(max-width: 767px) 95vw, (max-width: 1200px) 44vw, 540px"
              quality={85}
            />
          </div>

          {/* Right Column - Content */}
          <div className="space-y-4 md:space-y-6 w-full">
            <h2 className="section-title">
              About Donna
            </h2>

            <div className="space-y-4 text-gray-700 text-base sm:text-lg">
              <p>
                Donna is an educator, coach and presenter in Melbourne. Her background is in education, drama, dance and relationship coaching.
              </p>
              <p>
                Alongside After Hours Events and DGC Training &amp; Events, Donna offers one-to-one coaching by application, gives talks and hosts events.
              </p>
            </div>

            {/* Credentials */}
            <div className="pt-6 border-t border-primary/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {credentials.map((credential, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-2 text-primary-dark font-medium"
                  >
                    <svg
                      aria-hidden="true" className="w-5 h-5 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>{credential}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
