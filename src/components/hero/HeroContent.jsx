import { PROFILE } from '../../data/profile'
import HeroActions from './HeroActions'
import HeroSocials from './HeroSocials'

export default function HeroContent() {
  return (
    <div className="hero__content">
      <div className="hero__label" data-hero="label">
        <span className="eyebrow">01 / Introduction</span>
        <span className="hero__label-line" aria-hidden="true" />
      </div>

      <h1
        id="hero-title"
        className="hero__title"
        aria-label={PROFILE.headlineLines.join(' ')}
      >
        {PROFILE.headlineLines.map((line) => (
          <span className="hero-line-mask" key={line} aria-hidden="true">
            <span className="hero-line" data-hero-line>
              {line}
            </span>
          </span>
        ))}
      </h1>

      <p className="hero__description" data-hero="description">
        {PROFILE.description}
      </p>

      <ul className="hero__stack" data-hero="stack" aria-label="Technical focus">
        {PROFILE.techFocus.map((tech) => (
          <li className="hero__stack-item" key={tech}>
            {tech}
          </li>
        ))}
      </ul>

      <HeroActions />
      <HeroSocials />
    </div>
  )
}
