import { useState, useMemo } from 'react';
import { skillCategories } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import TechIcon from '../common/TechIcon.jsx';
import './Skills.css';

export default function Skills() {
  const [activeId, setActiveId] = useState('all');
  const headerRef = useReveal();
  const contentRef = useReveal(80);

  const visibleCategories = useMemo(() => {
    if (activeId === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.id === activeId);
  }, [activeId]);

  return (
    <section id="skills" className="skills section section-alt">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">Technical Skills</div>
          <h2 className="section-title">
            Tools &amp; <span className="accent-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Verified technical skills across full-stack web development, databases, data analytics, and machine learning.
          </p>
        </div>

        <div ref={contentRef} className="reveal">
          {/* Category Filters */}
          <div className="skills__controls">
            <div className="filter-bar" role="tablist" aria-label="Skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeId === 'all'}
                className={`filter-tab ${activeId === 'all' ? 'active' : ''}`}
                onClick={() => setActiveId('all')}
              >
                All
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === cat.id}
                  className={`filter-tab ${activeId === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveId(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          {/* Clean Grouped Skills Layout */}
          <div className="skills__groups" role="tabpanel">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="skill-group card">
                <div className="skill-group__header">
                  <h3 className="skill-group__title">{cat.title}</h3>
                  <span className="skill-group__count">{cat.skills.length}</span>
                </div>

                <ul className="skill-group__list" aria-label={cat.title}>
                  {cat.skills.map((skill) => (
                    <li key={skill.name} className="skill-chip">
                      <span className="skill-chip__icon">
                        <TechIcon name={skill.iconKey} size={20} />
                      </span>
                      <span className="skill-chip__name">{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
