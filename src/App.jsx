import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import { certificationsData } from './data/certifications';
import { experienceConfig } from './data/experience';
import { navigationLinks } from './data/navigation';
import { profileData } from './data/profile';
import { projectCategories, projectsData } from './data/projects';
import { skillCategories } from './data/skills';
import About from './sections/About';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';
import Experience from './sections/Experience';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';

export default function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showExperience = Boolean(
    experienceConfig.enabled && experienceConfig.items && experienceConfig.items.length > 0
  );

  const visibleNavLinks = useMemo(
    () =>
      navigationLinks.filter(
        (item) => item.conditional !== 'experience' || showExperience
      ),
    [showExperience]
  );

  const notify = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const sectionIds = visibleNavLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visibleNavLinks]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb ambient-orb-blue" />
        <div className="ambient-orb ambient-orb-violet" />
      </div>

      <Navbar
        brandName={profileData.name}
        brandInitials={profileData.initials}
        links={visibleNavLinks}
        resume={profileData.resume}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero profile={profileData} onNotify={notify} />
        <About profile={profileData} />
        <Skills categories={skillCategories} />
        <Experience config={experienceConfig} />
        <Projects projects={projectsData} categories={projectCategories} />
        <Certifications certifications={certificationsData} onNotify={notify} />
        <Contact profile={profileData} onNotify={notify} />
      </main>

      <Footer profile={profileData} onNotify={notify} />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  );
}
