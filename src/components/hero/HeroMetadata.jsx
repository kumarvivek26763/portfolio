import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { scrollToTarget } from '../../utils/scroll'
import { transitions } from '../../animations/framer'

export default function HeroMetadata() {
  const reduced = useReducedMotion()

  const handleScroll = (event) => {
    event.preventDefault()
    scrollToTarget('#projects')
    window.history.replaceState(null, '', '#projects')
  }

  return (
    <div className="hero__metadata" data-hero="meta">
      <div className="container-shell hero__metadata-inner">
        <span className="hero__meta-item">Based in {PROFILE.location}</span>
        <span className="hero__meta-item">{PROFILE.role}</span>
        <motion.a
          className="hero__scroll-cue link-underline"
          href="#projects"
          onClick={handleScroll}
          whileHover={reduced ? undefined : { y: 2 }}
          transition={transitions.fast}
        >
          Selected work
          <ArrowDown size={14} aria-hidden="true" />
        </motion.a>
      </div>
    </div>
  )
}
