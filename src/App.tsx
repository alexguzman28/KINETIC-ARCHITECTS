import { useState, useEffect } from 'react';
import { Navbar } from './components/ui/Navbar';
import { HeroSection } from './components/ui/HeroSection';
import { ProjectGallery } from './components/ui/ProjectGallery';
import { TechnicalBreakdown } from './components/ui/TechnicalBreakdown';
import { ContactSection } from './components/ui/ContactSection';
import { Footer } from './components/ui/Footer';
import { CustomCursor } from './components/ui/CustomCursor';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(Math.min(Math.max(window.scrollY / totalScroll, 0), 1));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080c10] text-slate-100 overflow-x-hidden">
      {/* Cursor personalizado de ingeniería */}
      <CustomCursor />

      {/* Navegación */}
      <Navbar />

      {/* Hero 3D Inmersivo con Blueprint Canvas */}
      <HeroSection scrollProgress={scrollProgress} />

      {/* Galería de Proyectos Emblemáticos */}
      <ProjectGallery />

      {/* Scrollytelling de Desglose Estructural / MEP */}
      <TechnicalBreakdown />

      {/* Mesa de Inversión y Contacto */}
      <ContactSection />

      {/* Pie de Página */}
      <Footer />
    </div>
  );
}

export default App;
