import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { motion, useReducedMotion } from 'framer-motion'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

export default function SocialRail({ visible }) {
  const reduced = useReducedMotion()
  const links = PROFILE.socials.filter((social) => ICONS[social.icon])

  return (
    <nav
      className={`social-rail${visible ? ' is-visible' : ''}`}
      aria-label="Social links"
      inert={!visible ? true : undefined}
    >
      {links.map((social) => {
        const Icon = ICONS[social.icon]

        return (
          <motion.a
            key={social.id}
            className="social-rail__link"
            href={social.href}
            aria-label={
              social.external
                ? `${social.label} (opens in a new tab)`
                : social.label
            }
            title={social.label}
            whileHover={reduced ? undefined : { y: -2, scale: 1.04 }}
            transition={transitions.fast}
            {...(social.external
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {})}
          >
            <Icon size={16} aria-hidden="true" />
          </motion.a>
        )
      })}
    </nav>
  )
}
