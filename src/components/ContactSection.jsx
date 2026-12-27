export function ContactSection({ contact }) {
  const { phone, email } = contact

  function call(event) {
    event.preventDefault()
    window.location.href = `tel:${phone.replace(/\s/g, '')}`
  }

  function emailTo(event) {
    event.preventDefault()
    window.location.href = `mailto:${email}`
  }

  return (
    <section id="contact" className="contact-section">
      <p className="section-label">{contact.label}</p>
      <div className="contact-content">
        <h2>{contact.title}</h2>
        <div className="contact-links">
          <a className="contact-value" href="#" onClick={call} aria-label={contact.phoneLabel}>{phone}</a>
          <a className="contact-value" href="#" onClick={emailTo} aria-label={contact.emailLabel}>{email}</a>
        </div>
      </div>
    </section>
  )
}
