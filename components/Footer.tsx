import { AFTER_HOURS, EMAIL, links } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="bg-gray text-white py-10">
      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-6">
          <div>
            <p className="text-xl font-semibold">Donna Gabriel Consulting</p>
            <p className="mt-2">Melbourne, Victoria</p>
            <p className="mt-3 text-accent font-semibold">Get Donna Get Moving!</p>
            <p className="mt-4">ABN 39 897 178 146</p>
          </div>
          <nav aria-label="Footer">
            <ul>
              {[...links, { name: 'Contact Donna', href: '/#contact' }, { name: 'Privacy', href: '/privacy' }].map(({ href, name }) =>
                <li key={href}><a className="text-link" href={href}>{name}</a></li>
              )}
            </ul>
          </nav>
          <div>
            <a className="text-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <ul>
              <li><a href={AFTER_HOURS} className="text-link">After Hours Events on Facebook</a></li>
              <li><a href="https://www.linkedin.com/in/donna-gabriel-34693812/" className="text-link">Donna on LinkedIn</a></li>
              <li><a href="https://www.instagram.com/donna_gabriel/" className="text-link">Donna on Instagram</a></li>
            </ul>
          </div>
        </div>
        <p className="border-t border-white/30 mt-8 pt-6 text-base">© {new Date().getFullYear()} Donna Gabriel Consulting</p>
      </div>
    </footer>
  )
}
