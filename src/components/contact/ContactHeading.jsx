import ContactSocials from './ContactSocials'

const DESCRIPTION =
  "Have a project in mind? Looking for an opportunity to collaborate? I'm always open to discussing software development, interesting projects and new opportunities."

export default function ContactHeading() {
  return (
    <header className="contact__header">
      <div className="section-head" data-reveal data-reveal-start="top 95%">
        <span className="eyebrow">06 / CONTACT</span>
        <span className="section-head__line" aria-hidden="true" />
      </div>

      <h2 id="contact-title" className="contact__title" data-reveal-group>
        <span className="contact__title-line" data-reveal-item>
          Let&apos;s
        </span>
        <span className="contact__title-line" data-reveal-item>
          Work
        </span>
        <span
          className="contact__title-line contact__title-line--muted"
          data-reveal-item
        >
          Together
        </span>
      </h2>

      <p className="contact__description" data-reveal data-reveal-start="top 95%">
        {DESCRIPTION}
      </p>

      <ContactSocials />
    </header>
  )
}
