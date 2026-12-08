import { motion, useReducedMotion } from 'framer-motion'
import { transitions } from '../../animations/framer'

export default function ProjectThumbnail({ project, index, active, onSelect }) {
  const reduced = useReducedMotion()

  return (
    <li>
      <button
        type="button"
        className="project-thumbnail"
        aria-label={`Show project ${index + 1}: ${project.title}`}
        aria-current={active ? 'true' : undefined}
        onClick={() => onSelect(index)}
      >
        <motion.span
          className="project-thumbnail__inner"
          whileHover={reduced ? undefined : { x: 3 }}
          transition={transitions.fast}
        >
          <img
            className="project-thumbnail__image"
            src={project.thumbnail}
            alt=""
            width="1600"
            height="900"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
          <span className="project-thumbnail__marker" aria-hidden="true" />
        </motion.span>
      </button>
    </li>
  )
}
