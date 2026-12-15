import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiClock,
  FiCheckCircle,
} from 'react-icons/fi';
import { personalInfo } from '../../data/index.js';
import './Contact.css';

const INQUIRY_TYPES = [
  'Full-Stack Web Development',
  'Python & Data Analytics',
  'Software Development',
  'Internship Opportunity',
  'Project Collaboration',
  'General Inquiry',
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', inquiry: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="contact section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Get In Touch</div>
          <h2 className="section-title">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">
            Open to internships, technical roles, academic collaboration, and full-stack web or data analytics projects.
          </p>
        </motion.div>

        <div className="contact__layout">
          {/* Left Column: Direct Contact Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            {/* Status Card */}
            <div className="contact__status-card card">
              <div className="contact__status-header">
                <div className="contact__status-indicator">
                  <span className="availability-dot" />
                  <span>Available for Opportunities</span>
                </div>
                <div className="contact__status-reply">
                  <FiClock size={12} />
                  <span>Replies promptly</span>
                </div>
              </div>
              <p className="contact__status-desc">
                Currently available for full-stack engineering and data analytics roles or internships.
                Feel free to email, call, or message me directly on LinkedIn.
              </p>
            </div>

            {/* Contact Items */}
            <div className="contact__items">
              {[
                {
                  icon: <FiMail size={18} />,
                  label: 'Email Address',
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: <FiPhone size={18} />,
                  label: 'Phone Number',
                  value: personalInfo.phone,
                  href: `tel:${personalInfo.phone}`,
                },
                {
                  icon: <FiMapPin size={18} />,
                  label: 'Location',
                  value: personalInfo.location,
                  href: null,
                },
                {
                  icon: <FiLinkedin size={18} />,
                  label: 'LinkedIn',
                  value: 'keerthiga-sri-s-843105298',
                  href: personalInfo.linkedin,
                },
                {
                  icon: <FiGithub size={18} />,
                  label: 'GitHub',
                  value: 'keerthi-s2005',
                  href: personalInfo.github,
                },
              ].map((item) => (
                <div key={item.label} className="contact__item card">
                  <div className="contact__item-icon">{item.icon}</div>
                  <div className="contact__item-body">
                    <span className="contact__item-label">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="contact__item-link"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact__item-value">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            className="contact__form-wrap"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                className="contact__success card"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="contact__success-icon">
                  <FiCheckCircle size={44} style={{ color: '#16a34a' }} />
                </div>
                <h3 className="contact__success-title">Message Received!</h3>
                <p className="contact__success-text">
                  Thank you for reaching out, <strong>{form.name}</strong>. I will review your message and reply promptly.
                </p>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', inquiry: '', message: '' });
                  }}
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form className="contact-form card" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__header">
                  <h3 className="contact-form__title">Send a Direct Message</h3>
                  <p className="contact-form__sub">
                    Fill out the form below and I'll get back to you as soon as possible.
                  </p>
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
                      placeholder="e.g. Alex Johnson"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@domain.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-inquiry">Inquiry Type</label>
                  <select
                    id="contact-inquiry"
                    name="inquiry"
                    value={form.inquiry}
                    onChange={handleChange}
                  >
                    <option value="">Select an inquiry type…</option>
                    {INQUIRY_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the project, opportunity, or collaboration…"
                    rows={5}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact-form__submit"
                  disabled={sending}
                >
                  {sending ? (
                    <span>Sending message…</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FiSend size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
