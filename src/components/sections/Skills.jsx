import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiTerminal,
  FiLayout,
  FiDatabase,
  FiBarChart2,
} from 'react-icons/fi';
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiFlask,
  SiMysql,
  SiMongodb,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiGit,
  SiGithub,
} from 'react-icons/si';
import { FaCss3Alt, FaFileExcel } from 'react-icons/fa6';
import { IoLogoTableau } from 'react-icons/io5';
import { VscVscode } from 'react-icons/vsc';
import { TbApi } from 'react-icons/tb';
import { skillCategories } from '../../data/index.js';
import './Skills.css';

const FILTER_TABS = ['All', 'Programming', 'Frontend', 'Backend & Database', 'Data Analytics & Tools'];

const SKILL_ICONS = {
  python: <SiPython size={20} style={{ color: '#7C3AED' }} />,
  javascript: <SiJavascript size={20} style={{ color: '#EAB308' }} />,
  react: <SiReact size={20} style={{ color: '#0284C7' }} />,
  html5: <SiHtml5 size={20} style={{ color: '#EA580C' }} />,
  css3: <FaCss3Alt size={20} style={{ color: '#2563EB' }} />,
  flask: <SiFlask size={20} style={{ color: '#17133A' }} />,
  mysql: <SiMysql size={20} style={{ color: '#00758F' }} />,
  mongodb: <SiMongodb size={20} style={{ color: '#16A34A' }} />,
  restapi: <TbApi size={22} style={{ color: '#7C3AED' }} />,
  pandas: <SiPandas size={20} style={{ color: '#4C1D95' }} />,
  numpy: <SiNumpy size={20} style={{ color: '#0284C7' }} />,
  scikit: <SiScikitlearn size={20} style={{ color: '#D97706' }} />,
  tableau: <IoLogoTableau size={20} style={{ color: '#EA580C' }} />,
  excel: <FaFileExcel size={20} style={{ color: '#15803D' }} />,
  git: <SiGit size={20} style={{ color: '#DC2626' }} />,
  github: <SiGithub size={20} style={{ color: '#17133A' }} />,
  vscode: <VscVscode size={20} style={{ color: '#0284C7' }} />,
};

const CATEGORY_ICONS = {
  programming: <FiTerminal size={22} style={{ color: '#7C3AED' }} />,
  frontend: <FiLayout size={22} style={{ color: '#6D28D9' }} />,
  backend: <FiDatabase size={22} style={{ color: '#5B21B6' }} />,
  analytics: <FiBarChart2 size={22} style={{ color: '#7C3AED' }} />,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredCategories = useMemo(() => {
    if (activeTab === 'All') return skillCategories;
    if (activeTab === 'Programming') return skillCategories.filter((c) => c.title === 'Programming');
    if (activeTab === 'Frontend') return skillCategories.filter((c) => c.title === 'Frontend Development');
    if (activeTab === 'Backend & Database') return skillCategories.filter((c) => c.title === 'Backend & Database');
    if (activeTab === 'Data Analytics & Tools') return skillCategories.filter((c) => c.title === 'Data Analytics & Tools');
    return skillCategories;
  }, [activeTab]);

  return (
    <section id="skills" className="skills section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-eyebrow">Technical Skills</div>
          <h2 className="section-title">
            Core Technical <span className="gradient-text">Competencies</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive toolkit across programming, frontend engineering, backend databases, and modern data analytics.
          </p>
        </motion.div>

        {/* Filter Controls */}
        <div className="skills__controls">
          <div className="filter-bar">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="skills__grid">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, i) => (
              <motion.div
                key={cat.id}
                layout
                className="skill-category-card card"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.08, duration: 0.45 }}
              >
                {/* Category Header */}
                <div className="skill-category__header">
                  <div className="skill-category__icon-wrap">
                    {CATEGORY_ICONS[cat.categoryKey] || <FiTerminal size={22} />}
                  </div>
                  <div>
                    <h3 className="skill-category__title">{cat.title}</h3>
                    <span className="badge badge-purple">{cat.badge}</span>
                  </div>
                </div>

                <p className="skill-category__desc">{cat.description}</p>

                {/* Skill Cards Grid within Category */}
                <div className="skill-category__items-grid">
                  {cat.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="skill-item-card"
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="skill-item-card__icon">
                        {SKILL_ICONS[skill.iconKey] || null}
                      </div>
                      <span className="skill-item-card__name">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
