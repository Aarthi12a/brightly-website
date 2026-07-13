import { useState } from 'react'
import Footer from '../components/Footer.jsx'
import { PhoneIcon, MailIcon, LocationIcon } from '../components/Icons.jsx'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend yet — this just confirms the form works.
    // Wire this up to your API or an email service (e.g. Formspree) later.
    console.log('Contact form submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <>
      <section className="page-header">
        <div className="section-inner">
          <span className="eyebrow">Contact Us</span>
          <h1>We'd love to hear from you</h1>
          <p>Questions, feedback, or just want to say hi? Send us a message.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            {submitted && (
              <div className="form-success">
                Thanks! Your message has been sent — we'll get back to you soon.
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Aarthi"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="yourmail@gmail.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 987XXXXXXX"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="How can we help?"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary form-submit">
              Send Message
            </button>
          </form>

          <div className="contact-info">
            <h3>Contact Details</h3>
            <div className="contact-info-item">
              <LocationIcon />
              <p>12 south street,Tirunelveli <br />Tamil Nadu,India</p>
            </div>
            <div className="contact-info-item">
              <PhoneIcon />
              <p>+91 1234567890</p>
            </div>
            <div className="contact-info-item">
              <MailIcon />
              <p>brightlyteam@gmail.com</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact
