import { motion } from 'framer-motion';
import { LuGraduationCap } from 'react-icons/lu';
import { FiAward, FiCalendar, FiBookOpen } from 'react-icons/fi';
import { education } from '../../data/index.js';
import './Education.css';

const TIMELINE_ICONS = [
  <LuGraduationCap size={20} key="mca" />,
  <LuGraduationCap size={20} key="bsc" />,
  <FiBookOpen size={19} key="hsc" />,
  <FiBookOpen size={19} key="sslc" />,
];

export default function Education() {
  return (
    <section id="education" className="education section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Academic Milestones</div>
          <h2 className="section-title">
            Education & <span className="gradient-text">Academic Qualifications</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive record of my academic journey from foundational schooling to postgraduate studies in computer applications.
          </p>
        </motion.div>

        {/* Academic Highlights Overview Bar */}
        <motion.div
          className="education__metrics-bar"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="education__metric-item">
            <span className="education__metric-val gradient-text">MCA</span>
            <span className="education__metric-lbl">Periyar University (2025–2027)</span>
          </div>
          <div className="education__metric-divider" />
          <div className="education__metric-item">
            <span className="education__metric-val gradient-text">80.05%</span>
            <span className="education__metric-lbl">B.Sc. Computer Science</span>
          </div>
          <div className="education__metric-divider" />
          <div className="education__metric-item">
            <span className="education__metric-val gradient-text">81.40%</span>
            <span className="education__metric-lbl">HSC — Class 12</span>
          </div>
          <div className="education__metric-divider" />
          <div className="education__metric-item">
            <span className="education__metric-val gradient-text">77.17%</span>
            <span className="education__metric-lbl">SSLC — Class 10</span>
          </div>
        </motion.div>

        {/* Connected Vertical Education Timeline showing all 4 entries */}
        <div className="education__timeline">
          {/* Continuous vertical connector spine */}
          <div className="education__spine" />

          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              className="education__timeline-item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.12, duration: 0.55 }}
            >
              {/* Timeline Node Icon */}
              <div
                className="education__node"
                style={{
                  background: edu.color || 'var(--primary-purple)',
                  boxShadow: '0 0 0 5px var(--bg-lavender)',
                }}
              >
                {TIMELINE_ICONS[index] || <LuGraduationCap size={18} />}
              </div>

              {/* Education Entry Card */}
              <motion.div
                className="education__entry-card card"
                whileHover={{ y: -3 }}
              >
                <div className="education__entry-header">
                  <div>
                    <div className="education__entry-badges">
                      {edu.years && (
                        <span className="education__period-badge">
                          <FiCalendar size={12} /> {edu.years}
                        </span>
                      )}

                      {edu.status && (
                        <span className="badge badge-purple">
                          {edu.status}
                        </span>
                      )}

                      {edu.score && (
                        <span className="education__score-badge">
                          <FiAward size={13} style={{ color: 'var(--primary-purple)' }} />
                          <span>{edu.score}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="education__entry-degree">{edu.degree}</h3>
                    <p className="education__entry-institution">{edu.institution}</p>
                  </div>
                </div>

                {edu.focus && edu.focus.length > 0 && (
                  <div className="education__entry-focus">
                    <span className="education__focus-heading">Curriculum & Highlights:</span>
                    <div className="education__focus-tags">
                      {edu.focus.map((item) => (
                        <span key={item} className="tech-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
