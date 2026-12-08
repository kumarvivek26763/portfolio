import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { motion, useReducedMotion } from 'framer-motion'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
}

export default function ContactSocials() {
  const reduced = useReducedMotion()
  const links = PROFILE.socials.filter((social) => ICONS[social.icon])

  return (
    <ul
      className="contact__socials"
      aria-label="Contact links"
      data-reveal
      data-reveal-start="top 95%"
    >
      {links.map((social) => {
        const Icon = ICONS[social.icon]

        return (
          <li key={social.id}>
            <motion.a
              className="contact__social-link"
              href={social.href}
              aria-label={
                social.external
                  ? `${social.label} (opens in a new tab)`
                  : social.label
              }
              title={social.label}
              whileHover={reduced ? undefined : { y: -3 }}
              transition={transitions.fast}
              {...(social.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <Icon size={16} aria-hidden="true" />
            </motion.a>
          </li>
        )
      })}
    </ul>
  )
}
