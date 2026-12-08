import ExperienceItem from './ExperienceItem'

export default function ExperienceTimeline({ records }) {
  return (
    <ol
      className="experience__timeline"
      data-reveal-group
      aria-label="Professional experience"
    >
      {records.map((record) => (
        <ExperienceItem key={record.id} record={record} />
      ))}
    </ol>
  )
}
