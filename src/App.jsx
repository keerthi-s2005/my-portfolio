import { useEffect } from 'react';
import CursorFollower from './components/common/CursorFollower.jsx';
import ScrollProgress from './components/common/ScrollProgress.jsx';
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

export default function App() {
  // Hide default cursor when custom cursor is active
  useEffect(() => {
    document.body.style.cursor = 'none';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      {/* Global UI overlays */}
      <CursorFollower />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Page Sections (Aligned with Navigation Order) */}
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
