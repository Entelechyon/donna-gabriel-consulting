import { tidy } from '@/lib/tidy'

const people = [
  {
    title: 'Neurodiverse adults',
    body: 'I run social nights and creative days where you can meet people, have a laugh and grow healthy friendships.',
    accent: 'bg-orange',
  },
  {
    title: 'People who want a coach',
    body: 'One-to-one social and relationship coaching, shaped around you and what you want from life.',
    accent: 'bg-teal',
  },
  {
    title: 'Teams, schools and community groups',
    body: 'Workshops, talks and event hosting with energy, humour and plenty of audience involvement.',
    accent: 'bg-pink',
  },
]

export default function WhoIHelp() {
  return (
    <section id="who" className="section">
      <div className="wrap">
        <p className="eyebrow">Who I work&nbsp;with</p>
        <h2 className="h2 mt-3 max-w-[44rem]">I help people connect, speak up and enjoy&nbsp;themselves</h2>
        <p className="lede mt-4">
          I use drama, dance, song, art and plenty of humour, so practising social skills feels
          like a good time with&nbsp;friends.
        </p>

        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {people.map((item) => (
            <li key={item.title} className="overflow-hidden rounded-[1.5rem] border-2 border-ink bg-white">
              <div className={`h-3 ${item.accent}`} />
              <div className="p-6">
                <h3 className="text-2xl font-bold">{item.title}</h3>
                <p className="mt-2">{tidy(item.body)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
