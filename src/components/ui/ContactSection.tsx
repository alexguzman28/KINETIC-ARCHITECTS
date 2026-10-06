import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'cantilever_residence',
    capitalRange: '1m_3m',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ffffff', '#cbd5e1', '#94a3b8', '#000000'],
      });
    } catch (err) {
      // safe fallback
    }
  };

  return (
    <section id="contacto" className="relative py-28 px-6 md:px-16 bg-[#000000] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Cabecera de Sección */}
        <div className="mb-16">
          <div className="flex items-center gap-3 font-mono text-white text-xs tracking-widest uppercase mb-3">
            <span className="w-2.5 h-2.5 border border-white bg-white/20"></span>
            <span>INDEX_SECT_04 // PRIVATE_COMMISSION</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
            ENCARGO PRIVADO & <span className="font-serif italic text-neutral-300">ESTUDIO TÉCNICO</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Columna Informativa Izquierda */}
          <div className="lg:col-span-5 space-y-8">
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-light">
              Desarrollamos proyectos residenciales a medida a partir del estudio topográfico y asoleamiento de su terreno, coordinando diseño arquitectónico, cálculo estructural y ejecución de obra.
            </p>

            {/* Ficha técnica de ubicación y coordenadas */}
            <div className="p-6 bg-[#0a0a0a] border border-neutral-700 space-y-4 font-mono text-xs shadow-xl">
              <div className="flex items-center gap-2 text-white font-bold border-b border-neutral-800 pb-2">
                <MapPin className="w-4 h-4" />
                <span>ATELIER DE ARQUITECTURA & SALA CAD</span>
              </div>
              <p className="text-neutral-300">
                Paseo de la Arquitectura 400 — Estudio de Proyectos de Autor
              </p>
              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-400 pt-2 border-t border-neutral-800">
                <div>
                  <span className="text-neutral-500 block">COORDINADAS GPS</span>
                  <span>25°39'40.2"N 100°21'28.5"W</span>
                </div>
                <div>
                  <span className="text-neutral-500 block">FORMATO ENTREGABLE</span>
                  <span>CAD DWG / REVIT 3D</span>
                </div>
              </div>
            </div>

            {/* Datos de contacto directo */}
            <div className="space-y-3 font-mono text-xs text-neutral-300">
              <div className="flex items-center gap-3 p-3 bg-[#0a0a0a] border border-neutral-800">
                <Phone className="w-4 h-4 text-white" />
                <span>ATENCIÓN PRIVADA: +1 (800) 420-ARCH</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#0a0a0a] border border-neutral-800">
                <Mail className="w-4 h-4 text-white" />
                <span>EXPEDIENTES: atelier@kineticdevelopments.com</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#0a0a0a] border border-neutral-800">
                <Clock className="w-4 h-4 text-white" />
                <span>TIEMPO MEDIO DE RESPUESTA: &lt; 4 HORAS</span>
              </div>
            </div>
          </div>

          {/* Formulario Técnico con Estilo Blueprint */}
          <div className="lg:col-span-7 bg-[#0a0a0a] p-8 md:p-10 border border-neutral-800 relative shadow-2xl">
            <div className="absolute top-2 left-2 text-white/40 font-mono text-[10px]">+ 0.00</div>
            <div className="absolute top-2 right-2 text-white/40 font-mono text-[10px]">+ 11.80</div>
            <div className="absolute bottom-2 left-2 text-white/40 font-mono text-[10px]">CAD_SHEET_01</div>
            <div className="absolute bottom-2 right-2 text-white/40 font-mono text-[10px]">REVIT_3D</div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full border border-white flex items-center justify-center text-white font-mono text-2xl bg-white/10">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-light text-white font-mono">
                  SOLICITUD REGISTRADA EN EL PLANO MASTER
                </h3>
                <p className="text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
                  Un arquitecto proyectista revisará la viabilidad de su predio y coordinará una sesión para presentar el anteproyecto volumétrico preliminar.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2.5 border border-white text-xs font-mono text-white hover:bg-white hover:text-black transition-colors"
                >
                  ENVIAR OTRO REQUERIMIENTO
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nombre */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-mono text-neutral-400">
                      NOMBRE Y APELLIDO / TITULAR *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono transition-colors placeholder:text-neutral-600"
                      placeholder="Ej. Roberto Valenzuela"
                    />
                  </div>

                  {/* Correo */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-mono text-neutral-400">
                      CORREO ELECTRÓNICO *
                    </label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono transition-colors placeholder:text-neutral-600"
                      placeholder="r.valenzuela@holding.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Proyecto */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-mono text-neutral-400">
                      TIPOLOGÍA DE RESIDENCIA
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono transition-colors cursor-pointer"
                    >
                      <option value="cantilever_residence">The Cantilever Residence (Voladizo)</option>
                      <option value="monolith_pavilion">The Monolith Pavilion (Cristal & Concreto)</option>
                      <option value="skyline_terrace">The Skyline Terrace House (En Pendiente)</option>
                      <option value="custom_land">Proyecto a Medida en Terreno Propio</option>
                    </select>
                  </div>

                  {/* Rango de Presupuesto */}
                  <div className="space-y-2">
                    <label className="block text-[11px] font-mono text-neutral-400">
                      PRESUPUESTO ESTIMADO DE OBRA (USD)
                    </label>
                    <select
                      value={formData.capitalRange}
                      onChange={(e) => setFormData({ ...formData, capitalRange: e.target.value })}
                      className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono transition-colors cursor-pointer"
                    >
                      <option value="1m_2m">$1,000,000 — $2,000,000 USD</option>
                      <option value="2m_5m">$2,000,000 — $5,000,000 USD</option>
                      <option value="5m_plus">+ $5,000,000 USD (Master Villa)</option>
                    </select>
                  </div>
                </div>

                {/* Mensaje */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono text-neutral-400">
                    SUPERFICIE DEL TERRENO / OBSERVACIONES
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white font-mono transition-colors placeholder:text-neutral-600"
                    placeholder="Indique metros cuadrados del terreno, topografía (plano / pendiente), requerimientos de habitaciones o comodidades deseadas..."
                  />
                </div>

                {/* Botón de Enlace */}
                <button
                  type="submit"
                  className="w-full relative group overflow-hidden bg-white py-4 font-mono text-xs text-black font-bold tracking-widest uppercase transition-all duration-300 hover:bg-neutral-200 shadow-[0_0_25px_rgba(255,255,255,0.25)]"
                >
                  <span className="flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>SOLICITAR AUDIENCIA CON ARQUITECTO PROYECTISTA</span>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
