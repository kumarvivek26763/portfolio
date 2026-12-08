import { PROFILE } from '../../data/profile'
import ExperienceHeader from './ExperienceHeader'
import ExperienceTimeline from './ExperienceTimeline'

export default function Experience() {
  const { experience } = PROFILE

  return (
    <section
      id="experience"
      className="section experience"
      aria-labelledby="experience-title"
    >
      <div className="container-shell">
        <ExperienceHeader {...experience} />
        <ExperienceTimeline records={experience.records} />
      </div>
    </section>
  )
}
