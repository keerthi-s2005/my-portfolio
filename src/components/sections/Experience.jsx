import { FiCalendar, FiCheck } from 'react-icons/fi';
import { experience } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import './Experience.css';

export default function Experience() {
  const headerRef = useReveal();
  const listRef = useReveal(80);

  return (
    <section id="experience" className="experience section section-alt">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">Experience</div>
          <h2 className="section-title">
            Internship <span className="accent-text">Experience</span>
          </h2>
          <p className="section-subtitle">
            Practical industry exposure across full-stack web development and IoT prototyping.
          </p>
        </div>

        <div ref={listRef} className="experience__timeline reveal">
          <div className="experience__line" aria-hidden="true" />

          {experience.map((exp) => (
            <article key={exp.id} className="experience__item">
              <div className="experience__dot" aria-hidden="true" />

              <div className="experience__card card">
                <div className="experience__card-header">
                  <div>
                    <p className="experience__company">{exp.company}</p>
                    <h3 className="experience__role">{exp.role}</h3>
                  </div>

                  <div className="experience__meta">
                    <span className="badge badge-purple">
                      <FiCalendar size={12} aria-hidden="true" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="badge badge-lavender">{exp.type}</span>
                  </div>
                </div>

                <ul className="experience__contributions">
                  {exp.contributions.map((c, ci) => (
                    <li key={ci} className="experience__contribution">
                      <span className="experience__bullet" aria-hidden="true">
                        <FiCheck size={12} />
                      </span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                {exp.outcome && (
                  <p className="experience__outcome">
                    <strong>Outcome:</strong> {exp.outcome}
                  </p>
                )}

                <div className="experience__tags" aria-label="Technologies used">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
