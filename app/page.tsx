import About from '@/components/About'
import Beyond from '@/components/Beyond'
import Contact from '@/components/Contact'
import Families from '@/components/Families'
import Faq from '@/components/Faq'
import FirstTime from '@/components/FirstTime'
import Hero from '@/components/Hero'
import Programs from '@/components/Programs'
import Voices from '@/components/Voices'
import Ways from '@/components/Ways'
import WhoIHelp from '@/components/WhoIHelp'

// Donna comes first: who she is, who she works with, what backs that up and
// how to start. The programs follow, with After Hours Events leading them.
// Rebuilt hourly so the "next After Hours" date moves on by itself.
export const revalidate = 3600

export default function Home() {
  return (
    <>
      <Hero />
      <WhoIHelp />
      <About />
      <Voices />
      <Ways />
      <Programs />
      <FirstTime />
      <Families />
      <Beyond />
      <Faq />
      <Contact />
    </>
  )
}
