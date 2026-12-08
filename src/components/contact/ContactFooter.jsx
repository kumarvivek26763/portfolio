import { ArrowUp } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { SITE_META } from '../../data/navigation'
import { scrollToTarget } from '../../utils/scroll'
import { transitions } from '../../animations/framer'

export default function ContactFooter() {
  const reduced = useReducedMotion()

  return (
    <footer className="contact__footer" data-reveal>
      <div className="contact__footer-brand">VK.dev</div>
      <p className="contact__footer-identity">
        {SITE_META.name} — {SITE_META.role}
      </p>
      <p className="contact__footer-copyright">
        © {new Date().getFullYear()}. All rights reserved.
      </p>
      <motion.button
        type="button"
        className="contact__back-to-top"
        onClick={() => scrollToTarget('#home')}
        whileHover={reduced ? undefined : { y: -2 }}
        transition={transitions.fast}
      >
        Back to top
        <ArrowUp size={14} aria-hidden="true" />
      </motion.button>
    </footer>
  )
}
