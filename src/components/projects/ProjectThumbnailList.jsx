import ProjectThumbnail from './ProjectThumbnail'

export default function ProjectThumbnailList({ projects, activeIndex, onSelect }) {
  return (
    <ul className="project-thumbnails" aria-label="Select a project">
      {projects.map((project, index) => (
        <ProjectThumbnail
          key={project.id}
          project={project}
          index={index}
          active={index === activeIndex}
          onSelect={onSelect}
        />
      ))}
    </ul>
  )
}
