import Image from 'next/image'
import Icon from './Icon'

export default function Community() {
  return (
    <section className="bg-primary-dark text-white">
      <div className="container-custom grid md:grid-cols-2 items-center gap-6 lg:gap-14 py-9 md:py-14">
        <div>
          <h2 className="section-title">Your first After Hours event</h2>
          <p className="mt-4 text-lg">Wondering where to go, how loud it might be or whether you can take a break? Start with the first-visit guide.</p>
          <a className="primary-button mt-6" href="/after-hours/first-visit">
            Plan your first visit <Icon name="arrow" />
          </a>
        </div>
        <Image src="/images/community1.webp" alt="Donna with a group at a DGC community event"
          width={2400} height={1043} sizes="(max-width: 767px) 92vw, (max-width: 1280px) 46vw, 564px"
          className="rounded-2xl w-full" />
      </div>
    </section>
  )
}
