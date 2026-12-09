import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const initialForm = { name: '', email: '', phone: '', company: '', type: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.'
    if (!form.phone.trim()) nextErrors.phone = 'Please enter a phone number.'
    if (!form.type) nextErrors.type = 'Please select an enquiry type.'
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.'
    if (!form.message.trim()) nextErrors.message = 'Please enter your message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('Please review the highlighted fields.')
      return
    }
    setStatus('Thank you. This demo form has validated your enquiry; no information was transmitted.')
    setForm(initialForm)
  }

  return (
    <>
      <header className="page-hero contact-hero">
        <img src="https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=2000&q=88" alt="Agricultural field under open sky" />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <p className="eyebrow">Get in touch</p>
          <h1>Let’s build a better<br /><em>agricultural future.</em></h1>
        </div>
      </header>
      <section className="contact-section section">
        <div className="container contact-grid">
          <div className="contact-details">
            <SectionHeading eyebrow="Start a conversation" title="We look forward to hearing from you." />
            <p className="contact-lead">For product information, distribution discussions or general enquiries, connect with our team.</p>
            <div className="contact-info">
              <p><MapPin size={20} /><span><b>Office</b>Hyderabad, Telangana, India</span></p>
              <p><Phone size={20} /><span><b>Phone</b>Corporate enquiry line</span></p>
              <p><Mail size={20} /><span><b>Email</b>info@hyderabadcropscience.com</span></p>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>Full name *<input name="name" value={form.name} onChange={update} />{errors.name && <small>{errors.name}</small>}</label>
              <label>Email address *<input name="email" type="email" value={form.email} onChange={update} />{errors.email && <small>{errors.email}</small>}</label>
            </div>
            <div className="form-row">
              <label>Phone number *<input name="phone" value={form.phone} onChange={update} />{errors.phone && <small>{errors.phone}</small>}</label>
              <label>Company name<input name="company" value={form.company} onChange={update} /></label>
            </div>
            <div className="form-row">
              <label>Enquiry type *<select name="type" value={form.type} onChange={update}><option value="">Select type</option><option>Product enquiry</option><option>Distributor enquiry</option><option>General enquiry</option><option>Career enquiry</option></select>{errors.type && <small>{errors.type}</small>}</label>
              <label>Subject *<input name="subject" value={form.subject} onChange={update} />{errors.subject && <small>{errors.subject}</small>}</label>
            </div>
            <label>Message *<textarea name="message" rows="5" value={form.message} onChange={update} />{errors.message && <small>{errors.message}</small>}</label>
            <button type="submit" className="button button-gold">Send enquiry</button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </section>
      <section className="map-section">
        <div className="map-placeholder">
          <div><MapPin size={30} /><h2>Hyderabad, Telangana</h2><p>India</p></div>
        </div>
      </section>
      <section className="faq-section section">
        <div className="container faq-grid">
          <SectionHeading eyebrow="Frequently asked" title="Useful information." />
          <div className="faq-list">
            {[
              ['How can I enquire about a product?', 'Use the product page or the contact form and select Product enquiry.'],
              ['Do you work with distributors?', 'Yes. Distributor enquiries can be submitted through the form by selecting Distributor enquiry.'],
              ['Where is the company located?', 'Hyderabad Crop Science is based in Hyderabad, Telangana, India.'],
            ].map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
