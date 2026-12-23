'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { links } from '@/lib/site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const path = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <a href="/" className="shrink-0">
          <Image
            src="/images/header_logo.webp"
            alt="Donna Gabriel Consulting home"
            width={420}
            height={110}
            priority
            className="h-9 w-auto sm:h-12"
          />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={path === item.href ? 'page' : undefined}
              className="font-display text-[1.05rem] font-medium text-ink underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="/#contact" className="btn btn-primary min-h-[2.75rem] whitespace-nowrap px-4 text-base sm:px-5">
            Book a spot
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink lg:hidden"
            aria-expanded={open}
            onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M3 5h14M3 10h14M3 15h14" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-line bg-white lg:hidden">
          <ul className="wrap py-2">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={path === item.href ? 'page' : undefined}
                  className="block py-3 font-display text-xl font-medium"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
