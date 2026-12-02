import { useState, useEffect, useRef } from 'react';
import { CrystalCanvas } from './components/background/CrystalCanvas';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { FirstRow } from './components/overview/FirstRow';
import { SecondRow } from './components/overview/SecondRow';
import { DetailedSections } from './components/detailed/DetailedSections';
import { Footer } from './components/layout/Footer';
import { ProjectModal } from './components/detailed/ProjectModal';
import { Toast } from './components/common/Toast';
import { Project } from './types/portfolio';
import { PERSONAL_INFO } from './data/portfolioData';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const isNavigatingRef = useRef(false);

  // Accurate active section scroll spy
  useEffect(() => {
    const handleScroll = () => {
      if (isNavigatingRef.current) return;

      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setActiveSection('home');
        return;
      }

      const sections = ['about', 'skills', 'projects', 'experience', 'certifications', 'education', 'contact'];
      const navOffset = 180; // offset below sticky navbar

      let currentActive = 'home';
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= navOffset && rect.bottom > 60) {
            currentActive = sectionId;
            break;
          }
        }
      }

      // If at bottom of page, highlight contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        currentActive = 'contact';
      }

      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    isNavigatingRef.current = true;

    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 700);
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        isNavigatingRef.current = false;
      }, 700);
    } else {
      isNavigatingRef.current = false;
    }
  };

  const handleCopyNotice = (msg: string) => {
    setToastMessage(msg);
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.resumePath;
    link.download = 'Mohammed_Ashif_K_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMessage('Resume downloaded successfully!');
  };

  return (
    <div className="relative min-h-screen bg-[#F2F6FC] dark:bg-[#080B10] text-slate-900 dark:text-[#F5F6F7] selection:bg-blue-500/20 selection:text-blue-900 dark:selection:text-white w-full max-w-full min-w-0 transition-colors duration-300">
      {/* 1. Ambient Background & Floating Crystals */}
      <CrystalCanvas />

      {/* 2. Floating Crystal Navbar */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-full min-w-0">
        {/* 3. Hero Section (Exact 3-Column Desktop Composition) */}
        <HeroSection 
          onContactClick={() => handleNavigate('contact')}
          onDownloadResume={handleDownloadResume}
          onCopyNotice={handleCopyNotice}
        />

        {/* 4. First Content Row (About Me | Technical Skills | Featured Projects) */}
        <FirstRow 
          onNavigateSection={handleNavigate}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 5. Second Content Row (Experience | Certifications | Education) */}
        <SecondRow 
          onNavigateSection={handleNavigate}
        />

        {/* 6. Detailed Sections for All Navigation Targets */}
        <DetailedSections 
          onSelectProject={(project) => setSelectedProject(project)}
          onCopyNotice={handleCopyNotice}
          onDownloadResume={handleDownloadResume}
        />
      </main>

      {/* 7. Minimal Crystal Footer */}
      <Footer />

      {/* 8. Interactive Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      {/* 9. Feedback Toast */}
      <Toast 
        message={toastMessage} 
        onClose={() => setToastMessage(null)} 
      />
    </div>
  );
}

export default App;
