import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { EMAIL, SITE_URL } from '@/lib/site'
import { pageMetadata } from '@/lib/utils'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata(
    '/',
    'Donna Gabriel | Social & relationship training in Melbourne',
    'Explore social events and relationship training for neurodiverse adults in Melbourne. Find After Hours Events or book a discovery call with Donna Gabriel.',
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
    <html lang="en-AU">
      <body className={inter.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:p-3 focus:bg-white focus:z-50">Skip to content</a>
        <Navigation />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
