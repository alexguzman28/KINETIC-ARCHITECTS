import React, { useRef, useState, useEffect } from "react"
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion"
import { cn } from "@/lib/utils"
import { X, Maximize2, Compass, ArrowUpRight } from "lucide-react"

export type ImageItem = {
  id: number | string
  code?: string
  title: string
  desc: string
  url: string
  blueprintUrl?: string
  span: string
  specs?: string
}

interface InteractiveImageBentoGalleryProps {
  imageItems: ImageItem[]
  title: string
  description: string
  eyebrow?: string
  className?: string
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 100, damping: 15 },
  },
}

const ImageModal = ({
  item,
  onClose,
}: {
  item: ImageItem
  onClose: () => void
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, y: 20 }}
        className="relative w-full max-w-5xl bg-[#0a0a0a] border border-neutral-700 p-6 md:p-8 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Esquinas técnicas CAD */}
        <div className="absolute top-2 left-2 text-[10px] font-mono text-white/50">+ 0.00</div>
        <div className="absolute top-2 right-2 text-[10px] font-mono text-white/50">+ 12.40</div>
        <div className="absolute bottom-2 left-2 text-[10px] font-mono text-white/50">EXPEDIENTE_CAD_LOD400</div>

        <div className="flex flex-col md:flex-row gap-6 items-start justify-between border-b border-neutral-800 pb-4 mb-6">
          <div>
            <span className="font-mono text-xs text-white/70 tracking-widest uppercase">
              {item.code || "PRJ-ARCH"} // PLANO DE AUTOR
            </span>
            <h3 className="text-2xl md:text-3xl font-light text-white tracking-tight mt-1">
              {item.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex items-center gap-2 border border-neutral-700 px-3 py-1.5 font-mono text-xs text-neutral-400 hover:text-white hover:border-white transition-colors"
          >
            <span>CERRAR [ESC]</span>
            <X size={16} />
          </button>
        </div>

        <div className="relative w-full h-[55vh] max-h-[600px] overflow-hidden bg-black border border-neutral-800 mb-6">
          <img
            src={item.url}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 font-mono text-xs text-white">
            {item.specs || "ESTRUCTURA DE VOLADIZO & CRISTAL CONTINUO"}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
          <p className="text-sm text-neutral-400 font-light max-w-xl leading-relaxed">
            {item.desc}
          </p>
          <a
            href="#contacto"
            onClick={onClose}
            className="px-6 py-2.5 bg-white text-black font-mono text-xs font-bold tracking-wider hover:bg-neutral-200 transition-colors uppercase whitespace-nowrap"
          >
            SOLICITAR PLANIMETRÍA DWG
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export const InteractiveImageBentoGallery: React.FC<
  InteractiveImageBentoGalleryProps
> = ({
  imageItems,
  title,
  description,
  eyebrow = "INDEX_SECT_02 // RESIDENTIAL_BENTO_GRID",
  className,
}) => {
  const [selectedItem, setSelectedItem] = useState<ImageItem | null>(null)
  const [dragConstraint, setDragConstraint] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const targetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const calculateConstraints = () => {
      if (gridRef.current && containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth
        const gridWidth = gridRef.current.scrollWidth
        const newConstraint = Math.min(0, containerWidth - gridWidth - 48)
        setDragConstraint(newConstraint)
      }
    }

    calculateConstraints()
    window.addEventListener("resize", calculateConstraints)
    return () => window.removeEventListener("resize", calculateConstraints)
  }, [imageItems])

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  })
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.2], [40, 0])

  return (
    <section
      id="proyectos"
      ref={targetRef}
      className={cn(
        "relative w-full overflow-hidden bg-[#000000] py-24 sm:py-32 border-t border-neutral-800 text-white",
        className
      )}
    >
      {/* Retícula milimétrica de fondo */}
      <div className="absolute inset-0 bg-millimeter-grid pointer-events-none opacity-30" />

      {/* Cabecera Técnica */}
      <motion.div
        style={{ opacity, y }}
        className="max-w-7xl mx-auto px-6 md:px-16 mb-12"
      >
        <div className="flex items-center gap-3 font-mono text-white text-xs tracking-widest uppercase mb-3">
          <span className="w-2.5 h-2.5 border border-white bg-white/20"></span>
          <span>{eyebrow}</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-light text-white tracking-tight">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm md:text-base text-neutral-400 font-light leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 border border-neutral-800 bg-[#0a0a0a] px-4 py-2">
            <Compass className="w-3.5 h-3.5 text-white" />
            <span>ARRASTRA HORIZONTALMENTE PARA NAVEGAR</span>
          </div>
        </div>
      </motion.div>

      {/* Contenedor Draggable Bento Grid */}
      <div
        ref={containerRef}
        className="relative w-full cursor-grab active:cursor-grabbing px-6 md:px-16"
      >
        <motion.div
          className="w-max"
          drag="x"
          dragConstraints={{ left: dragConstraint, right: 0 }}
          dragElastic={0.06}
        >
          <motion.div
            ref={gridRef}
            className="grid auto-cols-[minmax(18rem,24rem)] grid-flow-col gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {imageItems.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={cn(
                  "group relative flex h-full min-h-[22rem] w-full min-w-[18rem] cursor-pointer items-end overflow-hidden border border-neutral-800 bg-[#0a0a0a] p-5 shadow-2xl transition-all duration-300 ease-out hover:border-white/60 focus-visible:outline-none",
                  item.span
                )}
                whileHover={{ scale: 1.015 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => e.key === "Enter" && setSelectedItem(item)}
                tabIndex={0}
                aria-label={`Ver ${item.title}`}
              >
                {/* Marcadores de cota en esquinas */}
                <div className="absolute top-2 left-2 text-[10px] font-mono text-white/50 z-20">+</div>
                <div className="absolute top-2 right-2 text-[10px] font-mono text-white/50 z-20">+</div>
                <div className="absolute bottom-2 left-2 text-[10px] font-mono text-white/50 z-20">+</div>
                <div className="absolute bottom-2 right-2 text-[10px] font-mono text-white/50 z-20">+</div>

                {/* Badge de Código CAD */}
                <div className="absolute top-4 left-4 z-20 bg-black/90 backdrop-blur-md px-2.5 py-1 border border-white/30 text-[10px] font-mono text-white">
                  {item.code || `ARCH-0${item.id}`}
                </div>

                {/* Botón de expandir flotante */}
                <div className="absolute top-4 right-4 z-20 w-7 h-7 bg-black/80 border border-white/40 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 size={13} />
                </div>

                {/* Imagen arquitectónica: escala de grises por defecto -> color original al hacer hover */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105"
                />

                {/* Gradiente de sombreado que se suaviza al hover para resaltar los colores vivos */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-85 transition-all duration-500 group-hover:from-black/85 group-hover:via-black/20 group-hover:opacity-60" />

                {/* Textos informativos de cada módulo */}
                <div className="relative z-10 w-full translate-y-2 transition-all duration-300 group-hover:translate-y-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-light text-white tracking-wide">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="mt-1 text-xs text-neutral-300 font-light line-clamp-2">
                    {item.desc}
                  </p>
                  {item.specs && (
                    <p className="mt-2 text-[10px] font-mono text-neutral-400 border-t border-neutral-800/80 pt-2">
                      {item.specs}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <ImageModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}

export default InteractiveImageBentoGallery
