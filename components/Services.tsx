import { conversations, type Conversation } from '@/lib/booking'
import BookingLink from './BookingLink'
import Icon from './Icon'

export default function Services() {
  return (
    <section id="services" className="section-padding bg-mist">
      <div className="container-custom">
        <p className="eyebrow">DGC Training &amp; Events</p>
        <h2 className="section-title mt-3">What would you like to talk about?</h2>
        <div className="grid lg:grid-cols-3 gap-4 lg:gap-6 mt-7 lg:mt-10">
          {(Object.keys(conversations) as Conversation[]).map(type => (
            <div key={type} className="panel flex flex-col items-start">
              <div className="text-primary-dark mb-4"><Icon name={type} size={30} /></div>
              <h3 className="text-xl xl:text-2xl font-bold tracking-tight">{conversations[type].title}</h3>
              <p className="mt-3 mb-3 text-gray-700">{conversations[type].description}</p>
              <BookingLink type={type} compact className="text-link mt-auto" />
            </div>
          ))}
        </div>
        <p className="mt-6 text-gray-700">Prefer to write? <a className="text-link" href="#contact">Contact Donna</a></p>
      </div>
    </section>
  )
}
