import { FiCode, FiTrendingUp, FiCpu, FiTarget } from 'react-icons/fi';
import { aboutContent } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import './About.css';

const PILLAR_ICONS = {
  code: <FiCode size={20} aria-hidden="true" />,
  analytics: <FiTrendingUp size={20} aria-hidden="true" />,
  ai: <FiCpu size={20} aria-hidden="true" />,
};

export default function About() {
  const headerRef = useReveal();
  const bodyRef = useReveal(60);
  const pillarsRef = useReveal(120);

  return (
    <section id="about" className="about section">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">{aboutContent.eyebrow}</div>
          <h2 className="section-title">
            {aboutContent.titleStart}{' '}
            <span className="accent-text">{aboutContent.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{aboutContent.subtitle}</p>
        </div>

        <div ref={bodyRef} className="about__grid reveal">
          {/* Narrative Breakdown */}
          <div className="about__narrative card">
            <div className="about__blocks">
              {aboutContent.sections.map((item) => (
                <div key={item.id} className="about__block">
                  <h3 className="about__block-title">{item.label}</h3>
                  <p className="about__block-text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Opportunities Card */}
          <aside className="about__seeking card">
            <div className="about__seeking-icon">
              <FiTarget size={20} aria-hidden="true" />
            </div>
            <h3 className="about__seeking-title">{aboutContent.seeking.label}</h3>
            <p className="about__seeking-text">{aboutContent.seeking.text}</p>

            <div className="about__focus-list">
              <span className="about__focus-label">Core Focus Areas</span>
              <div className="about__focus-tags">
                <span className="tech-tag">Full-Stack Web</span>
                <span className="tech-tag">Python & Flask</span>
                <span className="tech-tag">Data Analytics</span>
                <span className="tech-tag">Applied AI</span>
              </div>
            </div>
          </aside>
        </div>

        {/* 3 Focus Pillars */}
        <div ref={pillarsRef} className="about__pillars reveal">
          {aboutContent.pillars.map((pillar) => (
            <div key={pillar.title} className="about__pillar card">
              <div className="about__pillar-icon">
                {PILLAR_ICONS[pillar.iconKey]}
              </div>
              <h3 className="about__pillar-title">{pillar.title}</h3>
              <p className="about__pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
