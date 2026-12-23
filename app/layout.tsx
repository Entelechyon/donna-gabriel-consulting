import type { Metadata } from 'next'
import { Covered_By_Your_Grace, Gabarito, Lexend } from 'next/font/google'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { EMAIL, SITE_URL } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'
import './globals.css'

const display = Gabarito({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
// Lexend was designed to make reading easier, which suits readers with
// learning differences.
const body = Lexend({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const hand = Covered_By_Your_Grace({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-hand',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    '/',
    'Donna Gabriel | Educator, presenter and social coach in Melbourne',
    'Donna Gabriel is a Melbourne educator, presenter, and social and relationship coach. She runs After Hours Events for neurodiverse adults, and offers coaching, workshops and speaking.',
  ),
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
}

const profile = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#business`,
      name: 'Donna Gabriel Consulting',
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      email: EMAIL,
      areaServed: { '@type': 'City', name: 'Melbourne, Victoria, Australia' },
    },
    {
      '@type': 'Person',
      name: 'Donna Gabriel',
      url: `${SITE_URL}/#about`,
      image: `${SITE_URL}/images/hero.webp`,
      worksFor: { '@id': `${SITE_URL}/#business` },
      sameAs: ['https://www.instagram.com/donna_gabriel/', 'https://www.linkedin.com/in/donna-gabriel-34693812/'],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
