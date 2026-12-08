import { Download } from 'lucide-react'
import Button from '../common/Button'
import { PROFILE } from '../../data/profile'
import { scrollToTarget } from '../../utils/scroll'

export default function HeroActions() {
  const { resume } = PROFILE

  const handleExplore = (event) => {
    event.preventDefault()
    scrollToTarget('#projects')
    window.history.replaceState(null, '', '#projects')
  }

  return (
    <div className="hero__actions" data-hero="actions">
      <Button as="a" href="#projects" variant="primary" onClick={handleExplore}>
        Explore My Work
      </Button>

      <Button
        as="a"
        href={resume.href}
        variant="secondary"
        download={resume.filename}
        aria-describedby={resume.note ? 'hero-resume-note' : undefined}
        title={resume.note ?? undefined}
      >
        <Download size={15} aria-hidden="true" />
        Download Resume
      </Button>

      {resume.note && (
        <span id="hero-resume-note" className="visually-hidden">
          {resume.note}
        </span>
      )}
    </div>
  )
}
