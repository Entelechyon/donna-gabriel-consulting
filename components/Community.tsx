import Image from 'next/image'

export default function Community() {
  return (
    <section className="relative bg-primary-dark">
      <Image src="/images/community1.webp" alt="" fill className="object-cover opacity-[0.15]"
        sizes="100vw" loading="lazy" quality={75} />
      <div className="relative container-custom text-center text-white py-16 sm:py-24 lg:py-32">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">After Hours Events</h2>
        <p className="text-lg sm:text-xl">Coming for the first time? Find out what to ask about the venue, access and bringing someone with you.</p>
        <a className="primary-button mt-6" href="/after-hours">Plan your first visit</a>
      </div>
    </section>
  )
}
