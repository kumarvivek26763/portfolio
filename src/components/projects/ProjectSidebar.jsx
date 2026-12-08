import { PROJECTS_META } from '../../data/projects'
import ProjectThumbnailList from './ProjectThumbnailList'

export default function ProjectSidebar({
  projects,
  activeIndex,
  onSelect,
  onViewAll,
}) {
  return (
    <div className="featured__sidebar">
      <span className="eyebrow">{PROJECTS_META.eyebrow}</span>

      <h2 id="featured-title" className="featured__title">
        {PROJECTS_META.headingLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h2>

      <p className="featured__description">{PROJECTS_META.description}</p>

      <ProjectThumbnailList
        projects={projects}
        activeIndex={activeIndex}
        onSelect={onSelect}
      />

      <button
        type="button"
        className="featured__view-all"
        onClick={onViewAll}
        aria-haspopup="dialog"
      >
        {PROJECTS_META.viewAllLabel}
      </button>
    </div>
  )
}
