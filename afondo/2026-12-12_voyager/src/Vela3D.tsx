// Momento clave en Three.js: vela de luz finísima con un chip en el centro; desde abajo la empujan haces láser
// (a partir de `laserEn`); acelera y se aleja mientras las estrellas se estiran en rayas por la velocidad.
import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const rnd = (i: number) => {
  const x = Math.sin(i * 91.345 + 12.17) * 43758.5453;
  return x - Math.floor(x);
};
const CIAN = new THREE.Color('#7dd3fc');
const VIOLETA = new THREE.Color('#c084fc');

const Escena: React.FC<{laserEn: number}> = ({laserEn}) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f - laserEn);
  const ent = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const laser = interpolate(t, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const subida = Math.min(4.2, 0.0007 * t * t); // aceleración constante
  const vel = 0.005 * t;
  const estrellas = useMemo(() => Array.from({length: 90}).map((_, i) => [(rnd(i) - 0.5) * 16, (rnd(i + 300) - 0.5) * 14, -4 - rnd(i + 600) * 6]), []);
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, -3, 3]} intensity={30 + 60 * laser} distance={12} color={VIOLETA} />
      {/* estrellas que se estiran hacia abajo con la velocidad */}
      {estrellas.map(([x, y, z], i) => {
        const largo = 0.04 + Math.min(0.9, vel * 2.2);
        const yy = ((y - subida * 0.6 + 7) % 14 + 14) % 14 - 7;
        return (
          <mesh key={i} position={[x, yy, z]}>
            <boxGeometry args={[0.03, largo, 0.03]} />
            <meshBasicMaterial color="#e8f0ff" transparent opacity={0.55} toneMapped={false} />
          </mesh>
        );
      })}
      <group position={[0, -0.6 + subida, 0]} rotation={[-0.55 + Math.sin(f / 50) * 0.06, 0.35 + Math.sin(f / 90) * 0.15, 0]} scale={(0.7 + 0.3 * ent) * Math.max(0.15, 1 - subida * 0.08)}>
        {/* la vela */}
        <mesh><planeGeometry args={[3, 3, 1, 1]} /><meshStandardMaterial color="#d8e4ff" metalness={0.9} roughness={0.15} side={THREE.DoubleSide} emissive={VIOLETA} emissiveIntensity={0.25 * laser} /></mesh>
        <mesh position={[0, 0, 0.01]}><planeGeometry args={[3.02, 3.02]} /><meshBasicMaterial color={CIAN.clone().multiplyScalar(1.6)} wireframe toneMapped={false} /></mesh>
        {/* chip de un gramo */}
        <mesh position={[0, 0, 0.06]}><boxGeometry args={[0.28, 0.28, 0.06]} /><meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.3} emissive="#60a5fa" emissiveIntensity={0.6} /></mesh>
      </group>
      {/* haces láser desde abajo */}
      {laser > 0 && [-1.2, 0, 1.2].map((x, k) => (
        <mesh key={k} position={[x * 0.6, -4.5 + (subida - 0.6) / 2 + 2, -0.2]}>
          <cylinderGeometry args={[0.025, 0.06, 6 + subida, 12, 1, true]} />
          <meshBasicMaterial color={VIOLETA.clone().multiplyScalar(2.2)} transparent opacity={0.4 * laser} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </>
  );
};
export const Vela3D: React.FC<{laserEn: number}> = (p) => (
  <ThreeCanvas width={1080} height={900} camera={{fov: 45, position: [0, 0, 8]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
