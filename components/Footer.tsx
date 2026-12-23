import { contact } from '@/content/site'
import { links } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink py-12 text-white">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">Donna Gabriel Consulting</p>
          <p className="mt-1 font-hand text-3xl text-orange">Get Donna &amp; get moving!</p>
          <p className="mt-4 text-white/75">ABN {contact.abn}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {[...links, { name: 'Common questions', href: '/#questions' }, { name: 'Contact Donna', href: '/#contact' }, { name: 'Privacy', href: '/privacy' }].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="underline-offset-4 hover:underline">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="space-y-2">
          <li>
            <a href={contact.phoneHref} className="underline-offset-4 hover:underline">
              {contact.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${contact.email}`} className="break-words underline-offset-4 hover:underline">
              {contact.email}
            </a>
          </li>
          <li>
            <a href={contact.facebookAhe} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              After Hours Events on Facebook
            </a>
          </li>
          <li>
            <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              Instagram
            </a>
          </li>
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
      <p className="wrap mt-10 text-base text-white/60">
        © {new Date().getFullYear()} Donna Gabriel Consulting
      </p>
    </footer>
  )
}
