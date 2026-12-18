import { FiGithub, FiLinkedin, FiMail, FiArrowRight, FiDownload, FiEye } from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import { scrollToContactForm } from '../../utils/contactScroll.js';
import TechIcon from '../common/TechIcon.jsx';
import './Hero.css';

export default function Hero({ onOpenResume }) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero__container">
        {/* Left Side */}
        <div className="hero__content">
          <div className="hero__badge">
            <span className="availability-dot" aria-hidden="true" />
            <span className="hero__badge-text">{personalInfo.availability}</span>
          </div>

          <p className="hero__greeting">Hello, I&apos;m</p>
          <h1 className="hero__name">{personalInfo.name}</h1>
          <p className="hero__role">{personalInfo.role}</p>

          <p className="hero__summary">{personalInfo.heroDescription}</p>

          {/* Technology Badges */}
          <div className="hero__tech-pills" aria-label="Core technologies">
            {personalInfo.heroTechBadges.map((tech) => (
              <span key={tech.name} className="tech-tag">
                <TechIcon name={tech.iconKey} size={14} />
                <span>{tech.name}</span>
              </span>
            ))}
          </div>

          {/* Primary Actions */}
          <div className="hero__actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={scrollToProjects}
            >
              <span>View My Work</span>
              <FiArrowRight size={16} aria-hidden="true" />
            </button>

            <div className="hero__resume-group">
              <a
                href={personalInfo.resumeUrl}
                download="Keerthiga_Resume.pdf"
                className="btn btn-outline-purple hero__resume-download"
                aria-label="Download Resume PDF"
              >
                <FiDownload size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                className="hero__resume-preview-btn"
                onClick={onOpenResume}
                aria-label="Preview Resume"
                title="Preview Resume"
              >
                <FiEye size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="hero__socials" aria-label="Social links">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <FiGithub size={18} aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <FiLinkedin size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToContactForm}
              className="hero__social-btn"
              aria-label="Go to contact form"
              title="Contact Form"
            >
              <FiMail size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Side: Soft Rounded Rectangular Portrait with Offset Pastel Frame */}
        <div className="hero__visual">
          <div className="hero__portrait-stage">
            <div className="hero__portrait-frame">
              <picture>
                <source srcSet="/images/keerthiga-profile.avif" type="image/avif" />
                <source srcSet="/images/keerthiga-profile.webp" type="image/webp" />
                <img
                  src="/images/keerthiga-profile-640.jpg"
                  alt="Keerthiga Sri S, Full-Stack Developer"
                  className="hero__portrait-img"
                  width="365"
                  height="456"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
