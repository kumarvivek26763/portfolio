import { motion, useReducedMotion } from 'framer-motion'
import { transitions } from '../../animations/framer'

export default function ExperienceItem({ record }) {
  const reduced = useReducedMotion()

  return (
    <li className="experience__item" data-reveal-item>
      <motion.article
        className="experience__item-inner"
        whileHover={reduced ? undefined : { x: 4 }}
        transition={transitions.base}
      >
        <span className="experience__index" aria-hidden="true">
          {record.number}
        </span>
        <span className="experience__marker" aria-hidden="true" />

        <div className="experience__content">
          <div className="experience__lead">
            <h3 className="experience__organization">{record.organization}</h3>
            <p className="experience__role">{record.role}</p>
          </div>

          <div className="experience__detail">
            <dl className="experience__meta">
              <div className="experience__meta-item">
                <dt className="eyebrow">Location</dt>
                <dd>{record.location}</dd>
              </div>
              <div className="experience__meta-item">
                <dt className="eyebrow">Status</dt>
                <dd className="experience__status">{record.status}</dd>
              </div>
            </dl>

            <p className="experience__note">{record.description}</p>

            <ul
              className="experience__technologies"
              aria-label={`${record.organization} focus areas`}
            >
              {record.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </li>
  )
}
