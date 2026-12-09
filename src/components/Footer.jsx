import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-footer" to="/">
            <span className="brand-mark"><svg viewBox="0 0 48 48"><path d="M24 43V20"/><path d="M24 28C15 27 9 22 8 13c9-1 14 4 16 15Z"/><path d="M24 22c9-1 15-6 16-15-9-1-14 4-16 15Z"/></svg></span>
            <span className="brand-text"><strong>Hyderabad</strong><small>Crop Science</small></span>
          </Link>
          <p>Advancing agricultural productivity through responsible science, quality solutions and lasting partnerships.</p>
          <div className="social-links">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="Facebook">f</a>
          </div>
        </div>
        <div>
          <h3>Company</h3>
          <Link to="/about">About us</Link>
          <Link to="/about">Our journey</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Solutions</h3>
          <Link to="/products">Insecticides</Link>
          <Link to="/products">Herbicides</Link>
          <Link to="/products">Fungicides</Link>
          <Link to="/products">Plant nutrition</Link>
        </div>
        <div className="footer-contact">
          <h3>Get in touch</h3>
          <p><MapPin size={16} /> Hyderabad, Telangana, India</p>
          <p><Phone size={16} /> <a href="tel:+91">Corporate enquiries</a></p>
          <p><Mail size={16} /> <a href="mailto:info@hyderabadcropscience.com">info@hyderabadcropscience.com</a></p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Hyderabad Crop Science Pvt. Ltd.</span>
        <span>Responsible Agriculture. Reliable Science.</span>
      </div>
    </footer>
  )
}
