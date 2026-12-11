// Momento clave en Three.js: globo de malla cian que gira; van encendiéndose puntos rojos (servidores afectados) desde `desde` hasta `hasta`,
// y el globo entero se tiñe de rojo cuando la cuenta pasa de la de ayer.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ff2a3a');
const N = 520; // puntos dibujados (representan la cuenta, no uno por servidor)

// pseudoaleatorio determinista
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const Escena: React.FC<{desde: number; hasta: number}> = ({desde, hasta}) => {
  const f = useCurrentFrame();
  const puntos = useMemo(() => Array.from({length: N}).map((_, i) => {
    const u = rnd(i), v = rnd(i + 999);
    const lat = Math.asin(2 * v - 1) * 0.85, lon = u * Math.PI * 2;
    return new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)).multiplyScalar(2.02);
  }), []);
  const ent = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const p = interpolate(f, [desde, hasta], [0.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.quad)});
  const visibles = Math.round(N * p);
  const tinte = interpolate(p, [0.12, 1], [0, 1]);
  const col = CIAN.clone().lerp(ROJO, tinte * 0.8);
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 5]} intensity={30} distance={14} color="#dfe8ff" />
      <group rotation={[0.35, f / 70, 0]} scale={0.7 + 0.3 * ent}>
        <mesh><sphereGeometry args={[2, 48, 32]} /><meshBasicMaterial color={col.clone().multiplyScalar(0.9)} wireframe transparent opacity={0.28} toneMapped={false} /></mesh>
        <mesh><sphereGeometry args={[1.97, 48, 32]} /><meshStandardMaterial color="#0a1020" metalness={0.3} roughness={0.7} transparent opacity={0.85} /></mesh>
        {puntos.slice(0, visibles).map((v, i) => {
          const edad = (visibles - i);
          const s = edad < 6 ? 1.8 - edad * 0.13 : 1;
          return (
            <mesh key={i} position={v} scale={s}>
              <sphereGeometry args={[0.028, 8, 8]} />
              <meshBasicMaterial color={ROJO.clone().multiplyScalar(2.4)} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
      <mesh position={[0, 0, -1.5]}><circleGeometry args={[3.1, 64]} /><meshBasicMaterial color={col} transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
    </>
  );
};
export const Mundo3D: React.FC<{desde: number; hasta: number}> = (p) => (
  <ThreeCanvas width={1080} height={820} camera={{fov: 40, position: [0, 0, 8]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
