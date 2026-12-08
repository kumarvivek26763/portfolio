import { PROJECTS } from '../../data/projects'
import ProjectProgress from './ProjectProgress'
import ProjectSlide from './ProjectSlide'

export default function ProjectShowcase({ activeIndex, onOpenDetails }) {
  const activeProject = PROJECTS[activeIndex]

  return (
    <div className="featured__showcase">
      <div className="featured__stage">
        {PROJECTS.map((project, index) => (
          <ProjectSlide
            key={project.id}
            project={project}
            index={index}
            total={PROJECTS.length}
            active={index === activeIndex}
            onOpen={() => onOpenDetails(project)}
          />
        ))}
        <ProjectProgress activeIndex={activeIndex} total={PROJECTS.length} />
      </div>

      <p className="featured__asset-note">
        {activeProject?.imageNote}
      </p>
    </div>
  )
}
