import React, { useState, useEffect } from 'react';
import { Layers, ShieldCheck, Compass } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 px-6 md:px-12 py-4 transition-all duration-300 flex justify-between items-center border-b ${
        scrolled
          ? 'bg-black/90 backdrop-blur-md border-neutral-800 shadow-2xl'
          : 'bg-transparent border-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 border border-white rotate-45 flex items-center justify-center bg-white/5">
          <div className="w-2 h-2 bg-white"></div>
        </div>
        <div>
          <span className="font-mono text-xs md:text-sm tracking-widest font-semibold text-white">
            KINETIC // <span className="text-neutral-400">ARCHITECTS</span>
          </span>
          <p className="text-[9px] font-mono text-neutral-500 hidden sm:block">
            RESIDENTIAL BLUEPRINT LOD 400
          </p>
        </div>
      </div>

      <nav className="hidden lg:flex items-center gap-8 font-mono text-xs text-neutral-400">
        <a href="#hero" className="hover:text-white transition-colors flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-white" />
          <span>01. RESIDENCIA</span>
        </a>
        <a href="#proyectos" className="hover:text-white transition-colors flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-white" />
          <span>02. COLECCIÓN</span>
        </a>
        <a href="#tecnica" className="hover:text-white transition-colors flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-white" />
          <span>03. PLANIMETRÍA</span>
        </a>
        <a href="#contacto" className="hover:text-white transition-colors">
          <span>04. ADVISORY</span>
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex flex-col text-right font-mono text-[10px] text-neutral-400">
          <span>COORDINADAS 25°39'N 100°21'W</span>
          <span className="text-white font-medium">● PLANO ACTIVO</span>
        </div>
        <a
          href="#contacto"
          className="border border-white/80 px-4 py-2 font-mono text-xs text-white hover:bg-white hover:text-black transition-all font-semibold tracking-wider shadow-[0_0_15px_rgba(255,255,255,0.15)]"
        >
          VISOR 3D CAD
        </a>
      </div>
    </header>
  );
};
