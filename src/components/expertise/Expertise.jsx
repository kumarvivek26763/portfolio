import { motion, useReducedMotion } from 'framer-motion'
import { PROFILE } from '../../data/profile'
import { transitions } from '../../animations/framer'

export default function Expertise() {
  const { expertise } = PROFILE
  const reduced = useReducedMotion()

  return (
    <section id="skills" className="section expertise" aria-labelledby="expertise-title">
      <div className="container-shell">
        <div className="section-head" data-reveal>
          <span className="eyebrow">{expertise.eyebrow}</span>
          <span className="section-head__line" aria-hidden="true" />
        </div>

        <h2 id="expertise-title" className="expertise__title" data-reveal>
          {expertise.heading}
        </h2>

        <ul className="expertise__grid" data-reveal-group>
          {expertise.categories.map((category) => (
            <li className="expertise__item" key={category.id} data-reveal-item>
              <motion.article
                className="expertise__item-inner"
                whileHover={reduced ? undefined : { y: -4 }}
                transition={transitions.base}
              >
                <span className="expertise__number" aria-hidden="true">
                  {category.number}
                </span>
                <div className="expertise__content">
                  <h3 className="expertise__item-title">{category.title}</h3>
                  <p className="expertise__description">{category.description}</p>
                  <ul className="expertise__technologies" aria-label={`${category.title} technologies`}>
                    {category.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
