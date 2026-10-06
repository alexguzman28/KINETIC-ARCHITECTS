import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import './shaders/BlueprintShaderMaterial';

interface ArchitecturalModelProps {
  scrollProgress: number;
  isHovered: boolean;
}

// Generador de árboles en wireframe estilo sketch CAD
const WireframeTree: React.FC<{ position: [number, number, number]; scale?: number }> = ({
  position,
  scale = 1,
}) => {
  const linePoints = useMemo(() => {
    const lines: THREE.Vector3[][] = [];
    const trunkHeight = 2.4 * scale;
    // Tronco principal
    lines.push([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, trunkHeight, 0)]);

    // Ramas principales y copa tipo sketch
    const branchCount = 14;
    for (let i = 0; i < branchCount; i++) {
      const angle = (i / branchCount) * Math.PI * 2;
      const r = (0.7 + (i % 3) * 0.3) * scale;
      const h = trunkHeight * (0.4 + (i / branchCount) * 0.6);
      const bx = Math.cos(angle) * r;
      const bz = Math.sin(angle) * r;
      const by = h + (Math.sin(i * 3) * 0.4 + 0.3) * scale;

      lines.push([
        new THREE.Vector3(0, h * 0.7, 0),
        new THREE.Vector3(bx * 0.6, h, bz * 0.6),
        new THREE.Vector3(bx, by, bz),
      ]);

      // Nubes de follaje fino en espiral
      for (let j = 0; j < 3; j++) {
        const subAngle = angle + (j - 1) * 0.4;
        const subR = r * (0.8 + j * 0.2);
        lines.push([
          new THREE.Vector3(bx, by, bz),
          new THREE.Vector3(
            Math.cos(subAngle) * subR,
            by + 0.3 * scale * (j + 1),
            Math.sin(subAngle) * subR
          ),
        ]);
      }
    }
    return lines;
  }, [scale]);

  return (
    <group position={position}>
      {linePoints.map((pts, idx) => (
        <line key={idx}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.4} linewidth={1} />
        </line>
      ))}
    </group>
  );
};

export const ArchitecturalModel: React.FC<ArchitecturalModelProps> = ({
  scrollProgress,
  isHovered,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const shaderRefs = useRef<any[]>([]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Rotación suave del modelo
      groupRef.current.rotation.y += delta * (isHovered ? 0.15 : 0.04);
    }

    shaderRefs.current.forEach((mat) => {
      if (mat) {
        mat.uTime = state.clock.getElapsedTime();
        mat.uProgress = THREE.MathUtils.lerp(mat.uProgress, scrollProgress, 0.08);
      }
    });
  });

  // Factor de separación por nivel (Exploded View)
  const expY = scrollProgress * 1.8;

  return (
    <group ref={groupRef} position={[0, -0.8, 0]}>
      
      {/* ========================================================= */}
      {/* 0. PAISAJISMO Y EXTERIORES (TERRAZA, ESPEJO DE AGUA, ÁRBOLES) */}
      {/* ========================================================= */}
      <group position={[0, -0.1, 0]}>
        {/* Losa de piso exterior / Deck */}
        <mesh position={[0.5, -0.05, 1.2]}>
          <boxGeometry args={[11.5, 0.1, 9.5]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[0] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[0.5, -0.05, 1.2]}>
          <edgesGeometry args={[new THREE.BoxGeometry(11.5, 0.1, 9.5)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.65} />
        </lineSegments>

        {/* Baldosas modulares de la terraza frontal */}
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <group key={`tile-${r}-${c}`} position={[-0.5 + c * 0.9, 0.01, 2.0 + r * 0.8]}>
              <mesh>
                <boxGeometry args={[0.82, 0.02, 0.72]} />
                <meshBasicMaterial color="#0a0a0a" />
              </mesh>
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(0.82, 0.02, 0.72)]} />
                <lineBasicMaterial color="#ffffff" transparent opacity={0.8} />
              </lineSegments>
            </group>
          ))
        )}

        {/* Espejo de agua / Alberca a la derecha */}
        <group position={[3.6, -0.02, 3.4]}>
          <mesh>
            <boxGeometry args={[3.2, 0.05, 2.4]} />
            <meshBasicMaterial color="#020202" />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(3.2, 0.05, 2.4)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </lineSegments>
          {/* Rejilla interior de agua */}
          <gridHelper args={[2.8, 6, '#ffffff', '#ffffff']} position={[0, 0.03, 0]} />
        </group>

        {/* Árboles en sketch wireframe a la izquierda y fondo */}
        <WireframeTree position={[-4.5, 0, 1.8]} scale={1.2} />
        <WireframeTree position={[-5.2, 0, -1.5]} scale={1.4} />
        <WireframeTree position={[-4.0, 0, -3.8]} scale={1.3} />
        <WireframeTree position={[5.4, 0, -3.2]} scale={1.5} />
        <WireframeTree position={[5.8, 0, 1.0]} scale={1.1} />
      </group>


      {/* ========================================================= */}
      {/* 1. PLANTA BAJA (LIVING, SALA DE LECTURA, VENTANALES) */}
      {/* ========================================================= */}
      <group position={[0, 0, 0]}>
        {/* Losa de Piso Planta Baja */}
        <mesh position={[-0.5, 0.1, -0.5]}>
          <boxGeometry args={[7.2, 0.2, 5.8]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[1] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[-0.5, 0.1, -0.5]}>
          <edgesGeometry args={[new THREE.BoxGeometry(7.2, 0.2, 5.8)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </lineSegments>

        {/* Muros opacos traseros */}
        <mesh position={[-2.4, 1.1, -3.2]}>
          <boxGeometry args={[3.2, 1.8, 0.2]} />
          <meshBasicMaterial color="#050505" />
        </mesh>
        <lineSegments position={[-2.4, 1.1, -3.2]}>
          <edgesGeometry args={[new THREE.BoxGeometry(3.2, 1.8, 0.2)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.7} />
        </lineSegments>

        {/* Ventanales de vidrio perimetrales PB */}
        <mesh position={[-1.2, 1.1, 0.6]}>
          <boxGeometry args={[4.4, 1.8, 3.4]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[2] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[-1.2, 1.1, 0.6]}>
          <edgesGeometry args={[new THREE.BoxGeometry(4.4, 1.8, 3.4)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </lineSegments>

        {/* Montantes y perfiles de carpintería metálica PB */}
        {[-2.8, -1.8, -0.8, 0.2, 1.0].map((mx, idx) => (
          <mesh key={`mullion-pb-${idx}`} position={[mx, 1.1, 2.3]}>
            <boxGeometry args={[0.04, 1.8, 0.04]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}

        {/* Columnas estructurales de soporte */}
        {[
          [-3.0, 0.6],
          [0.8, 0.6],
          [2.6, -1.8],
          [2.6, 1.2],
        ].map(([cx, cz], idx) => (
          <mesh key={`col-pb-${idx}`} position={[cx, 1.1, cz]}>
            <boxGeometry args={[0.16, 1.8, 0.16]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        ))}

        {/* Librero interior visible por transparencia */}
        <group position={[-0.8, 1.0, -1.2]}>
          <mesh>
            <boxGeometry args={[1.6, 1.6, 0.3]} />
            <meshBasicMaterial color="#080808" />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.6, 1.6, 0.3)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.7} />
          </lineSegments>
          {/* Estantes interiores */}
          {[-0.5, -0.1, 0.3, 0.7].map((sy, i) => (
            <mesh key={`shelf-${i}`} position={[0, sy, 0]}>
              <boxGeometry args={[1.5, 0.03, 0.28]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
            </mesh>
          ))}
        </group>
      </group>


      {/* ========================================================= */}
      {/* 2. NIVEL 1 CON VOLADIZO (CANTILEVER WING & PÉRGOLA) */}
      {/* ========================================================= */}
      <group position={[0, 2.0 + expY * 0.6, 0]}>
        {/* Losa de Entrepiso Nivel 1 */}
        <mesh position={[0.2, 0.1, -0.3]}>
          <boxGeometry args={[8.8, 0.22, 6.2]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[3] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[0.2, 0.1, -0.3]}>
          <edgesGeometry args={[new THREE.BoxGeometry(8.8, 0.22, 6.2)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </lineSegments>

        {/* Volumen residencial principal Nivel 1 */}
        <mesh position={[-1.2, 1.05, -0.5]}>
          <boxGeometry args={[4.8, 1.7, 4.2]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[4] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[-1.2, 1.05, -0.5]}>
          <edgesGeometry args={[new THREE.BoxGeometry(4.8, 1.7, 4.2)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </lineSegments>

        {/* Persianas / Brise-soleil verticales de madera/aluminio a la izquierda */}
        {Array.from({ length: 9 }).map((_, idx) => (
          <mesh key={`slat-n1-${idx}`} position={[-3.3 + idx * 0.16, 1.05, 1.62]}>
            <boxGeometry args={[0.04, 1.65, 0.08]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
          </mesh>
        ))}

        {/* VOLADIZO DERECHO (CANTILEVER TERRACE) */}
        <group position={[2.8, 0, 0.4]}>
          {/* Losa suspendida del voladizo */}
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[3.2, 0.2, 3.4]} />
            <meshBasicMaterial color="#050505" />
          </mesh>
          <lineSegments position={[0, 0.12, 0]}>
            <edgesGeometry args={[new THREE.BoxGeometry(3.2, 0.2, 3.4)]} />
            <lineBasicMaterial color="#ffffff" />
          </lineSegments>

          {/* Cerramiento vidriado del voladizo */}
          <mesh position={[0, 0.95, -0.4]}>
            <boxGeometry args={[2.8, 1.5, 2.4]} />
            {/* @ts-ignore */}
            <blueprintShaderMaterial
              ref={(el: any) => (shaderRefs.current[5] = el)}
              transparent
              depthWrite={false}
            />
          </mesh>
          <lineSegments position={[0, 0.95, -0.4]}>
            <edgesGeometry args={[new THREE.BoxGeometry(2.8, 1.5, 2.4)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.8} />
          </lineSegments>

          {/* Pérgola superior con vigas transversales */}
          <group position={[0, 1.85, 0]}>
            {/* Viga perimetral */}
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(3.2, 0.12, 3.4)]} />
              <lineBasicMaterial color="#ffffff" />
            </lineSegments>
            {/* Vigas transversales iluminadas */}
            {[-1.2, -0.6, 0, 0.6, 1.2].map((bx, idx) => (
              <mesh key={`beam-${idx}`} position={[bx, 0, 0]}>
                <boxGeometry args={[0.06, 0.1, 3.3]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            ))}
          </group>

          {/* Barandilla perimetral de cristal y acero */}
          <lineSegments position={[0, 0.5, 1.65]}>
            <edgesGeometry args={[new THREE.BoxGeometry(3.1, 0.6, 0.02)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </lineSegments>
          <lineSegments position={[1.55, 0.5, 0]}>
            <edgesGeometry args={[new THREE.BoxGeometry(0.02, 0.6, 3.3)]} />
            <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
          </lineSegments>
        </group>
      </group>


      {/* ========================================================= */}
      {/* 3. NIVEL 2 / PENTHOUSE STUDIO & ROOFTOP */}
      {/* ========================================================= */}
      <group position={[0, 3.9 + expY * 1.3, 0]}>
        {/* Losa de Nivel 2 */}
        <mesh position={[-1.0, 0.1, -0.6]}>
          <boxGeometry args={[5.8, 0.2, 4.8]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[6] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[-1.0, 0.1, -0.6]}>
          <edgesGeometry args={[new THREE.BoxGeometry(5.8, 0.2, 4.8)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.95} />
        </lineSegments>

        {/* Habitación / Estudio Penthouse */}
        <mesh position={[-1.4, 0.95, -1.0]}>
          <boxGeometry args={[3.8, 1.5, 3.2]} />
          {/* @ts-ignore */}
          <blueprintShaderMaterial
            ref={(el: any) => (shaderRefs.current[7] = el)}
            transparent
            depthWrite={false}
          />
        </mesh>
        <lineSegments position={[-1.4, 0.95, -1.0]}>
          <edgesGeometry args={[new THREE.BoxGeometry(3.8, 1.5, 3.2)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.9} />
        </lineSegments>

        {/* Celosías verticales en Penthouse */}
        {Array.from({ length: 8 }).map((_, idx) => (
          <mesh key={`slat-n2-${idx}`} position={[-2.8 + idx * 0.18, 0.95, 0.62]}>
            <boxGeometry args={[0.04, 1.45, 0.06]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
          </mesh>
        ))}

        {/* Techo flotante superior (Cubierta) */}
        <mesh position={[-1.2, 1.75, -0.8]}>
          <boxGeometry args={[5.2, 0.16, 4.4]} />
          <meshBasicMaterial color="#050505" />
        </mesh>
        <lineSegments position={[-1.2, 1.75, -0.8]}>
          <edgesGeometry args={[new THREE.BoxGeometry(5.2, 0.16, 4.4)]} />
          <lineBasicMaterial color="#ffffff" />
        </lineSegments>

        {/* Barandillas de acero de la azotea */}
        <lineSegments position={[-1.0, 0.45, 1.7]}>
          <edgesGeometry args={[new THREE.BoxGeometry(5.4, 0.55, 0.02)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </lineSegments>
        <lineSegments position={[1.8, 0.45, -0.6]}>
          <edgesGeometry args={[new THREE.BoxGeometry(0.02, 0.55, 4.6)]} />
          <lineBasicMaterial color="#ffffff" transparent opacity={0.85} />
        </lineSegments>
      </group>

    </group>
  );
};
