import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  OrbitControls,
  PerspectiveCamera,
  Grid,
  Center,
} from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { ArchitecturalModel } from './ArchitecturalModel';

interface BlueprintCanvasProps {
  scrollProgress: number;
}

export const BlueprintCanvas: React.FC<BlueprintCanvasProps> = ({ scrollProgress }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [dpr, setDpr] = useState(1);

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio || 1, 2));
  }, []);

  return (
    <div
      className="relative w-full h-full bg-[#000000] cursor-grab active:cursor-grabbing select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* HUD overlay con telemetría técnica monocromática */}
      <div className="absolute top-24 left-6 md:left-12 z-10 pointer-events-none font-mono text-[10px] text-white/80 tracking-wider space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-white inline-block animate-ping"></span>
          <span>SYS_RENDER: R3F // RESIDENCE_CANTILEVER_LOD400</span>
        </div>
        <p className="text-neutral-400">CAMERA_FOV: 36.0° // CHALK_WHITE_DRAFT_MODE</p>
        <p className="text-neutral-300">
          EXPLODED_LAYERS: {(scrollProgress * 100).toFixed(1)}% // INTERACTIVE_AXONOMETRIC
        </p>
      </div>

      <Canvas
        dpr={dpr}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
      >
        {/* Ángulo axonométrico similar al de la imagen de referencia */}
        <PerspectiveCamera makeDefault position={[12, 8, 14]} fov={34} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.05}
          minPolarAngle={Math.PI / 6}
          rotateSpeed={0.5}
          dampingFactor={0.05}
        />

        <color attach="background" args={['#000000']} />
        <fog attach="fog" args={['#000000', 16, 32]} />

        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 15]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, 6, -10]} intensity={1.0} color="#ffffff" />
        <pointLight position={[10, 2, 10]} intensity={0.8} color="#f8fafc" />

        <Suspense fallback={null}>
          <Center>
            <ArchitecturalModel
              scrollProgress={scrollProgress}
              isHovered={isHovered}
            />
          </Center>

          {/* Cuadrícula milimétrica de piso en blanco tiza técnico */}
          <Grid
            position={[0, -1.0, 0]}
            args={[36, 36]}
            cellSize={0.5}
            cellThickness={0.6}
            cellColor="#1c1c1c"
            sectionSize={2.5}
            sectionThickness={1.2}
            sectionColor="#ffffff"
            fadeDistance={26}
            fadeStrength={1.5}
          />
        </Suspense>

        {/* Post-procesamiento */}
        <EffectComposer multisampling={4}>
          <Bloom
            luminanceThreshold={0.7}
            luminanceSmoothing={0.3}
            intensity={0.5}
            mipmapBlur
          />
          <Vignette eskil={false} offset={0.18} darkness={0.85} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};
