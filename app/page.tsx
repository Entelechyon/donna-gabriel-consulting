import Hero from '@/components/Hero'
import About from '@/components/About'
import Methodology from '@/components/Methodology'
import Services from '@/components/Services'
import Community from '@/components/Community'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Questions from '@/components/Questions'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Methodology />
      <Community />
      <Testimonials />
      <Questions />
      <Contact />
    </>
  )
}
