import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiX,
  FiArrowUpRight,
  FiGithub,
  FiCheck,
  FiActivity,
  FiPieChart,
  FiCpu,
} from 'react-icons/fi';
import { projects, personalInfo } from '../../data/index.js';
import './Projects.css';

// Well-proportioned, visually consistent illustrative preview components
function DynamicPricingPreview() {
  return (
    <div className="project-card__visual">
      <div className="preview-window">
        <div className="preview-topbar">
          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="preview-url-text">pricing.engine/v1</span>
          <span className="preview-live-tag">
            <span className="preview-pulse-dot" /> Dynamic Active
          </span>
        </div>

        <div className="preview-surface">
          <div className="preview-row preview-row--header">
            <div>
              <span className="preview-sub-caption">SKU #4082 · Wireless Audio</span>
              <div className="preview-item-name">Adaptive Price Optimizer</div>
            </div>
            <div className="preview-pricing-badge">
              <span className="preview-strike">₹4,999</span>
              <span className="preview-active-price">₹4,249</span>
            </div>
          </div>

          {/* SVG Trendline Graphic */}
          <div className="preview-graph-container">
            <svg viewBox="0 0 320 60" className="preview-svg-graph" preserveAspectRatio="none">
              <defs>
                <linearGradient id="pricingGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M0,45 Q40,15 80,30 T160,18 T240,32 T320,12 L320,60 L0,60 Z"
                fill="url(#pricingGradient)"
              />
              <path
                d="M0,45 Q40,15 80,30 T160,18 T240,32 T320,12"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="160" cy="18" r="4" fill="#4C1D95" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="320" cy="12" r="4" fill="#7C3AED" stroke="#FFFFFF" strokeWidth="2" />
            </svg>
          </div>

          <div className="preview-stat-chips">
            <span className="preview-chip">Margin: 24.8%</span>
            <span className="preview-chip">Stock: 142 pcs</span>
            <span className="preview-chip preview-chip--accent">Demand +38%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HealthWisePreview() {
  return (
    <div className="project-card__visual">
      <div className="preview-window">
        <div className="preview-topbar">
          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="preview-url-text">healthwise.ai/assistant</span>
          <span className="preview-live-tag">
            <FiActivity size={11} style={{ color: '#7C3AED' }} /> Wellness Mode
          </span>
        </div>

        <div className="preview-surface">
          <div className="health-bubble health-bubble--user">
            <span>"Suggestions for computer screen eye strain?"</span>
          </div>

          <div className="health-bubble health-bubble--bot">
            <div className="health-bot-label">
              <FiCpu size={12} />
              <span>HealthWise AI Assistant</span>
            </div>
            <p className="health-bot-text">
              Apply the 20-20-20 rule, adjust monitor luminance to room ambient, and blink regularly.
            </p>
          </div>

          <div className="preview-stat-chips">
            <span className="preview-chip">Ergonomics</span>
            <span className="preview-chip">Preventive Care</span>
            <span className="preview-chip preview-chip--accent">Interactive UI</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpenseTrackerPreview() {
  return (
    <div className="project-card__visual">
      <div className="preview-window">
        <div className="preview-topbar">
          <div className="preview-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="preview-url-text">expense.app/dashboard</span>
          <span className="preview-live-tag">
            <FiPieChart size={11} style={{ color: '#7C3AED' }} /> Analytics Active
          </span>
        </div>

        <div className="preview-surface">
          <div className="preview-row preview-row--header">
            <div>
              <span className="preview-sub-caption">Monthly Balance</span>
              <div className="preview-item-name">₹18,450 Saved</div>
            </div>
            <span className="preview-growth-badge">+14% vs avg</span>
          </div>

          {/* Categorical Progress Bars */}
          <div className="expense-bars-list">
            <div className="expense-mini-bar">
              <div className="expense-bar-meta">
                <span>Education & Tools</span>
                <span>₹4,200</span>
              </div>
              <div className="expense-bar-track">
                <div className="expense-bar-fill" style={{ width: '68%', background: '#7C3AED' }} />
              </div>
            </div>

            <div className="expense-mini-bar">
              <div className="expense-bar-meta">
                <span>Subscriptions & Hosting</span>
                <span>₹2,100</span>
              </div>
              <div className="expense-bar-track">
                <div className="expense-bar-fill" style={{ width: '38%', background: '#A78BFA' }} />
              </div>
            </div>
          </div>

          <div className="preview-stat-chips">
            <span className="preview-chip">CRUD Active</span>
            <span className="preview-chip">Chart.js Visuals</span>
            <span className="preview-chip preview-chip--accent">Savings: +14%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Interactive Project Details Modal
function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return createPortal(
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal-content"
        initial={{ scale: 0.94, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 16 }}
        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <FiX size={18} />
        </button>

        {/* Modal Banner */}
        <div className="project-modal__banner">
          <div className="project-modal__banner-meta">
            <span className="badge badge-purple">{project.groupTag}</span>
            <span className="badge badge-lavender">{project.badge}</span>
          </div>
          <h2 className="project-modal__title">{project.title}</h2>
          <p className="project-modal__subtitle">{project.subtitle}</p>
        </div>

        <div className="project-modal__body">
          {/* Overview */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Project Overview</h3>
            <p className="project-modal__desc">{project.description}</p>
          </div>

          {/* Highlights */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Key Engineering Highlights</h3>
            <ul className="project-modal__list">
              {project.highlights.map((h, i) => (
                <li key={i} className="project-modal__list-item">
                  <span className="project-modal__check">
                    <FiCheck size={14} />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Practical Impact */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Practical Impact</h3>
            <div className="project-modal__impact-box">
              <p>{project.impact}</p>
            </div>
          </div>

          {/* Technologies */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Technologies Used</h3>
            <div className="project-modal__tech-wrap">
              {project.tech.map((t) => (
                <span key={t} className="tech-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="project-modal__footer">
            <a
              href={project.github || personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <FiGithub size={16} />
              <span>View Source on GitHub</span>
              <FiArrowUpRight size={14} />
            </a>
            <button className="btn btn-secondary" onClick={onClose}>
              <span>Close Window</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Featured Work</div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Software Projects</span>
          </h2>
          <p className="section-subtitle">
            Curated web applications combining full-stack architecture, relational database management, and data-driven systems.
          </p>
        </motion.div>

        {/* 3 Visually Consistent Cards Grid */}
        <div className="projects__grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -5 }}
            >
              {/* Top Preview Banner (Consistent 16:10 aspect ratio and height across all 3 cards) */}
              <div className="project-card__visual-container">
                {project.iconKey === 'pricing' && <DynamicPricingPreview />}
                {project.iconKey === 'health' && <HealthWisePreview />}
                {project.iconKey === 'expense' && <ExpenseTrackerPreview />}
              </div>

              {/* Card Body */}
              <div className="project-card__content">
                <div className="project-card__meta-bar">
                  <span className="badge badge-purple">{project.groupTag}</span>
                  <span className="badge badge-lavender">{project.badge}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                {/* Technology Tags */}
                <div className="project-card__chips">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Consistent Footer Area (Pinned to bottom) */}
                <div className="project-card__footer">
                  <button
                    className="btn btn-primary project-card__cta"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Details</span>
                    <FiArrowUpRight size={15} />
                  </button>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card__icon-btn"
                      aria-label="View source on GitHub"
                      title="View GitHub Repository"
                    >
                      <FiGithub size={18} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
