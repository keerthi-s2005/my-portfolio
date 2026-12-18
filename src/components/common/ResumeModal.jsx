import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FiX, FiDownload, FiExternalLink } from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import './ResumeModal.css';

export default function ResumeModal({ onClose }) {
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

  return createPortal(
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="modal-content resume-modal" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal__header">
          <div>
            <h2 id="resume-modal-title" className="resume-modal__title">
              Resume — {personalInfo.name}
            </h2>
            <p className="resume-modal__sub">{personalInfo.role}</p>
          </div>

          <div className="resume-modal__actions">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary resume-modal__btn"
            >
              <FiExternalLink size={15} aria-hidden="true" />
              <span>Open Tab</span>
            </a>
            <a
              href={personalInfo.resumeUrl}
              download="Keerthiga_Resume.pdf"
              className="btn btn-primary resume-modal__btn"
            >
              <FiDownload size={15} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              className="resume-modal__close"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <FiX size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="resume-modal__frame-wrap">
          <iframe
            title="Keerthiga Sri S Resume PDF Preview"
            src={`${personalInfo.resumeUrl}#view=FitH`}
            className="resume-modal__iframe"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
