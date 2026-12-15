import { motion } from 'framer-motion';
import { FiCalendar, FiCheck } from 'react-icons/fi';
import { experience } from '../../data/index.js';
import './Experience.css';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={fadeUp}
        >
          <div className="section-eyebrow">Practical Experience</div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-subtitle">
            Hands-on internship experience developing responsive web applications and experimenting with IoT automation systems.
          </p>
        </motion.div>

        <div className="experience__timeline">
          {/* Timeline center line */}
          <div className="experience__line" />

          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              className={`experience__item ${i % 2 === 0 ? 'experience__item--left' : 'experience__item--right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Dot on line */}
              <div
                className="experience__dot"
                style={{
                  background: exp.color || 'var(--primary-purple)',
                  boxShadow: '0 0 0 4px var(--bg-lavender)',
                }}
              />

              {/* Card */}
              <motion.div
                className="experience__card card"
                whileHover={{ y: -4 }}
              >
                <div className="experience__card-header">
                  <div className="experience__meta">
                    <span className="badge badge-purple">
                      <FiCalendar size={12} /> {exp.period}
                    </span>
                    <span className="badge badge-lavender">{exp.type}</span>
                  </div>
                  <div className="experience__domain-badge">
                    {exp.domain}
                  </div>
                </div>

                <h3 className="experience__role">{exp.role}</h3>
                <p className="experience__company">{exp.company}</p>

                <ul className="experience__contributions">
                  {exp.contributions.map((c, ci) => (
                    <li key={ci} className="experience__contribution">
                      <span className="experience__bullet">
                        <FiCheck size={12} />
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                <div className="experience__tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
