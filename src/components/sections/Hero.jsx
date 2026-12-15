import { motion } from 'framer-motion';
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiArrowRight,
  FiDownload,
  FiCode,
  FiPhone,
} from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import {
  SiPython,
  SiReact,
  SiJavascript,
  SiFlask,
  SiMysql,
  SiPandas,
} from 'react-icons/si';
import { personalInfo } from '../../data/index.js';
import './Hero.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero section">
      {/* Soft lavender ambient shapes */}
      <div className="hero__ambient hero__ambient--top-right" />
      <div className="hero__ambient hero__ambient--bottom-left" />

      <div className="container hero__container">
        {/* Left Column: Greeting, Name, Summary, Actions */}
        <div className="hero__content">
          {/* Availability Badge */}
          <motion.div
            className="hero__badge"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
          >
            <span className="availability-dot" />
            <span className="hero__badge-text">{personalInfo.availability}</span>
          </motion.div>

          {/* Heading with Soft Purple Accent */}
          <motion.div
            className="hero__title-wrap"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.15}
          >
            <span className="hero__greeting">Hello, I'm</span>
            <h1 className="hero__name">
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>
          </motion.div>

          {/* Primary Role & Subroles */}
          <motion.div
            className="hero__role-bar"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.25}
          >
            <span className="hero__role-lead">Full-Stack Web Developer</span>
            <span className="hero__role-dot">·</span>
            <span className="hero__role-sub">Python & Data Analytics</span>
            <span className="hero__role-dot">·</span>
            <span className="hero__role-sub">MCA Student</span>
          </motion.div>

          {/* Short Professional Summary */}
          <motion.p
            className="hero__summary"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.35}
          >
            MCA student at <strong>Periyar University</strong> with a strong foundation in full-stack web
            development, Python, MySQL, Flask, and data analytics. Building clean, user-friendly
            applications and intelligent data systems.
          </motion.p>

          {/* Tech Quick-Pills */}
          <motion.div
            className="hero__tech-pills"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.42}
          >
            <span className="tech-tag">
              <SiPython size={13} style={{ color: '#7C3AED' }} /> Python
            </span>
            <span className="tech-tag">
              <SiReact size={13} style={{ color: '#7C3AED' }} /> React.js
            </span>
            <span className="tech-tag">
              <SiFlask size={13} style={{ color: '#4C1D95' }} /> Flask
            </span>
            <span className="tech-tag">
              <SiMysql size={13} style={{ color: '#7C3AED' }} /> MySQL
            </span>
            <span className="tech-tag">
              <SiPandas size={13} style={{ color: '#4C1D95' }} /> Pandas
            </span>
            <span className="tech-tag">
              <SiJavascript size={13} style={{ color: '#7C3AED' }} /> JavaScript
            </span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
          >
            <button className="btn btn-primary" onClick={scrollToProjects}>
              <span>View My Projects</span>
              <FiArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" onClick={scrollToContact}>
              <span>Contact Me</span>
            </button>
            <a
              href={personalInfo.resumeUrl}
              download="Keerthiga_Resume.pdf"
              className="btn btn-outline-purple"
              aria-label="Download Resume PDF"
            >
              <FiDownload size={15} />
              <span>Resume</span>
            </a>
          </motion.div>

          {/* Socials & Location */}
          <motion.div
            className="hero__meta"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.58}
          >
            <div className="hero__socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hero__social-btn"
                aria-label="GitHub Profile"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero__social-btn"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin size={17} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hero__social-btn"
                aria-label="Send Email"
              >
                <FiMail size={17} />
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="hero__social-btn"
                aria-label="Call Phone"
              >
                <FiPhone size={17} />
              </a>
            </div>

            <div className="hero__meta-divider" />

            <div className="hero__location">
              <FiMapPin size={14} style={{ color: 'var(--primary-purple)' }} />
              <span>{personalInfo.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Portrait in Elegant Rounded Frame & Information Cards */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Portrait Card */}
          <div className="hero__portrait-wrapper">
            <div className="hero__portrait-card">
              <img
                src="/images/keerthiga-profile.jpg"
                alt="KEERTHIGA SRI S - Full-Stack Web Developer"
                className="hero__portrait-img"
                loading="eager"
              />
              <div className="hero__portrait-overlay" />
            </div>

            {/* Soft Ambient Shadow Frame */}
            <div className="hero__portrait-glow" />

            {/* Floating Info Badge 1: MCA Student */}
            <motion.div
              className="hero__floating-card hero__floating-card--top"
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero__floating-icon">
                <LuGraduationCap size={16} />
              </div>
              <div className="hero__floating-text">
                <span className="hero__floating-title">MCA Student</span>
                <span className="hero__floating-sub">Periyar University (2025–2027)</span>
              </div>
            </motion.div>

            {/* Floating Info Badge 2: Professional Highlight */}
            <motion.div
              className="hero__floating-card hero__floating-card--bottom"
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="hero__floating-icon hero__floating-icon--purple">
                <FiCode size={15} />
              </div>
              <div className="hero__floating-text">
                <span className="hero__floating-title">B.Sc. CS Graduate</span>
                <span className="hero__floating-sub">Distinction: 80.05%</span>
              </div>
            </motion.div>
          </div>

          {/* Highlights Row Below Portrait */}
          <div className="hero__stats-row">
            <div className="hero__stat-card card">
              <span className="hero__stat-number">3</span>
              <span className="hero__stat-label">Projects Built</span>
            </div>
            <div className="hero__stat-card card">
              <span className="hero__stat-number">2</span>
              <span className="hero__stat-label">Internships</span>
            </div>
            <div className="hero__stat-card card">
              <span className="hero__stat-number">80.05%</span>
              <span className="hero__stat-label">B.Sc. Score</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
