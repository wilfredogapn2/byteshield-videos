// Momento clave en Three.js: la clave de firma (moneda dorada con sello) acuña tarjetas de acceso falsas que salen en espiral
// y atraviesan el escudo del parche, que no las frena.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const ORO = new THREE.Color('#f5c542');
const ROJO = new THREE.Color('#ef4444');
const N = 9;

const Escena: React.FC<{tSale: number; tEscudo: number}> = ({tSale, tEscudo}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const esc = interpolate(f, [tEscudo, tEscudo + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 6]} intensity={2.6} />
      <pointLight position={[0, 0, 2.5]} intensity={18} distance={7} color="#ffd36b" />
      <group scale={0.8 + 0.2 * ent} rotation={[0.15, Math.sin(f / 60) * 0.15, 0]}>
        {/* clave de firma: moneda dorada */}
        <group position={[-1.4, 0, 0]} rotation={[Math.PI / 2, 0, f / 25]}>
          <mesh><cylinderGeometry args={[0.95, 0.95, 0.16, 64]} /><meshStandardMaterial color={ORO} metalness={0.9} roughness={0.25} emissive={ORO} emissiveIntensity={0.25} /></mesh>
          <mesh position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.55, 0.7, 6]} /><meshBasicMaterial color={ORO.clone().multiplyScalar(1.6)} toneMapped={false} side={THREE.DoubleSide} /></mesh>
        </group>
        {/* escudo del parche */}
        <group position={[1.1, 0, 0]} rotation={[0, -0.6, 0]}>
          <mesh><ringGeometry args={[1.25, 1.38, 6]} /><meshBasicMaterial color={new THREE.Color('#22c55e').multiplyScalar(1.4)} transparent opacity={esc} toneMapped={false} side={THREE.DoubleSide} /></mesh>
          <mesh><circleGeometry args={[1.25, 6]} /><meshBasicMaterial color="#22c55e" transparent opacity={0.12 * esc} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        </group>
        {/* tarjetas de acceso falsas */}
        {Array.from({length: N}).map((_, k) => {
          const t0 = tSale + k * 14;
          const p = interpolate(f, [t0, t0 + 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
          if (p <= 0) return null;
          const ang = k * 0.7 + p * 1.2;
          const x = -1.4 + p * 3.6;
          const y = Math.sin(ang) * 1.3 * p;
          const z = Math.cos(ang) * 0.6 * p;
          const col = ORO.clone().lerp(ROJO, Math.min(1, p * 1.4));
          return (
            <group key={k} position={[x, y, z]} rotation={[0.2, -0.5 + p, Math.sin(f / 10 + k) * 0.2]} scale={0.4 + 0.6 * Math.min(1, p * 3)}>
              <mesh><boxGeometry args={[0.62, 0.4, 0.03]} /><meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.6} roughness={0.35} /></mesh>
              <mesh position={[-0.16, 0.05, 0.02]}><circleGeometry args={[0.09, 24]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
            </group>
          );
        })}
      </group>
    </>
  );
};
export const Firma3D: React.FC<{tSale: number; tEscudo: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 42, position: [0, 0.3, 7.2]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
