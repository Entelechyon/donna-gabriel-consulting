import { CALENDAR } from '@/lib/site'

export default function Services() {
  const services = [
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: 'DGC Training & Events',
      description: 'Social and relationship training, creative workshops and social events for neurodiverse adults in Melbourne.',
      cta: 'Explore After Hours Events',
      href: '/after-hours',
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      title: '1:1 coaching',
      description: 'Work with Donna individually on a change you want to make. Coaching is by application. Start by talking with Donna.',
      cta: 'Book a discovery call',
      href: CALENDAR,
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      title: 'Workshops & programmes',
      description: 'Group workshops for schools, community groups and organisations. Ask Donna about a session for your group.',
      cta: 'Ask about workshops',
      href: '/#contact',
    },
    {
      icon: (
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>
      ),
      title: 'Speaking & hosting',
      description: 'Donna gives keynote talks and hosts events. Ask about your date, audience and what you have in mind.',
      cta: 'Ask about speaking',
      href: '/#contact',
    },
  ]

  return (
    <section id="services" className="section-padding bg-gray-light">
      <div className="container-custom">
        <h2 className="section-title text-center mb-8 sm:mb-12">Work with Donna</h2>
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {services.map(service => (
            <div key={service.title} className="flex flex-col items-start bg-white border border-gray-200 rounded-xl p-6 sm:p-8">
              <div aria-hidden="true" className="text-primary-dark mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-black mb-3">{service.title}</h3>
              <p className="text-gray-700 mb-5">{service.description}</p>
              <a href={service.href} className="secondary-button mt-auto">
                {service.cta}
                {service.href === CALENDAR && <span className="sr-only"> on Calendly</span>}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
