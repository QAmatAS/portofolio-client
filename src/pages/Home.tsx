import { About } from '../components/About'
import { Contact } from '../components/Contact'
import { Hero } from '../components/Hero'
import { Projects } from '../components/Projects'
import { Services } from '../components/Services'
import { useScrollReveal } from '../hooks/useScrollReveal'

export function Home() {
  useScrollReveal()

  return (
    <main id="main">
      <Hero />
      <Projects />
      <Services />
      <About />
      <Contact />
    </main>
  )
}
