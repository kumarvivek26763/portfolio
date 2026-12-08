import { PROJECTS_META } from '../../data/projects'

export default function ProjectProgress({ activeIndex, total }) {
  return (
    <div className="project-progress-wrap">
      <ol
        className="project-progress"
        style={{ '--project-count': total }}
        aria-label="Project progress"
      >
        {Array.from({ length: total }, (_, index) => (
          <li
            key={index}
            className={`project-progress__segment${
              index === activeIndex ? ' is-active' : ''
            }`}
            aria-current={index === activeIndex ? 'step' : undefined}
          />
        ))}
      </ol>
      <p className="featured__hint">{PROJECTS_META.hint}</p>
    </div>
  )
}
