import { useState, useMemo, useRef } from 'react';
import { skillCategories } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import TechIcon from '../common/TechIcon.jsx';
import './Skills.css';

export default function Skills() {
  const [activeId, setActiveId] = useState('all');
  const headerRef = useReveal();
  const contentRef = useReveal(80);
  const tabRefs = useRef([]);

  const tabs = useMemo(
    () => [
      { id: 'all', title: 'All', shortTitle: 'All' },
      ...skillCategories.map((cat) => ({
        id: cat.id,
        title: cat.title,
        shortTitle: cat.shortTitle || cat.title,
      })),
    ],
    []
  );

  const visibleCategories = useMemo(() => {
    if (activeId === 'all') return skillCategories;
    return skillCategories.filter((cat) => cat.id === activeId);
  }, [activeId]);

  const selectTab = (index) => {
    const target = tabs[index];
    if (!target) return;
    setActiveId(target.id);
    const btn = tabRefs.current[index];
    if (btn && typeof btn.scrollIntoView === 'function') {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      btn.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleTabKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="skills" className="skills section section-alt">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">Technical Skills</div>
          <h2 className="section-title">
            Tools &amp; <span className="accent-text">Technologies</span>
          </h2>
          <p className="section-subtitle">
            Technologies I use to build web applications, develop APIs and explore data.
          </p>
        </div>

        <div ref={contentRef} className="reveal">
          {/* Category Filters */}
          <div className="skills__controls">
            <div className="filter-bar" role="tablist" aria-label="Skill categories">
              {tabs.map((tab, index) => {
                const isSelected = activeId === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`skill-tab-${tab.id}`}
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={`filter-tab ${isSelected ? 'active' : ''}`}
                    onClick={() => selectTab(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    <span className="filter-tab__full">{tab.title}</span>
                    <span className="filter-tab__short">{tab.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Grouped Skills Layout */}
          <div
            className="skills__groups"
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeId}`}
          >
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
