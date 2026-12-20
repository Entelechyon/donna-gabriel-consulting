export default function Methodology() {
  const steps = [
    {
      number: 1,
      title: 'Self-Regulation',
      subtitle: 'Finding Your Rhythm',
      description:
        'Notice how you feel. What helps you pause and decide how to respond?',
      keywords: ['Presence', 'Stability', 'Balance'],
      icon: (
        <svg className="w-16 h-16 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2" />
          <path strokeWidth="2" d="M12 6v12M6 12h12" />
        </svg>
      ),
    },
    {
      number: 2,
      title: 'Self-Liberation',
      subtitle: 'Breaking the Limits',
      description:
        'Think about a habit or expectation that gets in your way. Which choices would you like to make for yourself?',
      keywords: ['Freedom', 'Empowerment', 'Release'],
      icon: (
        <svg className="w-16 h-16 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      number: 3,
      title: 'Self-Reimagination',
      subtitle: 'Expanding Possibility',
      description:
        'Picture a change you would like to make. What is one small step you could try?',
      keywords: ['Purpose', 'Creativity', 'Vision'],
      icon: (
        <svg className="w-16 h-16 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeWidth="2"
            d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"
          />
          <path strokeWidth="2" d="M19 19l1 3-3-1-3 1 1-3-1-3 3 1 3-1-1 3z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="methodology" className="section-padding bg-gray-light w-full">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 break-words">
            Find Your Flourish
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto px-4">
            Donna’s three-step approach
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12 w-full">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-xl p-6 sm:p-8 shadow-lg w-full"
            >
              {/* Icon */}
              <div aria-hidden="true" className="mb-4 sm:mb-6 flex justify-center">{step.icon}</div>

              {/* Title */}
              <div className="text-center mb-4 sm:mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 break-words">
                  {step.title}
                </h3>
                <p className="text-primary-dark font-semibold text-base sm:text-lg">
                  {step.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed mb-5 sm:mb-6 text-left text-base">
                {step.description}
              </p>

              {/* Keywords */}
              <div className="flex flex-wrap justify-center gap-2">
                {step.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="px-3 py-1 bg-primary/10 text-primary-dark rounded-full text-xs sm:text-sm font-medium"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center">
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto border-t-2 border-primary/20 pt-6 sm:pt-8 px-4">
            Donna uses this approach in coaching, workshops and events.
          </p>
        </div>
      </div>
    </section>
  )
}
