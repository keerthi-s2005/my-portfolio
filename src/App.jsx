import { useState, lazy, Suspense } from 'react';
import ScrollProgress from './components/common/ScrollProgress.jsx';
import BackToTop from './components/common/BackToTop.jsx';
import Navbar from './components/common/Navbar.jsx';
import Hero from './components/sections/Hero.jsx';
import About from './components/sections/About.jsx';
import Skills from './components/sections/Skills.jsx';
import Projects from './components/sections/Projects.jsx';
import Experience from './components/sections/Experience.jsx';
import Education from './components/sections/Education.jsx';
import Certifications from './components/sections/Certifications.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/sections/Footer.jsx';

const ResumeModal = lazy(() => import('./components/common/ResumeModal.jsx'));

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <ScrollProgress />

      <Navbar />

      <main id="main-content">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <BackToTop />

      {resumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal onClose={() => setResumeOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
