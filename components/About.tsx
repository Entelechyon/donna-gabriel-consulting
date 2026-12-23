import Image from 'next/image'
import { credentials } from '@/content/site'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="relative mx-auto w-full max-w-[24rem]">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[1.75rem] bg-orange" />
          <Image
            src="/images/hero.webp"
            alt="Portrait of Donna Gabriel"
            width={1920}
            height={1920}
            sizes="(max-width: 1024px) 80vw, 400px"
            className="relative aspect-square w-full rounded-[1.75rem] object-cover"
          />
        </div>

        <div>
          <p className="eyebrow">About Donna</p>
          <h2 className="h2 mt-3">A teacher, a performer and a coach, all in one room</h2>
          <div className="mt-5 max-w-[38rem] space-y-4">
            <p>
              Donna Gabriel is a lifelong educator, presenter, and social and relationship coach.
              She trained as a drama, dance and English teacher, and has spent her working life
              helping people speak up, connect and enjoy themselves.
            </p>
            <p>
              She started After Hours Events in 2012, The Social Club in 2014 and the DGCreative
              Day Program in 2022. Her sessions use drama, dance, song, art and plenty of humour,
              so practising social skills feels like a good time with friends.
            </p>
          </div>

          <ul className="mt-7 gap-x-8 sm:columns-2">
            {credentials.map((item) => (
              <li key={item} className="mb-2.5 flex break-inside-avoid gap-2.5 border-t border-line pt-2.5">
                <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full bg-teal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
