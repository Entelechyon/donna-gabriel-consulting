import About from '@/components/About'
import Beyond from '@/components/Beyond'
import Contact from '@/components/Contact'
import Families from '@/components/Families'
import Faq from '@/components/Faq'
import FirstTime from '@/components/FirstTime'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Programs from '@/components/Programs'
import Voices from '@/components/Voices'

// Order follows the offer: what it is and who it's for, what you get, how it
// works, why it's safe, who runs it, the questions people ask, then the ask.
export default function Home() {
  return (
    <>
      <a href="#programs" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">
        Skip to the programs
      </a>
      <Header />
      <main>
        <Hero />
        <Programs />
        <FirstTime />
        <Families />
        <About />
        <Voices />
        <Beyond />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
