import { useRef } from 'react'
import { useHeroAnimation } from '../../animations/heroAnimation'
import HeroContent from './HeroContent'
import HeroMetadata from './HeroMetadata'
import HeroVisual from './HeroVisual'

export default function Hero() {
  const scopeRef = useRef(null)

  useHeroAnimation(scopeRef)

  return (
    <section ref={scopeRef} id="home" className="hero" aria-labelledby="hero-title">
      <div className="container-shell hero__inner">
        <HeroContent />
        <HeroVisual />
      </div>
      <HeroMetadata />
    </section>
  )
}
