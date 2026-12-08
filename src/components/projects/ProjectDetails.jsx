import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useDialogFocus } from '../../hooks/useDialogFocus'
import { transitions } from '../../animations/framer'

export default function ProjectDetails({ project, onClose }) {
  const dialogRef = useRef(null)
  const reduced = useReducedMotion()

  useDialogFocus(onClose, dialogRef)

  const links = [
    { label: 'Source code', href: project.githubUrl, external: true },
    { label: 'Backend source', href: project.backendUrl, external: true },
    { label: 'Live demo', href: project.liveUrl, external: true },
  ].filter((link) => link.href)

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
        className="project-detail"
        ref={dialogRef}
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.99 }}
        transition={reduced ? { duration: 0 } : transitions.base}
      >
        <button
          type="button"
          className="project-detail__close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="project-detail__media">
          <img
            src={project.showcaseImage}
            alt={project.imageNote}
            width="1600"
            height="900"
            loading="eager"
            decoding="async"
          />
        </div>

        <div className="project-detail__body">
          <p className="eyebrow">{project.category}</p>
          <h2 id="project-detail-title" className="project-detail__title">
            {project.title}
          </h2>
          <p className="project-detail__status">{project.status}</p>
          <p className="project-detail__description">{project.fullDescription}</p>

          <div className="project-detail__section">
            <h3>Overview</h3>
            <p>{project.overview}</p>
          </div>

          <div className="project-detail__section">
            <h3>Technologies</h3>
            <ul className="project-detail__tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>

          <div className="project-detail__section">
            <h3>Key features</h3>
            <ul className="project-detail__features">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          {project.galleryImages?.length > 0 && (
            <div className="project-detail__section">
              <h3>Screenshots</h3>
              <div className="project-detail__gallery">
                {project.galleryImages.map((image, index) => (
                  <figure className="project-detail__gallery-item" key={image}>
                    <img
                      src={image}
                      alt={`${project.title} — ${
                        project.galleryCaptions?.[index] ?? 'application screenshot'
                      }`}
                      width="1900"
                      height="920"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>
                      {project.galleryCaptions?.[index] ??
                        `Screenshot ${index + 1}`}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {project.challenges && (
            <div className="project-detail__section">
              <h3>Challenges</h3>
              <p>{project.challenges}</p>
            </div>
          )}

          {project.solutions && (
            <div className="project-detail__section">
              <h3>Solutions</h3>
              <p>{project.solutions}</p>
            </div>
          )}

          <div className="project-detail__links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
            {!links.length && (
              <p className="project-detail__unavailable">
                No public link was provided for this project.
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
