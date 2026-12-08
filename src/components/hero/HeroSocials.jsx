import { motion, useReducedMotion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

export default function HeroSocials() {
  const reduced = useReducedMotion()

  return (
    <ul className="hero__socials" data-hero="socials" aria-label="Contact and social links">
      {PROFILE.socials.map((social) => {
        const Icon = ICONS[social.icon]

        return (
          <li key={social.id}>
            <motion.a
              className="hero__social-link"
              href={social.href}
              aria-label={
                social.external
                  ? `${social.label} (opens in a new tab)`
                  : social.label
              }
              {...(social.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.94 }}
              transition={transitions.fast}
            >
              <Icon size={17} aria-hidden="true" />
            </motion.a>
          </li>
        )
      })}
    </ul>
  )
}
