import { NAV_ITEMS } from '../../data/navigation'

export default function FoundationPreview() {
  const anchors = NAV_ITEMS.filter(
    (item) =>
      !['home', 'about', 'skills', 'projects', 'experience', 'contact'].includes(
        item.id
      )
  )

  return (
    <>
      {anchors.map((item, index) => (
        <section
          key={item.id}
          id={item.id}
          className="foundation-anchor"
          aria-label={`${item.label} anchor`}
        >
          <div className="container-shell foundation-anchor__inner" data-reveal>
            <span className="eyebrow">{String(index + 1).padStart(2, '0')}</span>
            <span className="foundation-anchor__label">{item.label}</span>
          </div>
        </section>
      ))}
    </>
  )
}
