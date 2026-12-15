import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import './Navbar.css';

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

export default function Navbar() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isManualScroll = useRef(false);
  const rafId = useRef(null);
  const manualTimer = useRef(null);

  // High-performance rAF-based scroll-spy
  const runScrollSpy = useCallback(() => {
    if (isManualScroll.current) return;
    const scrollY = window.scrollY;
    setScrolled(scrollY > 20);

    const OFFSET = 140;
    let current = 'hero';

    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + scrollY;
      if (scrollY + OFFSET >= top) current = link.id;
    }
    setActive(current);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(runScrollSpy);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    runScrollSpy();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [runScrollSpy]);

  const handleNavClick = (id) => {
    setActive(id);
    setMobileOpen(false);
    isManualScroll.current = true;

    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }

    clearTimeout(manualTimer.current);
    manualTimer.current = setTimeout(() => {
      isManualScroll.current = false;
    }, 900);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner container">
        {/* KS. Brand mark */}
        <button
          className="navbar__brand"
          onClick={() => handleNavClick('hero')}
          aria-label="KEERTHIGA SRI S - Home"
        >
          <span className="navbar__brand-badge">KS.</span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{personalInfo.name}</span>
            <span className="navbar__brand-role">PORTFOLIO</span>
          </span>
        </button>

        {/* Desktop Links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <div className="navbar__links">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                className={`navbar__link ${active === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleNavClick(link.id)}
                aria-current={active === link.id ? 'page' : undefined}
              >
                {active === link.id && (
                  <motion.span
                    className="navbar__pill"
                    layoutId="activeNavTab"
                    transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                  />
                )}
                <span className="navbar__link-label">{link.label}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Prominent "Let's Connect" Action */}
        <div className="navbar__actions">
          <button
            onClick={() => handleNavClick('contact')}
            className="btn btn-primary navbar__connect-btn"
          >
            <span>Let's Connect</span>
            <FiArrowUpRight size={15} />
          </button>

          <button
            className="navbar__hamburger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="navbar__mobile-list">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  className={`navbar__mobile-link ${active === link.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(link.id)}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.035 }}
                >
                  <span>{link.label}</span>
                  {active === link.id && <span className="navbar__mobile-dot" />}
                </motion.button>
              ))}
            </div>

            <div className="navbar__mobile-divider" />

            <div className="navbar__mobile-actions">
              <button
                onClick={() => handleNavClick('contact')}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Let's Connect</span>
                <FiArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
