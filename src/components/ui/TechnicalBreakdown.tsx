import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck } from 'lucide-react';
import type { LayerBreakdown } from '../../types/realestate';

const LAYERS: LayerBreakdown[] = [
  {
    id: 'layer-01',
    title: 'VOLADIZO & CÁLCULO ESTRUCTURAL',
    tag: 'NIVEL 01 // VIGAS Y POSTENSADO',
    description:
      'Vigas maestras de acero de alta resistencia integradas en losas postensadas de 22 cm, permitiendo un vuelo libre de 6.2 metros sin elementos de apoyo intermedios.',
    metrics: [
      { label: 'VUELO EN VOLADIZO', value: '6.20 METROS' },
      { label: 'DEFLEXIÓN MÁXIMA', value: '< L / 500' },
      { label: 'ACERO ESTRUCTURAL', value: 'GRADO A572-50' },
    ],
    color: '#ffffff',
  },
  {
    id: 'layer-02',
    title: 'CARPINTERÍA Y CRISTAL CONTINUO',
    tag: 'NIVEL 02 // ENVOLVENTE TRANSPARENTE',
    description:
      'Perfiles de aluminio anodizado negro mate con rotura de puente térmico y vidrios laminados acústicos con tratamiento de control solar de baja emisividad.',
    metrics: [
      { label: 'TRANSMISIÓN LUMÍNICA', value: '72% NATURAL' },
      { label: 'FACTOR SOLAR (g)', value: '0.28 LOW-E' },
      { label: 'AISLAMIENTO ACÚSTICO', value: '44 dB' },
    ],
    color: '#e2e8f0',
  },
  {
    id: 'layer-03',
    title: 'PAISAJISMO & CUBIERTA FLOTANTE',
    tag: 'NIVEL 03 // INTEGRACIÓN EXTERIOR',
    description:
      'Pavimento flotante de granito texturizado sobre plots regulables, piscina desbordante integrada y celosías de modulación pasiva de sombra en pérgola superior.',
    metrics: [
      { label: 'SUPERFICIE DE TERRAZA', value: '180 m² DECK' },
      { label: 'ESPEJO DE AGUA', value: '35 m² INFINITY' },
      { label: 'VIDA ÚTIL MATERIALES', value: '+50 AÑOS' },
    ],
    color: '#cbd5e1',
  },
];

export const TechnicalBreakdown: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <section id="tecnica" className="relative py-28 px-6 md:px-16 bg-[#000000] border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 font-mono text-white text-xs tracking-widest uppercase mb-3">
          <span className="w-2.5 h-2.5 border border-white bg-white/20"></span>
          <span>INDEX_SECT_03 // ARCHITECTURAL_DECONSTRUCTION</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight mb-16">
          DECONSTRUCCIÓN POR CAPAS <span className="font-serif italic text-neutral-300">ESTRUCTURA & DETALLES</span>
        </h2>

        {/* Selector interactivo de capas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navegación de capas a la izquierda */}
          <div className="lg:col-span-4 space-y-4 font-mono">
            {LAYERS.map((layer, index) => {
              const isSelected = activeLayer === index;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(index)}
                  className={`w-full text-left p-6 border transition-all duration-300 relative ${
                    isSelected
                      ? 'bg-[#0a0a0a] border-white shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                      : 'bg-black border-neutral-800 hover:border-neutral-700 text-neutral-400'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-white" />
                  )}
                  <p className="text-[10px] text-neutral-400 mb-1">{layer.tag}</p>
                  <h4
                    className={`text-base font-semibold tracking-wide ${
                      isSelected ? 'text-white' : 'text-neutral-400'
                    }`}
                  >
                    {layer.title}
                  </h4>
                </button>
              );
            })}
          </div>

          {/* Panel central de visualización técnica */}
          <div className="lg:col-span-8 bg-[#0a0a0a] border border-neutral-800 p-8 md:p-10 relative">
            <div className="absolute top-3 right-4 font-mono text-[10px] text-white/60">
              LAYER_VIEW: 0{activeLayer + 1} / 03
            </div>

            <motion.div
              key={activeLayer}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-8"
            >
              <div>
                <span className="font-mono text-xs text-white">
                  {LAYERS[activeLayer].tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-light text-white mt-2">
                  {LAYERS[activeLayer].title}
                </h3>
                <p className="text-neutral-300 text-sm mt-4 leading-relaxed max-w-2xl font-light">
                  {LAYERS[activeLayer].description}
                </p>
              </div>

              {/* Grid de Métricas Técnicas */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-800">
                {LAYERS[activeLayer].metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-black border border-neutral-800 font-mono"
                  >
                    <p className="text-[10px] text-neutral-400 tracking-wider">
                      {metric.label}
                    </p>
                    <p className="text-lg md:text-xl font-bold text-white mt-1">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Certificaciones y cumplimiento */}
              <div className="flex flex-wrap gap-4 pt-4 text-xs font-mono text-neutral-400">
                <span className="flex items-center gap-1.5 text-white">
                  <ShieldCheck className="w-4 h-4" /> CÁLCULO ESTRUCTURAL FIRMADO POR PERITO CAD
                </span>
                <span className="flex items-center gap-1.5 text-neutral-300">
                  <Cpu className="w-4 h-4" /> MODELADO BIM REVIT 3D DE ALTA DEFINICIÓN
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
