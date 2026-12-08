import { PROFILE } from '../../data/profile'

export default function HeroVisual() {
  const { portrait } = PROFILE

  return (
    <figure className="hero__visual">
      <div className="hero-visual__frame" data-hero="visual">
        <img
          className="hero-visual__image"
          src={portrait.src}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>
    </figure>
  )
}
