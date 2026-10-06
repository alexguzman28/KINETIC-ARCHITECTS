import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-black border-t border-neutral-900 text-neutral-400 py-12 px-6 md:px-16 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 border border-white rotate-45 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white"></div>
          </div>
          <span className="tracking-widest text-white font-bold">
            KINETIC ARCHITECTS // RESIDENCIAS EN VOLADIZO
          </span>
        </div>

        <div className="text-center md:text-right space-y-1 text-neutral-500">
          <p>© {new Date().getFullYear()} KINETIC ARCHITECTURE GROUP. TODOS LOS DERECHOS RESERVADOS.</p>
          <p className="text-[10px]">
            MODELOS 3D, CÁLCULOS EN VOLADIZO Y PLANIMETRÍA PROTEGIDOS BAJO REGISTRO DE DERECHOS DE AUTOR.
          </p>
        </div>
      </div>
    </footer>
  );
};
