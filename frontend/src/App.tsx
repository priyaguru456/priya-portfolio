import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Footer } from './components/Footer';
import { IntroCurtain } from './components/IntroCurtain';
import { MobileContactDock } from './components/MobileContactDock';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { TechMarquee } from './components/TechMarquee';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050508] text-[#f5f5f7]">
        <IntroCurtain />
        <ScrollProgress />
        <CursorSpotlight />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#050508]"
        >
          Skip to main content
        </a>

        <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

        <main id="main-content" className="relative z-10 pb-16 md:pb-0">
          <HeroSection />
          <TechMarquee />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />

        <MobileContactDock />
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
      </div>
    </MotionConfig>
  );
}
