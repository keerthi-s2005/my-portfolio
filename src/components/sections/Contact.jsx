import { useState, useRef } from 'react';
import {
  FiMail,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCopy,
  FiCheck,
  FiShare2,
  FiGlobe,
  FiAlertCircle,
  FiExternalLink,
  FiRefreshCw,
} from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import { useReveal } from '../../hooks/useReveal.js';
import {
  CONTACT_LIMITS,
  INQUIRY_CATEGORIES,
  validateContactForm,
} from '../../utils/validation.js';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  inquiryType: '',
  message: '',
  website: '', // honeypot field
};

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  personalInfo.email
)}`;

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [linkStatus, setLinkStatus] = useState(''); // '' | 'copied' | 'shared'
  const submittingRef = useRef(false);
  const copyTimerRef = useRef(null);

  const headerRef = useReveal();
  const layoutRef = useReveal(80);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
      setFeedbackMessage('');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setEmailCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2600);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleCopyPortfolioUrl = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.portfolioUrl);
      setLinkStatus('copied');
      setTimeout(() => setLinkStatus(''), 2400);
    } catch {
      setLinkStatus('');
    }
  };

  const handleSharePortfolio = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${personalInfo.name} — ${personalInfo.role}`,
          text: `Explore ${personalInfo.name}'s developer portfolio`,
          url: personalInfo.portfolioUrl,
        });
        setLinkStatus('shared');
        setTimeout(() => setLinkStatus(''), 2400);
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopyPortfolioUrl();
  };

  const submitContactForm = async () => {
    if (submittingRef.current || status === 'submitting') return;

    const validationErrors = validateContactForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      setFeedbackMessage('');
      return;
    }

    submittingRef.current = true;
    setStatus('submitting');
    setFeedbackMessage('');

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          inquiryType: form.inquiryType.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const data = await response.json().catch(() => null);

      if (response.ok && data?.ok === true && data?.accepted === true) {
        setForm(INITIAL_FORM);
        setErrors({});
        setStatus('success');
        setFeedbackMessage("Thank you for reaching out. I'll get back to you soon.");
        return;
      }

      if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
        setErrors(data.fieldErrors);
      }

      setStatus('error');
      setFeedbackMessage(
        data?.code === 'DUPLICATE_SUBMISSION' || data?.code === 'RATE_LIMITED'
          ? data.error
          : 'Unable to send your message right now. Please retry or copy my email address.'
      );
    } catch {
      clearTimeout(timeoutId);
      setStatus('error');
      setFeedbackMessage(
        'Unable to reach the contact service right now. Please retry or copy my email address.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitContactForm();
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div ref={headerRef} className="section-header reveal">
          <div className="section-eyebrow">Contact</div>
          <h2 className="section-title">
            Let&apos;s Build Something <span className="accent-text">Together</span>
          </h2>
          <p className="section-subtitle">
            Open to internships, full-stack development, Python, and data analytics opportunities.
          </p>
        </div>

        <div ref={layoutRef} className="contact__layout reveal">
          {/* Left Column: Direct Contact Channels (No mailto / Outlook redirects) */}
          <div className="contact__info">
            <div className="contact__status-card card">
              <div className="contact__status-indicator">
                <span className="availability-dot" aria-hidden="true" />
                <span>{personalInfo.availability}</span>
              </div>
              <p className="contact__status-desc">
                Send a message directly through the form, copy my email address with one click, or open Gmail web compose.
              </p>
            </div>

            {/* Primary Email Card: click email or Copy button to copy + optional Compose in Gmail */}
            <div className="contact__email-card card">
              <div className="contact__item-row">
                <div className="contact__item-icon" aria-hidden="true">
                  <FiMail size={18} />
                </div>
                <div className="contact__item-body">
                  <span className="contact__item-label">Email Address (Click to Copy)</span>
                  <button
                    type="button"
                    className="contact__email-copy-trigger"
                    onClick={handleCopyEmail}
                    aria-label={`Copy email address ${personalInfo.email}`}
                    title="Click to copy email address"
                  >
                    {personalInfo.email}
                  </button>
                </div>
                <button
                  type="button"
                  className={`contact__copy-btn ${emailCopied ? 'contact__copy-btn--copied' : ''}`}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {emailCopied ? <FiCheck size={14} aria-hidden="true" /> : <FiCopy size={14} aria-hidden="true" />}
                  <span>{emailCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact__email-footer">
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__gmail-btn"
                >
                  <span>Compose in Gmail</span>
                  <FiExternalLink size={13} aria-hidden="true" />
                </a>

                <span className="contact__copy-toast" role="status" aria-live="polite">
                  {emailCopied ? 'Email address copied!' : ''}
                </span>
              </div>
            </div>

            <div className="contact__items">
              <div className="contact__item card">
                <div className="contact__item-icon" aria-hidden="true">
                  <FiLinkedin size={18} />
                </div>
                <div className="contact__item-body">
                  <span className="contact__item-label">LinkedIn</span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__item-link"
                  >
                    keerthiga-sri-s-843105298
                  </a>
                </div>
              </div>

              <div className="contact__item card">
                <div className="contact__item-icon" aria-hidden="true">
                  <FiGithub size={18} />
                </div>
                <div className="contact__item-body">
                  <span className="contact__item-label">GitHub</span>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__item-link"
                  >
                    github.com/keerthi-s2005
                  </a>
                </div>
              </div>

              <div className="contact__item card">
                <div className="contact__item-icon" aria-hidden="true">
                  <FiMapPin size={18} />
                </div>
                <div className="contact__item-body">
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{personalInfo.location}</span>
                </div>
              </div>

              {/* Portfolio Link with Copy & Share */}
              <div className="contact__item card">
                <div className="contact__item-icon" aria-hidden="true">
                  <FiGlobe size={18} />
                </div>
                <div className="contact__item-body">
                  <span className="contact__item-label">Portfolio</span>
                  <a
                    href={personalInfo.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__item-link"
                  >
                    keerthigasri.vercel.app
                  </a>
                </div>
                <div className="contact__share-actions">
                  <button
                    type="button"
                    className={`contact__copy-btn ${linkStatus === 'copied' ? 'contact__copy-btn--copied' : ''}`}
                    onClick={handleCopyPortfolioUrl}
                    aria-label="Copy portfolio URL"
                    title="Copy portfolio URL"
                  >
                    {linkStatus === 'copied' ? <FiCheck size={14} aria-hidden="true" /> : <FiCopy size={14} aria-hidden="true" />}
                    <span>{linkStatus === 'copied' ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    className={`contact__copy-btn ${linkStatus === 'shared' ? 'contact__copy-btn--copied' : ''}`}
                    onClick={handleSharePortfolio}
                    aria-label="Share portfolio"
                    title="Share portfolio"
                  >
                    <FiShare2 size={14} aria-hidden="true" />
                    <span>{linkStatus === 'shared' ? 'Shared' : 'Share'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Contact Form */}
          <div className="contact__form-wrap">
            {status === 'success' ? (
              <div className="contact__success card" role="status" aria-live="polite">
                <div className="contact__success-icon contact__success-icon--animated" aria-hidden="true">
                  <svg viewBox="0 0 36 36" className="contact__success-svg">
                    <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="2.4" opacity="0.25" />
                    <path
                      d="M11 18.5l4.6 4.6L25.5 13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="contact__success-checkpath"
                    />
                  </svg>
                </div>
                <h3 className="contact__success-title">Message sent successfully!</h3>
                <p className="contact__success-text">{feedbackMessage}</p>
                <div className="contact__success-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setStatus('idle');
                      setFeedbackMessage('');
                    }}
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form card" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__header">
                  <h3 className="contact-form__title">Let&apos;s Connect</h3>
                  <p className="contact-form__desc">
                    Have an opportunity or a project in mind? I&apos;d love to hear from you.
                  </p>
                </div>

                {status === 'error' && feedbackMessage && (
                  <div className="contact-form__alert" role="alert" aria-live="assertive">
                    <div className="contact-form__alert-top">
                      <FiAlertCircle size={16} aria-hidden="true" />
                      <span>{feedbackMessage}</span>
                    </div>
                    <div className="contact-form__alert-actions">
                      <button
                        type="button"
                        className="contact-form__alert-btn"
                        onClick={submitContactForm}
                      >
                        <FiRefreshCw size={13} aria-hidden="true" />
                        <span>Retry</span>
                      </button>
                      <button
                        type="button"
                        className="contact-form__alert-btn"
                        onClick={handleCopyEmail}
                      >
                        {emailCopied ? <FiCheck size={13} aria-hidden="true" /> : <FiCopy size={13} aria-hidden="true" />}
                        <span>{emailCopied ? 'Email address copied!' : 'Copy Email'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Honeypot field for automated spam protection */}
                <div className="contact-form__honeypot" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="contact-form__grid">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      maxLength={CONTACT_LIMITS.NAME_MAX}
                      disabled={status === 'submitting'}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="form-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      maxLength={CONTACT_LIMITS.EMAIL_MAX}
                      disabled={status === 'submitting'}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="form-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-inquiry-type">Inquiry Type *</label>
                  <select
                    id="contact-inquiry-type"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                    aria-invalid={Boolean(errors.inquiryType)}
                    aria-describedby={errors.inquiryType ? 'contact-inquiry-error' : undefined}
                    required
                  >
                    <option value="">Select an inquiry type</option>
                    {INQUIRY_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.inquiryType && (
                    <span id="contact-inquiry-error" className="form-error" role="alert">
                      {errors.inquiryType}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <div className="form-label-row">
                    <label htmlFor="contact-message">Message *</label>
                    <span
                      className={`form-char-counter ${
                        form.message.length > CONTACT_LIMITS.MESSAGE_MAX - 100
                          ? 'form-char-counter--near-limit'
                          : ''
                      }`}
                      aria-live="off"
                    >
                      {form.message.length} / {CONTACT_LIMITS.MESSAGE_MAX}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about the opportunity, project, or question…"
                    rows={5}
                    maxLength={CONTACT_LIMITS.MESSAGE_MAX}
                    disabled={status === 'submitting'}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    required
                  />
                  {errors.message && (
                    <span id="contact-message-error" className="form-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={status === 'submitting'}
                  aria-busy={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="contact-form__spinner" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FiSend size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
