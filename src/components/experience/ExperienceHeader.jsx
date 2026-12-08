export default function ExperienceHeader({ eyebrow, heading, description }) {
  return (
    <header className="experience__header">
      <div className="section-head" data-reveal>
        <span className="eyebrow">{eyebrow}</span>
        <span className="section-head__line" aria-hidden="true" />
      </div>

      <h2 id="experience-title" className="experience__title" data-reveal>
        {heading}
      </h2>

      <p className="experience__description" data-reveal>
        {description}
      </p>
    </header>
  )
}
