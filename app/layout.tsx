import type { Metadata, Viewport } from 'next'
import { Covered_By_Your_Grace, Gabarito, Lexend } from 'next/font/google'
import { contact } from '@/content/site'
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

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0c2f2c',
}

const title = 'Donna Gabriel Consulting | Social programs for neurodiverse adults in Melbourne'
const description =
  'Safe social fun for neurodiverse adults in Melbourne’s south-east. After Hours Events, The Social Club and the DGCreative Day Program, guided by Donna Gabriel since 2012.'

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: 'Donna Gabriel' }],
  metadataBase: new URL('https://donnagabriel.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    url: 'https://donnagabriel.com',
    siteName: 'Donna Gabriel Consulting',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: '/images/hero.webp', width: 1920, height: 1920, alt: 'Donna Gabriel' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/hero.webp'] },
  robots: { index: true, follow: true },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Donna Gabriel Consulting',
  description,
  url: 'https://donnagabriel.com',
  email: contact.email,
  telephone: '+61414250932',
  founder: { '@type': 'Person', name: 'Donna Gabriel' },
  areaServed: 'Melbourne, Victoria, Australia',
  sameAs: [contact.facebookAhe, contact.linkedin, contact.instagram],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${display.variable} ${body.variable} ${hand.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  )
}
