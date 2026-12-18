import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechTicker from './components/TechTicker';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import SectionDivider from './components/SectionDivider';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveProject(null);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const overlayOpen = Boolean(activeProject) || paletteOpen;

  return (
    <div className="app-shell">
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero modalOpen={overlayOpen} />
        <TechTicker />
        <About />
        <SectionDivider label="academic_log" />
        <Education />
        <SectionDivider label="systems_showcase" />
        <Projects onSelectProject={setActiveProject} />
        <SectionDivider label="capabilities_hud" />
        <Skills />
        <SectionDivider label="comms_uplink" />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onInspectProject={(project) => setActiveProject(project)}
      />
    </div>
  );
}
