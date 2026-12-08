import ContactFooter from './ContactFooter'
import ContactHeading from './ContactHeading'
import ContactInformation from './ContactInformation'

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container-shell">
        <div className="contact__layout">
          <ContactHeading />
          <ContactInformation />
        </div>
        <ContactFooter />
      </div>
    </section>
  )
}
