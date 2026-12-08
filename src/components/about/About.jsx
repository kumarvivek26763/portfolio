import { PROFILE } from '../../data/profile'
import TechnologyIcons from './TechnologyIcons'

export default function About() {
  const { about } = PROFILE

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container-shell">
        <div className="section-head" data-reveal>
          <span className="eyebrow">{about.eyebrow}</span>
          <span className="section-head__line" aria-hidden="true" />
        </div>

        <h2 id="about-title" className="about__title" data-reveal>
          {about.heading}
        </h2>

        <div className="about__layout">
          <div className="about__main">
            <div className="about__bio">
              {about.paragraphs.map((paragraph) => (
                <p className="about__paragraph" key={paragraph.slice(0, 24)} data-reveal>
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="about__meta" data-reveal>
              {about.metadata.map((item) => (
                <div className="about__meta-item" key={item.id}>
                  <dt className="eyebrow">{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <TechnologyIcons />
        </div>
      </div>
    </section>
  )
}
