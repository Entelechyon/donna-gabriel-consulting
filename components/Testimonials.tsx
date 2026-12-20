export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      content: 'Donna has been a constant source of wisdom & grounding in my life — not through judgement or telling me what to do, but through her presence, compassion, and the gentle way she guides me back to myself.<br /><br />She holds space like no one else, allowing clarity and truth to surface naturally.<br /><br />I\'m endlessly grateful for the impact she\'s had on my life.',
      author: 'Brooke L.',
      role: 'Client',
    },
    {
      id: 2,
      content: 'No matter if it\'s in the classroom or the studio, Donna\'s lessons are always engaging, challenging, inspiring, and genuinely enjoyable.<br /><br />She nurtures lifelong learning and healthy minds, bodies, and souls, influencing the future choices of every student.<br /><br />In her supportive, judgment-free space, creativity thrives and teamwork comes naturally. Donna enriches lives every day and fun is always guaranteed.',
      author: 'Elana T.',
      role: 'Colleague',
    },
  ]

  return (
    <section className="section-padding bg-white w-full">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 sm:mb-4 break-words">
            What People Say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 w-full">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-light rounded-xl p-6 sm:p-10 shadow-lg w-full"
            >
              {/* Quote Icon */}
              <svg
                aria-hidden="true" className="w-8 h-8 sm:w-10 sm:h-10 text-primary/30 mb-4 sm:mb-6"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h8V14h-6c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h8V14h-6c0-2.2 1.8-4 4-4V8z" />
              </svg>

              {/* Content */}
              <blockquote
                className="text-gray-700 text-[1.0625rem] sm:text-[1.125rem] leading-[1.7] sm:leading-[1.8] mb-6 sm:mb-8 italic max-w-[700px] mx-auto px-2"
              >
                {testimonial.content.split('<br /><br />').map(paragraph =>
                  <p className="mb-4" key={paragraph}>{paragraph}</p>
                )}
              </blockquote>

              {/* Author */}
              <div className="border-t-2 border-primary/20 pt-4 sm:pt-6 max-w-[700px] mx-auto">
                <p className="font-bold text-black text-sm sm:text-base break-words">{testimonial.author}</p>
                <p className="text-primary-dark">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
