import { motion, useReducedMotion } from 'framer-motion'
import { Coffee } from 'lucide-react'
import {
  SiGithub,
  SiGit,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPostman,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiTailwindcss,
} from 'react-icons/si'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

const ICONS = {
  si: {
    springboot: SiSpringboot,
    hibernate: SiHibernate,
    react: SiReact,
    mysql: SiMysql,
    javascript: SiJavascript,
    html5: SiHtml5,
    tailwindcss: SiTailwindcss,
    spring: SiSpring,
    git: SiGit,
    github: SiGithub,
    postman: SiPostman,
  },
  lucide: {
    java: Coffee,
  },
}

export default function TechnologyIcons() {
  const reduced = useReducedMotion()
  const { technologiesHeading, technologyIcons } = PROFILE.about

  return (
    <div className="about__tech">
      <h3 className="about__tech-title" data-reveal>
        {technologiesHeading}
      </h3>

      <ul className="tech-grid" data-reveal-group>
        {technologyIcons.map((item) => {
          const Icon = ICONS[item.library]?.[item.icon]

          if (!Icon) return null

          return (
            <li className="tech-grid__item" key={item.id} data-reveal-item>
              <motion.div
                className="tech-grid__inner"
                whileHover={reduced ? undefined : { y: -3 }}
                transition={transitions.fast}
              >
                <Icon size={26} aria-hidden="true" />
                <span className="tech-grid__label">{item.label}</span>
              </motion.div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
