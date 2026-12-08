import { PROFILE } from '../../data/profile'

function TechnologyGroup() {
  return (
    <ul className="marquee__group">
      {PROFILE.technologies.map((technology) => (
        <li className="marquee__item" key={technology}>
          {technology}
          <span className="marquee__separator" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
}

export default function TechnologyMarquee() {
  return (
    <section className="marquee" aria-label="Technologies and tools">
      <div className="marquee__track">
        <div className="marquee__copy">
          <TechnologyGroup />
        </div>
        <div className="marquee__copy" aria-hidden="true">
          <TechnologyGroup />
        </div>
      </div>
    </section>
  )
}
