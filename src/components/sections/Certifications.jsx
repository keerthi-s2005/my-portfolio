import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiAward, FiCheckCircle, FiCalendar, FiBarChart2 } from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { SiPython } from 'react-icons/si';
import { certifications } from '../../data/index.js';
import './Certifications.css';

const FILTER_TABS = ['All', 'Programming', 'Data Analytics'];

const CERT_ICONS = {
  python: <SiPython size={22} style={{ color: '#7C3AED' }} />,
  analytics: <FiBarChart2 size={22} style={{ color: '#6D28D9' }} />,
};

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return certifications.filter((c) => {
      const matchFilter = activeFilter === 'All' || c.category === activeFilter;
      const matchSearch =
        search === '' ||
        c.title.toLowerCase().includes(search.toLowerCase()) ||
        c.issuer.toLowerCase().includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [activeFilter, search]);

  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Verified Credentials</div>
          <h2 className="section-title">
            Credentials & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Formal certifications and specialized training from premiere academic and technical organizations.
          </p>
        </motion.div>

        {/* Metric Badges */}
        <div className="certifications__metrics">
          {[
            { icon: <FiAward size={18} style={{ color: 'var(--primary-purple)' }} />, value: certifications.length, label: 'Certifications' },
            { icon: <LuGraduationCap size={18} style={{ color: 'var(--deep-purple)' }} />, value: '1', label: 'IIT Madras / NPTEL' },
            { icon: <FiBarChart2 size={18} style={{ color: 'var(--primary-purple)' }} />, value: '1', label: 'Data Analyst (Devsnet)' },
            { icon: <FiCheckCircle size={18} style={{ color: '#16a34a' }} />, value: '100%', label: 'Verified' },
          ].map((m, i) => (
            <motion.div
              key={m.label}
              className="certifications__metric-card card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="certifications__metric-icon">{m.icon}</div>
              <div>
                <span className="certifications__metric-val">{m.value}</span>
                <span className="certifications__metric-lbl">{m.label}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filter Controls & Search */}
        <div className="certifications__controls">
          <div className="filter-bar">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                className={`filter-tab ${activeFilter === tab ? 'active' : ''}`}
                onClick={() => setActiveFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="search-wrapper certifications__search">
            <FiSearch className="search-icon" size={16} />
            <input
              type="text"
              className="search-input"
              placeholder="Search credentials…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search certifications"
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="certifications__grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert, i) => (
              <motion.div
                key={cert.id}
                layout
                className="cert-card card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                {/* Top accent line */}
                <div className="cert-card__accent" />

                <div className="cert-card__body">
                  <div className="cert-card__top">
                    <div className="cert-card__icon-wrap">
                      {CERT_ICONS[cert.iconKey] || <FiAward size={22} />}
                    </div>
                    <span className="badge badge-green">
                      <FiCheckCircle size={12} /> Verified
                    </span>
                  </div>

                  <h3 className="cert-card__title">{cert.title}</h3>

                  <div className="cert-card__meta">
                    <span className="cert-card__issuer">{cert.issuer}</span>
                    {cert.period && (
                      <span className="cert-card__period">
                        <FiCalendar size={12} /> {cert.period}
                      </span>
                    )}
                  </div>

                  <p className="cert-card__description">{cert.description}</p>

                  <div className="cert-card__footer">
                    <span className="cert-card__authority">{cert.authority}</span>
                    <span className="badge badge-purple">{cert.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
