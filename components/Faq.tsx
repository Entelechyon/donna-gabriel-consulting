import { faqs } from '@/content/site'
import { tidy } from '@/lib/tidy'

export default function Faq() {
  return (
    <section id="questions" className="section bg-orange-soft">
      <div className="wrap grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
        <div>
          <p className="eyebrow">Before you ask</p>
          <h2 className="h2 mt-3">Common questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="group rounded-2xl bg-white px-6 py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl font-semibold [&::-webkit-details-marker]:hidden">
                {faq.q}
                <svg className="h-6 w-6 shrink-0 transition-transform duration-200 group-open:rotate-45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <p className="max-w-[40rem] pb-5">{tidy(faq.a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
