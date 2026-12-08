import { useEffect, useRef } from 'react'
import About from './components/about/About'
import SkipLink from './components/common/SkipLink'
import Contact from './components/contact/Contact'
import Experience from './components/experience/Experience'
import Expertise from './components/expertise/Expertise'
import FoundationPreview from './components/layout/FoundationPreview'
import Hero from './components/hero/Hero'
import Navbar from './components/navigation/Navbar'
import SocialRail from './components/navigation/SocialRail'
import FeaturedProjects from './components/projects/FeaturedProjects'
import TechnologyMarquee from './components/technology/TechnologyMarquee'
import { destroySmoothScroll, initSmoothScroll } from './animations/smoothScroll'
import { useScrollDirection } from './hooks/useScrollDirection'
import { useScrollReveals } from './hooks/useScrollReveals'

export default function App() {
  const scopeRef = useRef(null)
  const { navHidden, scrolled } = useScrollDirection()

  useScrollReveals(scopeRef)

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  return (
    <div ref={scopeRef} className="app-shell">
      <SkipLink />
      <Navbar hidden={navHidden} />
      <main id="main-content" className="foundation" tabIndex={-1}>
        <Hero />
        <About />
        <TechnologyMarquee />
        <Expertise />
        <FeaturedProjects />
        <Experience />
        <Contact />
        <FoundationPreview />
      </main>
      <SocialRail visible={scrolled} />
    </div>
  )
}
