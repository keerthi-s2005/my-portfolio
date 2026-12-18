import { useId, useState, useRef, lazy, Suspense } from 'react';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiTag,
  FiCalendar,
  FiFileText,
  FiShield,
  FiMaximize2,
  FiX,
} from 'react-icons/fi';
import { projects } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import TechIcon from '../common/TechIcon.jsx';
import './Projects.css';

const ProjectModal = lazy(() => import('./ProjectModal.jsx'));

export function ProjectPreview({ iconKey }) {
  const gradId = useId();

  if (iconKey === 'pricing') {
    return (
      <div className="concept-card concept-card--pricing">
        <div className="concept-card__header">
          <span className="concept-pill concept-pill--lavender">E-Commerce + ML Pipeline</span>
          <span className="concept-stack-icons" aria-hidden="true">
            <TechIcon name="python" size={15} />
            <TechIcon name="flask" size={15} />
            <TechIcon name="scikit" size={15} />
            <TechIcon name="sqlite" size={15} />
          </span>
        </div>

        <div className="concept-pricing__stage">
          {/* Product Illustration */}
          <div className="concept-node concept-node--product">
            <svg viewBox="0 0 48 48" className="concept-svg-icon" aria-hidden="true">
              <rect x="6" y="10" width="36" height="30" rx="8" fill="#F3EEFF" stroke="#C4B5FD" strokeWidth="1.8" />
              <path d="M16 14v-3a8 8 0 0 1 16 0v3" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
              <path d="M18 24l4 4 8-8" fill="none" stroke="#EC4899" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="concept-node__text">
              <strong>Product Catalog</strong>
              <span>Demand &amp; stock signals</span>
            </div>
          </div>

          {/* Pricing Curve without invented values */}
          <div className="concept-curve-panel" aria-hidden="true">
            <svg viewBox="0 0 320 96" className="concept-curve-svg">
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#F472B6" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <line x1="12" y1="24" x2="308" y2="24" stroke="#EDE9FE" strokeDasharray="4 4" />
              <line x1="12" y1="52" x2="308" y2="52" stroke="#EDE9FE" strokeDasharray="4 4" />
              <line x1="12" y1="78" x2="308" y2="78" stroke="#EDE9FE" strokeDasharray="4 4" />
              <path
                d="M12,72 C64,66 96,34 152,44 C208,54 244,18 308,22 L308,88 L12,88 Z"
                fill={`url(#${gradId})`}
              />
              <path
                d="M12,72 C64,66 96,34 152,44 C208,54 244,18 308,22"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <circle cx="96" cy="42" r="4" fill="#F472B6" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="152" cy="44" r="4.5" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="244" cy="24" r="4" fill="#EC4899" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="308" cy="22" r="5" fill="#6D28D9" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
            <div className="concept-curve-caption">Dynamic Price Curve · Random Forest Regressor</div>
          </div>

          {/* Connected Workflow & Database Nodes */}
          <div className="concept-workflow-row">
            <div className="concept-mini-node">
              <TechIcon name="flask" size={14} />
              <span>Flask Routes</span>
            </div>
            <span className="concept-connector" aria-hidden="true" />
            <div className="concept-mini-node concept-mini-node--blush">
              <TechIcon name="scikit" size={14} />
              <span>ML Inference</span>
            </div>
            <span className="concept-connector" aria-hidden="true" />
            <div className="concept-mini-node">
              <TechIcon name="sqlite" size={14} />
              <span>SQLite Store</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (iconKey === 'health') {
    return (
      <div className="concept-card concept-card--health">
        <div className="concept-card__header">
          <span className="concept-pill concept-pill--mint">Wellness &amp; Risk Estimation</span>
          <span className="concept-stack-icons" aria-hidden="true">
            <TechIcon name="react" size={15} />
            <TechIcon name="flask" size={15} />
            <TechIcon name="mysql" size={15} />
            <TechIcon name="scikit" size={15} />
          </span>
        </div>

        <div className="concept-health__stage">
          {/* Healthcare Emblem + Heartbeat Pulse */}
          <div className="concept-health__hero">
            <div className="concept-health__emblem" aria-hidden="true">
              <svg viewBox="0 0 56 56" className="concept-svg-emblem">
                <path
                  d="M28 6L46 13v13c0 12-8.2 21-18 24C18.2 47 10 38 10 26V13L28 6z"
                  fill="#ECFDF5"
                  stroke="#10B981"
                  strokeWidth="2"
                />
                <path
                  d="M28 19v16M20 27h16"
                  stroke="#059669"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="concept-pulse-wrap" aria-hidden="true">
              <svg viewBox="0 0 240 64" className="concept-pulse-svg">
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#10B981" />
                    <stop offset="55%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <path
                  d="M4,34 L46,34 L60,18 L72,48 L88,10 L102,52 L116,28 L128,34 L170,34 L182,22 L194,42 L206,34 L236,34"
                  fill="none"
                  stroke={`url(#${gradId})`}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="88" cy="10" r="3.8" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx="194" cy="42" r="3.8" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="1.5" />
              </svg>
              <span className="concept-pulse-label">BMI · Lifestyle Profile · Risk Classifier</span>
            </div>
          </div>

          {/* Connected AI & Wellness Architecture */}
          <div className="concept-workflow-row">
            <div className="concept-mini-node concept-mini-node--mint">
              <TechIcon name="react" size={14} />
              <span>React Assessment</span>
            </div>
            <span className="concept-connector" aria-hidden="true" />
            <div className="concept-mini-node">
              <TechIcon name="scikit" size={14} />
              <span>Risk Classifier</span>
            </div>
            <span className="concept-connector" aria-hidden="true" />
            <div className="concept-mini-node concept-mini-node--mint">
              <TechIcon name="mysql" size={14} />
              <span>MySQL Records</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="concept-card concept-card--expense">
      <div className="concept-card__header">
        <span className="concept-pill concept-pill--blue">Personal Finance Workflow</span>
        <span className="concept-stack-icons" aria-hidden="true">
          <TechIcon name="python" size={15} />
          <TechIcon name="flask" size={15} />
          <TechIcon name="mysql" size={15} />
          <TechIcon name="javascript" size={15} />
        </span>
      </div>

      <div className="concept-expense__stage">
        <div className="concept-expense__top">
          {/* Wallet Illustration */}
          <div className="concept-wallet-box" aria-hidden="true">
            <svg viewBox="0 0 64 56" className="concept-wallet-svg">
              <rect x="8" y="14" width="44" height="32" rx="8" fill="#EAF4FF" stroke="#3B82F6" strokeWidth="2" />
              <path d="M14 14v-3a5 5 0 0 1 5-5h23a4 4 0 0 1 4 4v4" fill="#FFE5DD" stroke="#FB923C" strokeWidth="1.8" />
              <rect x="36" y="24" width="20" height="12" rx="4" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.8" />
              <circle cx="43" cy="30" r="2.3" fill="#EA580C" />
            </svg>
            <span>Budget &amp; Records</span>
          </div>

          {/* Abstract Financial Chart (No fabricated amounts) */}
          <div className="concept-abstract-chart" aria-hidden="true">
            <svg viewBox="0 0 200 84" className="concept-chart-svg">
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.65" />
                </linearGradient>
              </defs>
              <line x1="12" y1="70" x2="188" y2="70" stroke="#DBEAFE" strokeWidth="1.5" />
              <rect x="22" y="34" width="22" height="36" rx="5" fill={`url(#${gradId})`} />
              <rect x="56" y="20" width="22" height="50" rx="5" fill="#3B82F6" opacity="0.82" />
              <rect x="90" y="42" width="22" height="28" rx="5" fill="#FDBA74" />
              <rect x="124" y="26" width="22" height="44" rx="5" fill={`url(#${gradId})`} />
              <rect x="158" y="14" width="22" height="56" rx="5" fill="#FB923C" opacity="0.88" />
              <path d="M33,28 L67,16 L101,34 L135,20 L169,10" fill="none" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
            </svg>
            <span className="concept-chart-caption">Category &amp; Date Analytics</span>
          </div>
        </div>

        {/* Expense Category & Feature Icons */}
        <div className="concept-workflow-row">
          <div className="concept-mini-node concept-mini-node--blue">
            <FiShield size={13} aria-hidden="true" />
            <span>Auth &amp; Recovery</span>
          </div>
          <div className="concept-mini-node concept-mini-node--peach">
            <FiTag size={13} aria-hidden="true" />
            <span>Categories</span>
          </div>
          <div className="concept-mini-node concept-mini-node--blue">
            <FiCalendar size={13} aria-hidden="true" />
            <span>Date Filters</span>
          </div>
          <div className="concept-mini-node concept-mini-node--peach">
            <FiFileText size={13} aria-hidden="true" />
            <span>CSV / PDF</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectorThumbnail({ pastelTone, iconKey }) {
  return (
    <div className={`project-thumb project-thumb--${pastelTone}`} aria-hidden="true">
      {iconKey === 'pricing' && (
        <svg viewBox="0 0 64 42" className="project-thumb__svg">
          <rect x="6" y="7" width="52" height="28" rx="5" fill="#FFFFFF" stroke="#DDD6FE" />
          <path d="M12 27 C22 25 28 16 38 20 C44 22 48 14 52 13" fill="none" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="52" cy="13" r="2.5" fill="#EC4899" />
        </svg>
      )}
      {iconKey === 'health' && (
        <svg viewBox="0 0 64 42" className="project-thumb__svg">
          <rect x="6" y="7" width="52" height="28" rx="5" fill="#FFFFFF" stroke="#A7F3D0" />
          <path d="M12 22 L21 22 L25 14 L30 29 L35 12 L40 26 L44 22 L52 22" fill="none" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {iconKey === 'expense' && (
        <svg viewBox="0 0 64 42" className="project-thumb__svg">
          <rect x="6" y="7" width="52" height="28" rx="5" fill="#FFFFFF" stroke="#BFDBFE" />
          <rect x="14" y="21" width="7" height="9" rx="2" fill="#93C5FD" />
          <rect x="24" y="15" width="7" height="15" rx="2" fill="#3B82F6" />
          <rect x="34" y="19" width="7" height="11" rx="2" fill="#FDBA74" />
          <rect x="44" y="12" width="7" height="18" rx="2" fill="#FB923C" />
        </svg>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState('next');
  const [selectedProject, setSelectedProject] = useState(null);
  const cinema = useRef(null);
  const touchStartRef = useRef({ x: null, y: null });
  const lastTriggerRef = useRef(null);
  const headerRef = useReveal();
  const stageRef = useReveal(60);

  const total = projects.length;
  const activeProject = projects[activeIndex];
  const pad = (n) => String(n).padStart(2, '0');

  const goToIndex = (index, dir) => {
    const normalized = ((index % total) + total) % total;
    if (normalized === activeIndex) return;
    setSlideDir(dir || (normalized > activeIndex ? 'next' : 'prev'));
    setActiveIndex(normalized);
  };

  const handlePrev = () => goToIndex(activeIndex - 1, 'prev');
  const handleNext = () => goToIndex(activeIndex + 1, 'next');

  const handleTouchStart = (e) => {
    const touch = e.changedTouches[0];
    touchStartRef.current = {
      x: touch?.clientX ?? null,
      y: touch?.clientY ?? null,
    };
  };

  const handleTouchEnd = (e) => {
    const { x: startX, y: startY } = touchStartRef.current;
    touchStartRef.current = { x: null, y: null };
    if (startX === null || startY === null) return;
    const touch = e.changedTouches[0];
    const endX = touch?.clientX ?? startX;
    const endY = touch?.clientY ?? startY;
    const deltaX = endX - startX;
    const deltaY = endY - startY;
    // Only treat gesture as horizontal swipe when clearly horizontal, preserving vertical scroll
    if (Math.abs(deltaX) >= 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const openModal = (project, e) => {
    lastTriggerRef.current = e.currentTarget;
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        {/* Header Row with Counter & Arrow Controls on Top Right */}
        <div ref={headerRef} className="projects__top-bar reveal">
          <div>
            <div className="section-eyebrow">Project showcase</div>
            <h2 className="projects__heading">Selected Projects</h2>
          </div>

          <div className="projects__controls" aria-label="Project navigation">
            <span className="projects__counter" aria-live="polite">
              <strong>{pad(activeIndex + 1)}</strong> / {pad(total)}
            </span>

            <div className="projects__arrow-group">
              <button
                type="button"
                className="projects__arrow-btn"
                onClick={handlePrev}
                aria-label="Previous project"
                title="Previous project"
              >
                <FiArrowLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="projects__arrow-btn"
                onClick={handleNext}
                aria-label="Next project"
                title="Next project"
              >
                <FiArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Featured Project Showcase Container */}
        <div ref={stageRef} className="reveal">
          <div
            className="projects__stage" data-tone={activeProject.pastelTone}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            aria-roledescription="carousel"
            aria-label="Featured software projects"
          >
            <div
              key={activeProject.id}
              className={`projects__featured projects__featured--${slideDir}`}
            >
              {/* Left 55%: White Browser Frame Preview */}
              <div className="projects__preview-col">
                <div className="film-set">
                  <div className="film-top"><span>FRAME {activeProject.number} / {pad(total)}</span>
                    <button type="button" onClick={()=>cinema.current.showModal()} aria-label="Expand project preview"><FiMaximize2/> Expand</button>
                  </div>
                <div className="projects__browser-frame">
                  <ProjectPreview iconKey={activeProject.iconKey} />
                </div>
                <div className="film-strip" aria-hidden="true">{projects.map((item,i)=><i key={item.id} className={activeIndex===i?'current':''}/>)}</div>
                </div>
                <p className="projects__preview-note">{activeProject.image?.caption}</p>
              </div>

              {/* Right 45%: Project Info, Stack & Actions */}
              <div className="projects__details-col">
                <div className="projects__meta-row">
                  <span className="badge badge-purple">{activeProject.category}</span>
                  <span className="badge badge-lavender">{activeProject.badge}</span>
                </div>

                <h3 className="projects__title">
                  <span className="projects__title-num">{activeProject.number}.</span>{' '}
                  {activeProject.title}
                </h3>

                <p className="projects__desc">{activeProject.description}</p>

                <div className="projects__tech-list" aria-label="Technologies used">
                  {activeProject.technologies.map((item) => (
                    <span key={item.name} className="tech-tag">
                      <TechIcon name={item.iconKey} size={14} />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>

                <div className="projects__actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={(e) => openModal(activeProject, e)}
                  >
                    <span>View Case Study</span>
                    <FiArrowUpRight size={16} aria-hidden="true" />
                  </button>

                  {activeProject.githubUrl && (
                    <a
                      key={`${activeProject.id}-github`}
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary projects__github-btn"
                      aria-label={`View ${activeProject.title} repository on GitHub`}
                    >
                      <FiGithub size={16} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {activeProject.liveDemoUrl && (
                    <a
                      key={`${activeProject.id}-demo`}
                      href={activeProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-purple"
                      aria-label={`Open ${activeProject.title} live demo`}
                    >
                      <FiExternalLink size={15} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Project Selector */}
          <div className="projects__selector" role="group" aria-label="Select a project">
            {projects.map((proj, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  
                  aria-pressed={isSelected}
                  className={`project-selector-item ${isSelected ? 'project-selector-item--active' : ''}`}
                  onClick={() => goToIndex(idx)}
                >
                  <SelectorThumbnail pastelTone={proj.pastelTone} iconKey={proj.iconKey} />
                  <div className="project-selector-item__text">
                    <span className="project-selector-item__num">{proj.number}</span>
                    <span className="project-selector-item__name">{proj.shortTitle}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <dialog className="film-dialog" ref={cinema} aria-label="Project gallery" onKeyDown={handleKeyDown}>
        <div className="film-top"><strong aria-live="polite">{activeProject.number} · {activeProject.shortTitle}</strong>
          <button type="button" aria-label="Close gallery" onClick={()=>cinema.current.close()}><FiX size={20}/></button>
        </div>
        <div className="projects__browser-frame" key={activeProject.id}><ProjectPreview iconKey={activeProject.iconKey}/></div>
        <p className="projects__preview-note">{activeProject.image.caption}</p>
        <div className="film-top">
          <button type="button" onClick={handlePrev}><FiArrowLeft/> Previous</button>
          <a href={activeProject.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <button type="button" onClick={handleNext}>Next <FiArrowRight/></button>
        </div>
      </dialog>
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal project={selectedProject} onClose={closeModal} />
        </Suspense>
      )}
    </section>
  );
}
