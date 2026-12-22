// Momento clave en Three.js: un iPhone recibe tres discos de base de datos (la copia de seguridad).
// El tercero es rojo (la base de datos manipulada): al entrar, la pantalla se vuelve roja y salen líneas de código rojas.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ef4444');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Escena: React.FC<{tEntra: number; tRojo: number}> = ({tEntra, tRojo}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const rojo = interpolate(f, [tRojo, tRojo + 10], [0, 1], cl);
  const pantalla = new THREE.Color('#0b3a8a').lerp(ROJO, rojo);
  const discos = [0, 1, 2].map((k) => {
    const t0 = tEntra - 36 + k * 14;
    const p = interpolate(f, [t0, t0 + 22], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
    const col = k === 2 ? ROJO : CIAN;
    const pos: [number, number, number] = [-2.6 + 2.6 * p, 1.1 - k * 0.0 - p * 1.1 + Math.sin(p * Math.PI) * 0.5, 0.2];
    const vis = 1 - interpolate(p, [0.85, 1], [0, 1], cl);
    return {pos, col, vis, k};
  });
  const lineas = [0, 1, 2, 3, 4].map((k) => {
    const p = interpolate(f, [tRojo + 6 + k * 4, tRojo + 40 + k * 4], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
    return {p, k};
  });
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 4, 6]} intensity={2.2} />
      <pointLight position={[0, 0, 2]} intensity={rojo * 26} distance={5} color="#ff3344" />
      <group scale={0.85 + 0.15 * ent} rotation={[-0.08, -0.4 + Math.sin(f / 70) * 0.06, 0.03]}>
        {/* cuerpo del iPhone */}
        <mesh>
          <boxGeometry args={[1.5, 3.05, 0.16]} />
          <meshStandardMaterial color="#1f2937" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[1.38, 2.9]} />
          <meshStandardMaterial color={pantalla} emissive={pantalla} emissiveIntensity={0.9} />
        </mesh>
        {/* isla dinámica */}
        <mesh position={[0, 1.3, 0.09]}>
          <boxGeometry args={[0.42, 0.11, 0.01]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        {/* líneas de código rojas que salen de la pantalla */}
        {lineas.map(({p, k}) => p > 0 && (
          <mesh key={k} position={[0.2 + p * 1.6, 0.8 - k * 0.38, 0.1 + p * 0.6]} scale={[0.4 + p * 0.6, 1, 1]}>
            <boxGeometry args={[0.8, 0.07, 0.02]} />
            <meshBasicMaterial color={new THREE.Color('#ff6b6b').multiplyScalar(1.5)} toneMapped={false} transparent opacity={1 - p * 0.6} />
          </mesh>
        ))}
      </group>
      {/* discos de base de datos */}
      {discos.map(({pos, col, vis, k}) => vis > 0.01 && (
        <group key={k} position={pos} scale={vis} rotation={[0.35, 0, 0]}>
          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[0, j * 0.16 - 0.16, 0]}>
              <cylinderGeometry args={[0.42, 0.42, 0.12, 36]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.55} metalness={0.3} roughness={0.35} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
};
export const Copia3D: React.FC<{tEntra: number; tRojo: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 40, position: [0, 0.1, 6.4]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
