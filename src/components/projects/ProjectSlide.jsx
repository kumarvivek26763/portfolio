const pad = (value) => String(value).padStart(2, '0')

export default function ProjectSlide({
  project,
  index,
  total,
  active,
  onOpen,
}) {
  return (
    <article
      className={`project-slide${active ? ' is-active' : ''}`}
      data-project-slide
      aria-label={`${project.title}, project ${index + 1} of ${total}`}
    >
      <button
        type="button"
        className="project-slide__media-button"
        onClick={onOpen}
        aria-label={`Open details for ${project.title}`}
        tabIndex={active ? 0 : -1}
      >
        <img
          className="project-slide__image"
          data-project-image
          src={project.showcaseImage}
          alt={project.imageNote}
          width="1600"
          height="900"
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </button>

      <div className="project-slide__overlay">
        <div className="project-slide__top">
          <p className="project-slide__index" data-project-title-prefix>
            {pad(index + 1)} / {pad(total)}
          </p>
          <h3 className="project-slide__title" data-project-title>
            {project.title}
          </h3>
          <p className="project-slide__category">[{project.category}]</p>
          <ul
            className="project-slide__tech"
            data-project-tech
            aria-label={`${project.title} technologies`}
          >
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
