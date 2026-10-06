import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';

export const BlueprintShaderMaterial = shaderMaterial(
  {
    uTime: 0,
    uProgress: 0.0,
    uColorGrid: new THREE.Color('#ffffff'),
    uColorBase: new THREE.Color('#030303'),
    uColorAccent: new THREE.Color('#f8fafc'),
    uScanlineSpeed: 1.2,
    uGlassOpacity: 0.18,
  },
  // Vertex Shader
  /* glsl */ `
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;
    uniform float uTime;
    uniform float uProgress;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vPosition = position;

      vec3 transformed = position;
      vec4 worldPos = modelMatrix * vec4(transformed, 1.0);
      vWorldPosition = worldPos.xyz;

      gl_Position = projectionMatrix * viewMatrix * worldPos;
    }
  `,
  // Fragment Shader
  /* glsl */ `
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying vec3 vWorldPosition;

    uniform float uTime;
    uniform float uProgress;
    uniform vec3 uColorGrid;
    uniform vec3 uColorBase;
    uniform vec3 uColorAccent;
    uniform float uScanlineSpeed;
    uniform float uGlassOpacity;

    void main() {
      // Líneas finas de bosquejo CAD en UV
      vec2 grid = abs(fract(vUv * 20.0 - 0.5) - 0.5) / fwidth(vUv * 20.0);
      float line = min(grid.x, grid.y);
      float gridPattern = 1.0 - min(line, 1.0);

      // Efecto Fresnel sutil en aristas
      vec3 viewDir = normalize(cameraPosition - vWorldPosition);
      float fresnel = pow(1.0 - max(dot(viewDir, vNormal), 0.0), 2.0);

      // Escaneo de luz blanca suave de ingeniería
      float scanline = sin((vWorldPosition.y * 5.0) - (uTime * uScanlineSpeed)) * 0.5 + 0.5;
      scanline = pow(scanline, 16.0) * 1.2;

      // Color monocromático con reflejos cristalinos
      vec3 finalColor = mix(uColorBase, uColorGrid, gridPattern * 0.25);
      finalColor += uColorGrid * (fresnel * 0.7);
      finalColor += uColorAccent * scanline * 0.8;

      float alpha = clamp(uGlassOpacity + gridPattern * 0.15 + fresnel * 0.35 + scanline * 0.3, 0.08, 0.85);

      gl_FragColor = vec4(finalColor, alpha);
    }
  `
);

extend({ BlueprintShaderMaterial });
