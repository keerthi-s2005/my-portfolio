import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { NAV_LINKS, personalInfo } from '../../data/index.js';
import { scrollToContactForm } from '../../utils/contactScroll.js';
import './Contact.css';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          <a href="#hero" className="footer__brand" onClick={(e) => scrollTo(e, 'hero')}>
            <span className="footer__brand-badge" aria-hidden="true">
              {personalInfo.initials}
            </span>
            <div>
              <div className="footer__brand-name">{personalInfo.name}</div>
              <div className="footer__tagline">
                {personalInfo.role} · {personalInfo.subRoles.join(' · ')}
              </div>
            </div>
          </a>

          <div className="footer__socials" aria-label="Social links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="footer__social-btn"
            >
              <FiGithub size={17} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="footer__social-btn"
            >
              <FiLinkedin size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToContactForm}
              aria-label="Go to contact form"
              title="Contact Form"
              className="footer__social-btn"
            >
              <FiMail size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="footer__nav-link"
              onClick={(e) => scrollTo(e, link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} <strong>{personalInfo.name}</strong>. Built with React &amp; Vite.
          </p>
          <span className="footer__made">{personalInfo.location}</span>
        </div>
      </div>
    </footer>
  );
}
