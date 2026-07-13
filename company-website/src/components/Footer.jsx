import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-mark">B</span>
          <span className="footer-brand-name">Brightly</span>
          <p className="footer-tagline">
            Simple tools to help you learn, grow, and get things done.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Get in touch</h4>
            <p>brightlyteam@gmail.com</p>
            <p>+91 1234567890</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Brightly. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
