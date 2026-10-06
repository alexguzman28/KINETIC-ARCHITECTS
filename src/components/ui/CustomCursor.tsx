import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target as HTMLElement;
      if (target) {
        const isClickable =
          target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'TEXTAREA' ||
          target.closest('button') !== null ||
          target.closest('a') !== null ||
          target.getAttribute('role') === 'button';
        setIsPointer(isClickable);
      }
    };

    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-50 transition-transform duration-75 ease-out hidden md:block"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Mira central estilo CAD / Blueprint */}
      <div
        className={`relative flex items-center justify-center transition-all duration-200 ${
          isPointer
            ? 'w-10 h-10 border border-white bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.4)]'
            : 'w-6 h-6 border border-white/60'
        }`}
      >
        {/* Punto central */}
        <div className="w-1 h-1 bg-white rounded-full" />

        {/* Ejes de corte técnico en cruz */}
        <div className="absolute w-3 h-[1px] -left-4 bg-white/50" />
        <div className="absolute w-3 h-[1px] -right-4 bg-white/50" />
        <div className="absolute h-3 w-[1px] -top-4 bg-white/50" />
        <div className="absolute h-3 w-[1px] -bottom-4 bg-white/50" />
      </div>

      {/* Coordenadas en tiempo real */}
      <div className="absolute top-5 left-5 font-mono text-[9px] text-white/80 whitespace-nowrap bg-black/80 px-1.5 py-0.5 border border-white/30 backdrop-blur-sm">
        X:{pos.x.toString().padStart(4, '0')} Y:{pos.y.toString().padStart(4, '0')}
      </div>
    </div>
  );
};
