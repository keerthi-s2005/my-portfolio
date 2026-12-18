import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  FiX,
  FiCheck,
  FiGithub,
  FiExternalLink,
  FiArrowUpRight,
  FiLayers,
  FiInfo,
} from 'react-icons/fi';
import { ProjectPreview } from './Projects.jsx';
import TechIcon from '../common/TechIcon.jsx';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return createPortal(
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project case study"
        >
          <FiX size={18} aria-hidden="true" />
        </button>

        {/* Banner */}
        <div className="project-modal__banner">
          <div className="project-modal__banner-meta">
            <span className="badge badge-purple">{project.category}</span>
            <span className="badge badge-lavender">{project.badge}</span>
          </div>
          <h2 id="project-modal-title" className="project-modal__title">
            {project.fullTitle || project.title}
          </h2>
          <p className="project-modal__subtitle">{project.subtitle}</p>
        </div>

        <div className="project-modal__body">
          {/* Conceptual Illustration */}
          <div className="project-modal__preview-wrap">
            <ProjectPreview iconKey={project.iconKey} />
            <p className="project-modal__preview-caption">
              <FiInfo size={13} aria-hidden="true" />
              <span>{project.image?.caption}</span>
            </p>
          </div>

          {/* Overview */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Project Overview</h3>
            <p className="project-modal__desc">{caseStudy.overview}</p>
          </div>

          {/* Problem & Solution */}
          <div className="project-modal__two-col">
            <div className="project-modal__box">
              <h3 className="project-modal__sec-title">Problem Statement</h3>
              <p className="project-modal__box-text">{caseStudy.problemStatement}</p>
            </div>
            <div className="project-modal__box">
              <h3 className="project-modal__sec-title">Solution</h3>
              <p className="project-modal__box-text">{caseStudy.solution}</p>
            </div>
          </div>

          {/* Key Features & Verified Contribution */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Key Features &amp; Verified Contribution</h3>
            <p className="project-modal__contribution">{caseStudy.contribution}</p>
            <ul className="project-modal__list">
              {caseStudy.features.map((h, i) => (
                <li key={i} className="project-modal__list-item">
                  <span className="project-modal__check" aria-hidden="true">
                    <FiCheck size={13} />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture */}
          {caseStudy.architecture && (
            <div className="project-modal__section">
              <h3 className="project-modal__sec-title">Architecture Overview</h3>
              <div className="project-modal__impact-box">
                <FiLayers size={15} className="project-modal__arch-icon" aria-hidden="true" />
                <p>{caseStudy.architecture}</p>
              </div>
            </div>
          )}

          {/* Technical Considerations & Learning Outcomes */}
          <div className="project-modal__two-col">
            <div className="project-modal__box">
              <h3 className="project-modal__sec-title">Technical Considerations</h3>
              <p className="project-modal__box-text">{caseStudy.challenges}</p>
            </div>
            <div className="project-modal__box">
              <h3 className="project-modal__sec-title">Learning Outcomes</h3>
              <p className="project-modal__box-text">{caseStudy.learningOutcomes}</p>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="project-modal__section">
            <h3 className="project-modal__sec-title">Technology Stack</h3>
            <div className="project-modal__tech-wrap">
              {project.technologies.map((t) => (
                <span key={t.name} className="tech-tag">
                  <TechIcon name={t.iconKey} size={14} />
                  <span>{t.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="project-modal__footer">
            <div className="project-modal__footer-links">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary project-modal__github-btn"
                  aria-label={`Open ${project.title} source code on GitHub`}
                >
                  <FiGithub size={16} aria-hidden="true" />
                  <span>View on GitHub</span>
                  <FiArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-purple"
                  aria-label={`Open ${project.title} live demo`}
                >
                  <FiExternalLink size={15} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button type="button" className="btn btn-secondary" onClick={onClose}>
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
