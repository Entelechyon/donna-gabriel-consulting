import { voices } from '@/content/site'
import { tidy } from '@/lib/tidy'

export default function Voices() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">In their words</p>
        <h2 className="h2 mt-3">What people say about&nbsp;Donna</h2>
        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {voices.map((voice) => (
            <figure key={voice.name} className="rounded-[1.75rem] border-2 border-ink p-7 sm:p-9">
              <blockquote className="space-y-4 text-xl">
                {voice.quote.map((paragraph) => (
                  <p key={paragraph}>{tidy(paragraph)}</p>
                ))}
              </blockquote>
              <figcaption className="mt-6 font-display">
                <span className="font-bold">{voice.name}</span>
                <span className="text-ink/70"> · {voice.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
