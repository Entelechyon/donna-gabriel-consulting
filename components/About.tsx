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
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative h-[350px] sm:h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-xl bg-white">
            <Image
              src="/images/speaking.webp"
              alt="Donna Gabriel presenting"
              fill
              className="object-contain"
              loading="lazy"
              sizes="(max-width: 767px) 95vw, (max-width: 1200px) 44vw, 540px"
              quality={85}
            />
          </div>

          {/* Right Column - Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 w-full">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black break-words">
              About Donna
            </h2>

            <div className="space-y-4 text-gray-700 text-base sm:text-lg">
              <p>
                Donna is an educator, coach and presenter in Melbourne. She runs DGC Training &amp; Events
                and After Hours Events for neurodiverse adults.
              </p>
              <p>
                Her background is in education, drama, dance and relationship coaching.
                She also works with individuals, schools, community groups and organisations.
              </p>
            </div>

            {/* Credentials */}
            <div className="pt-6 border-t-2 border-primary/20">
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
