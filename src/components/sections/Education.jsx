import { LuGraduationCap } from 'react-icons/lu';
import { FiAward, FiCalendar, FiBookOpen } from 'react-icons/fi';
import { education } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Education.css';

export default function Education() {
  const headerRef = useReveal();
  const timelineRef = useReveal(80);

  return (
    <section id="education" className="education section">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">Education</div>
          <h2 className="section-title">
            Academic <span className="accent-text">Qualifications</span>
          </h2>
          <p className="section-subtitle">
            Academic background in computer applications and computer science.
          </p>
        </div>

        <div ref={timelineRef} className="education__timeline reveal">
          <div className="education__spine" aria-hidden="true" />

          {education.map((edu, index) => (
            <article key={edu.id} className="education__timeline-item">
              <div className="education__node" aria-hidden="true">
                {index < 2 ? <LuGraduationCap size={19} /> : <FiBookOpen size={18} />}
              </div>

              <div className="education__entry-card card">
                <div className="education__entry-top">
                  <div className="education__entry-badges">
                    {edu.years && (
                      <span className="education__period-badge">
                        <FiCalendar size={12} aria-hidden="true" />
                        <span>{edu.years}</span>
                      </span>
                    )}
                    {edu.status && (
                      <span className="badge badge-purple">{edu.status}</span>
                    )}
                  </div>

                  {edu.score && (
                    <span className="education__score-badge">
                      <FiAward size={13} aria-hidden="true" />
                      <span>Score: {edu.score}</span>
                    </span>
                  )}
                </div>

                <h3 className="education__entry-degree">{edu.degree}</h3>
                <p className="education__entry-institution">{edu.institution}</p>

                {edu.focus && edu.focus.length > 0 && (
                  <div className="education__entry-focus">
                    {edu.focus.map((item) => (
                      <span key={item} className="tech-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
