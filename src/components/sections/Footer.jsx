import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import './Contact.css';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand-wrap">
            <div className="footer__brand" onClick={() => scrollTo('hero')}>
              <span className="footer__brand-badge">KS.</span>
              <div>
                <div className="footer__brand-name">{personalInfo.name}</div>
                <div className="footer__tagline">
                  {personalInfo.role} · {personalInfo.subRoles.join(' · ')}
                </div>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="footer__socials">
            {[
              { href: personalInfo.github, icon: <FiGithub size={17} />, label: 'GitHub' },
              { href: personalInfo.linkedin, icon: <FiLinkedin size={17} />, label: 'LinkedIn' },
              { href: `mailto:${personalInfo.email}`, icon: <FiMail size={17} />, label: 'Email' },
              { href: `tel:${personalInfo.phone}`, icon: <FiPhone size={17} />, label: 'Phone' },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="footer__social-btn"
                whileHover={{ y: -2 }}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Nav links */}
        <nav className="footer__nav" aria-label="Footer navigation">
          {NAV_LINKS.map((link) => (
            <button key={link.id} className="footer__nav-link" onClick={() => scrollTo(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="footer__divider" />

        <div className="footer__bottom">
          <p className="footer__copy">
            © {currentYear} <strong>{personalInfo.name}</strong>. Built with React & Vite.
          </p>
          <span className="footer__made">
            Thanjavur, Tamil Nadu, India · Periyar University MCA
          </span>
        </div>
      </div>
    </footer>
  );
}
