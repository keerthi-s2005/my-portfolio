import { motion } from 'framer-motion';
import {
  FiCode,
  FiTrendingUp,
  FiZap,
  FiMapPin,
  FiMail,
  FiPhone,
  FiBookOpen,
  FiCompass,
} from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import './About.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const PILLARS = [
  {
    icon: <FiCode size={22} />,
    title: 'Full-Stack Web Engineering',
    desc: 'Python, Flask, MySQL, JavaScript, HTML5 & CSS3 — architecting clean, maintainable web applications from database schema to interactive UI.',
    color: '#7C3AED',
  },
  {
    icon: <FiTrendingUp size={22} />,
    title: 'Data Analytics & Insights',
    desc: 'Pandas, NumPy, Scikit-learn, Excel & Tableau — exploratory data analysis, pipeline manipulation, and insightful visual reporting dashboards.',
    color: '#6D28D9',
  },
  {
    icon: <FiZap size={22} />,
    title: 'Applied AI & Practical Systems',
    desc: 'Integrating AI-driven capabilities and automated algorithmic logic to solve real-world e-commerce, health, and operational challenges.',
    color: '#4C1D95',
  },
];

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
        >
          <div className="section-eyebrow">About Me</div>
          <h2 className="section-title">
            Transforming Ideas into <span className="gradient-text">Software & Data Solutions</span>
          </h2>
          <p className="section-subtitle">
            A dedicated MCA student and developer blending modern web engineering with data analytics and AI tools.
          </p>
        </motion.div>

        <div className="about__layout">
          {/* Left Column: Story & Areas of Interest */}
          <motion.div
            className="about__story"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__story-card card">
              <h3 className="about__story-title">My Background & Journey</h3>
              <p className="about__story-text">
                I'm <strong>KEERTHIGA SRI S</strong>, an MCA student at <strong>Periyar University</strong> with
                a solid foundation in full-stack web development, Python, MySQL, Flask, and data analytics.
                I completed my Bachelor of Science in Computer Science from <strong>Kunthavai Naachiyaar
                Government Arts and Science College for Women</strong>, graduating with a distinguished score of <strong>80.05%</strong>.
              </p>
              <p className="about__story-text">
                Through practical internships at <strong>Tech S Cube</strong> (Full Stack Development)
                and <strong>Livewire, Thanjavur</strong> (IoT), I developed hands-on competencies in building
                responsive web interfaces, testing and debugging frontend-to-backend workflows, and applying
                sensing automation concepts in real-world environments.
              </p>
              <p className="about__story-text">
                Currently pursuing my Master's degree (2025–2027), I am driven by software engineering,
                artificial intelligence, and data-driven systems, eager to apply my technical skills to
                tackle real-world challenges.
              </p>

              {/* Areas of Interest */}
              <div className="about__interest-wrap">
                <span className="about__interest-label">Key Areas of Interest</span>
                <div className="about__interest-tags">
                  {personalInfo.areasOfInterest.map((interest) => (
                    <span key={interest} className="about__interest-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Philosophy Quote */}
              <div className="about__philosophy">
                <span className="about__philosophy-icon">
                  <FiCompass size={18} style={{ color: '#7C3AED' }} />
                </span>
                <p>
                  <em>"Combining analytical rigor with clean code to build impactful, user-centric technology."</em>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Deep Purple Profile Snapshot Card */}
          <motion.div
            className="about__snapshot-column"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__snapshot-card">
              <div className="about__snapshot-header">
                <span className="about__snapshot-badge">PROFILE SNAPSHOT</span>
                <h4 className="about__snapshot-title">Developer Details</h4>
              </div>

              <div className="about__snapshot-items">
                {personalInfo.snapshot.map((item) => (
                  <div key={item.label} className="about__snapshot-row">
                    <span className="about__snapshot-key">{item.label}</span>
                    <span className="about__snapshot-val">{item.value}</span>
                  </div>
                ))}
              </div>

              <div className="about__snapshot-divider" />

              <div className="about__contact-items">
                <div className="about__contact-item">
                  <FiMapPin className="about__contact-icon" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="about__contact-item">
                  <FiMail className="about__contact-icon" />
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                </div>
                <div className="about__contact-item">
                  <FiPhone className="about__contact-icon" />
                  <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                </div>
                <div className="about__contact-item">
                  <FiBookOpen className="about__contact-icon" />
                  <span>Periyar Univ (MCA) · Kunthavai Naachiyaar (B.Sc. CS)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3 Core Pillars */}
        <div className="about__pillars">
          {PILLARS.map((item, i) => (
            <motion.div
              key={item.title}
              className="about__pillar-card card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <div
                className="about__pillar-icon"
                style={{
                  background: 'var(--bg-lavender)',
                  color: item.color,
                  border: '1px solid var(--border)',
                }}
              >
                {item.icon}
              </div>
              <h4 className="about__pillar-title">{item.title}</h4>
              <p className="about__pillar-desc">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
