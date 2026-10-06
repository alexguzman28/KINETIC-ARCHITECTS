import React from 'react';
import { motion } from 'framer-motion';
import { BlueprintCanvas } from '../3d/BlueprintCanvas';
import { ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  scrollProgress: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ scrollProgress }) => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center bg-[#000000] overflow-hidden">
      {/* Canvas 3D de fondo */}
      <div className="absolute inset-0 z-0">
        <BlueprintCanvas scrollProgress={scrollProgress} />
      </div>

      {/* Capa milimétrica sutil */}
      <div className="absolute inset-0 bg-millimeter-grid pointer-events-none opacity-40 z-0"></div>

      {/* Contenido tipográfico y CTA */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-3xl space-y-6"
        >
          {/* Eyebrow técnico */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-black/90 backdrop-blur-md border border-white/40 text-white font-mono text-[11px] tracking-wider shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            <span>CANTILEVER MODERN RESIDENCE // ARCHITECTURAL BLUEPRINT</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-[1.05]">
            DEL TRAZO TÉCNICO <br />
            <span className="font-serif italic text-neutral-300 font-normal">A LA RESIDENCIA DE AUTOR</span>
          </h1>

          <p className="text-neutral-300 text-sm md:text-base font-light leading-relaxed max-w-xl">
            Viviendas unifamiliares de alta gama concebidas a partir de estructuras en voladizo, cerramientos bioclimáticos de cristal continuo y paisajismo arquitectónico integrado.
          </p>

          {/* Botones de acción técnica */}
          <div className="pt-4 pointer-events-auto flex flex-wrap gap-4 font-mono text-xs">
            <a
              href="#proyectos"
              className="relative group overflow-hidden px-7 py-4 bg-white text-black font-bold tracking-widest uppercase transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:bg-neutral-200 flex items-center gap-2"
            >
              <span>EXPLORAR PLANIMETRÍA</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#tecnica"
              className="px-7 py-4 border border-neutral-700 bg-black/80 backdrop-blur-md text-neutral-200 hover:border-white font-mono transition-colors flex items-center gap-2"
            >
              <span>DESGLOSE DE NIVELES</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Indicador de scroll de explosión de pisos en el borde inferior */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[10px] text-white/70 tracking-widest flex flex-col items-center gap-2 pointer-events-none">
        <span>VISTA AXONOMÉTRICA EXPLOTADA // SCROLL TO EXPAND</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-white via-white/80 to-transparent animate-bounce"></div>
      </div>
    </section>
  );
};
