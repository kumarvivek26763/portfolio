import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { useDialogFocus } from '../../hooks/useDialogFocus'
import { transitions } from '../../animations/framer'

export default function AllProjects({ onClose, onOpenProject }) {
  const dialogRef = useRef(null)
  const reduced = useReducedMotion()

  useDialogFocus(onClose, dialogRef)

  return (
    <motion.div
      className="project-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transitions.fast}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        className="project-detail project-detail--list"
        ref={dialogRef}
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="all-projects-title"
        initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
        transition={reduced ? { duration: 0 } : transitions.base}
      >
        <button
          type="button"
          className="project-detail__close"
          onClick={onClose}
          aria-label="Close all projects"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="project-detail__body">
          <p className="eyebrow">Project index</p>
          <h2 id="all-projects-title" className="project-detail__title">
            All projects
          </h2>
          <p className="project-detail__description">
            Every verified project in this portfolio, using the same data as the
            featured showcase.
          </p>

          <ul className="all-projects__list">
            {PROJECTS.map((project, index) => (
              <li key={project.id}>
                <button
                  type="button"
                  className="all-projects__item"
                  onClick={() => onOpenProject(project)}
                >
                  <span className="all-projects__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="all-projects__info">
                    <span className="all-projects__title">{project.title}</span>
                    <span className="all-projects__category">
                      {project.category}
                    </span>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}
