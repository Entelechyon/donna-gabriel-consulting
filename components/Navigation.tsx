'use client'

import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { links } from '@/lib/site'
import CalendlyButton from './CalendlyButton'

export default function Navigation() {
  const path = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)

  function closeMenu() {
    if (menu.current) menu.current.open = false
  }

  const items = links.map(({ name, href }) => (
    <a key={href} href={href} aria-current={path === href ? 'page' : undefined}
       className="flex min-h-12 items-center font-medium hover:underline underline-offset-4 aria-[current=page]:underline">
      {name}
    </a>
  ))

  return (
    <header className="bg-white border-b border-gray-200 lg:sticky lg:top-0 z-40">
      <nav aria-label="Main" className="container-custom">
        <div className="relative lg:flex lg:items-center lg:justify-between min-h-16 lg:min-h-20 gap-3 py-2">
          <a href="/" className="absolute left-0 top-2 lg:static inline-flex min-h-12 items-center" onClick={closeMenu}>
            <Image src="/images/header_logo.webp" width={168} height={44}
              alt="Donna Gabriel Consulting home" priority className="w-36 max-w-[46vw] sm:w-[168px] h-auto" />
          </a>
          <div className="hidden lg:flex gap-5 xl:gap-8 items-center">
            {items}
            {path === '/' && <CalendlyButton className="primary-button">Book a discovery call</CalendlyButton>}
          </div>
          <details ref={menu} className="lg:hidden"
            onKeyDown={event => {
              if (event.key === 'Escape' && menu.current?.open) {
                closeMenu()
                menu.current.querySelector('summary')?.focus()
              }
            }}>
            <summary className="text-primary-dark font-semibold rounded-lg border border-primary-dark px-4 py-3 w-fit ml-auto cursor-pointer">
              Menu
            </summary>
            <div className="pt-2 border-t mt-3" onClick={closeMenu}>
              {items}
              {path === '/' && <CalendlyButton className="primary-button w-full">Book a discovery call</CalendlyButton>}
            </div>
          </details>
        </div>
      </nav>
    </header>
  )
}
