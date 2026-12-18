// Momento clave en Three.js: la memoria del servidor como una rejilla de celdas cian; una petición (rayo) entra
// y por un lado sale una fila de celdas de más que se vuelven rojas; entre ellas brilla una celda dorada: la machineKey.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ef4444');
const ORO = new THREE.Color('#facc15');
const C = 8, F = 5, S = 0.42;

const Escena: React.FC<{tLee: number}> = ({tLee}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const rayo = interpolate(f, [tLee - 20, tLee], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sale = interpolate(f, [tLee, tLee + 50], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const celdas = [];
  for (let r = 0; r < F; r++) for (let c = 0; c < C; c++) {
    const x = (c - (C - 1) / 2) * (S + 0.06), y = (r - (F - 1) / 2) * (S + 0.06);
    const fuga = r === 1 && c >= 3;
    const k = fuga ? Math.min(1, Math.max(0, sale * 1.6 - (c - 3) * 0.12)) : 0;
    const esClave = fuga && c === 5;
    const col = esClave ? CIAN.clone().lerp(ORO, k) : fuga ? CIAN.clone().lerp(ROJO, k) : CIAN;
    celdas.push(
      <mesh key={`${r}-${c}`} position={[x + k * 0.7, y + k * 0.9, k * (1.0 + (c - 3) * 0.2)]} rotation={[k * 0.6, k * 0.8, 0]} scale={esClave ? 1 + k * 0.5 : 1}>
        <boxGeometry args={[S, S, S * 0.5]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={esClave ? 0.6 + k * 1.2 : 0.25 + k * 0.5} roughness={0.35} metalness={0.3} transparent opacity={fuga ? 1 : 0.85} />
      </mesh>
    );
  }
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 4, 6]} intensity={2.3} />
      <pointLight position={[1.5, 0.5, 2.5]} intensity={sale * 25} distance={6} color="#ffcc44" />
      <group scale={0.85 + 0.15 * ent} rotation={[0.18, -0.35 + Math.sin(f / 70) * 0.06, 0]}>
        {celdas}
        {rayo > 0 && rayo < 1 && (
          <mesh position={[-3.2 + rayo * 1.6, -0.48 + 0.24, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 2.2, 16]} />
            <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(2)} toneMapped={false} />
          </mesh>
        )}
      </group>
    </>
  );
};
export const Fuga3D: React.FC<{tLee: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 42, position: [0, 0.2, 6]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
