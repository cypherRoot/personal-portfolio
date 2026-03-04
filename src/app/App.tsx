import { MatrixRain } from './components/MatrixRain';
import { CustomCursor } from './components/CustomCursor';
import { TerminalNav } from './components/TerminalNav';
import { TerminalHero } from './components/TerminalHero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div 
      className="min-h-screen bg-[#0a0e14] text-[#00ff41] overflow-x-hidden cursor-none"
      style={{ fontFamily: 'var(--font-mono)' }}
    >
      {/* Background Effects */}
      <MatrixRain />
      <CustomCursor />
      
      {/* Navigation */}
      <TerminalNav />
      
      {/* Main Content */}
      <main>
        <TerminalHero />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Scanline Effect Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[9997] opacity-5"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, #00ff41 2px, #00ff41 4px)',
        }}
      />
    </div>
  );
}
