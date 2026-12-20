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
    <section className="section-padding bg-mist">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-7 lg:mb-10">
          <h2 className="section-title">
            What people say
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 w-full">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="panel flex flex-col"
            >
              {/* Quote Icon */}
              <svg
                aria-hidden="true" className="w-7 h-7 text-primary-dark mb-4 sm:mb-6"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8c-3.3 0-6 2.7-6 6v10h8V14h-6c0-2.2 1.8-4 4-4V8zm14 0c-3.3 0-6 2.7-6 6v10h8V14h-6c0-2.2 1.8-4 4-4V8z" />
              </svg>

              {/* Content */}
              <blockquote
                className="text-gray-700 text-base lg:text-lg leading-relaxed mb-4"
              >
                {testimonial.content.split('<br /><br />').map(paragraph =>
                  <p className="mb-4" key={paragraph}>{paragraph}</p>
                )}
              </blockquote>

              {/* Author */}
              <div className="border-t border-primary/20 pt-4 mt-auto">
                <p className="font-bold text-black break-words">{testimonial.author}</p>
                <p className="text-primary-dark">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
