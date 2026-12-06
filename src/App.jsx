import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutExperience from './components/AboutExperience';
import SkillsMatrix from './components/SkillsMatrix';
import ProjectsSection from './components/ProjectsSection';
import TerminalOperations from './components/TerminalOperations';
import CredentialsSection from './components/CredentialsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PortfolioChatbot from './components/PortfolioChatbot';
import ScrollToTopButton from './components/ScrollToTopButton';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#060908] dark:text-slate-100">
        <Navbar isDark={isDark} toggleTheme={() => setIsDark((d) => !d)} />
        <main>
          <Hero isDark={isDark} />
          <AboutExperience />
          <SkillsMatrix />
          <ProjectsSection />
          <TerminalOperations />
          <CredentialsSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTopButton />
        <PortfolioChatbot />
      </div>
    </MotionConfig>
  );
}
