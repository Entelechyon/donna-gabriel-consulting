import About from '@/components/About'
import Beyond from '@/components/Beyond'
import Contact from '@/components/Contact'
import Families from '@/components/Families'
import Faq from '@/components/Faq'
import FirstTime from '@/components/FirstTime'
import Hero from '@/components/Hero'
import Programs from '@/components/Programs'
import Voices from '@/components/Voices'

// Order follows the offer: what it is and who it's for, what you get, how it
// works, why it's safe, who runs it, the questions people ask, then the ask.
export default function Home() {
  return (
    <>
      <Hero />
      <Programs />
      <FirstTime />
      <Families />
      <About />
      <Voices />
      <Beyond />
      <Faq />
      <Contact />
    </>
  )
}
