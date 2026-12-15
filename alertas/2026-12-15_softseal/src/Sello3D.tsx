// Momento clave en Three.js: un sobre (el correo falso) cruza tres puertas de control (SPF, DMARC, ARC);
// cada puerta se pone en verde al pasar y el sobre acaba con un sello verde: todo «pasa».
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const GRIS = new THREE.Color('#64748b');
const VERDE = new THREE.Color('#22c55e');
const XS = [-2.0, 0, 2.0];

const Sobre: React.FC<{sello: number}> = ({sello}) => (
  <group>
    <mesh><boxGeometry args={[1.5, 1.0, 0.08]} /><meshStandardMaterial color="#e8edf5" roughness={0.45} /></mesh>
    <mesh position={[0, 0.2, 0.05]} rotation={[0, 0, Math.PI / 4]} scale={[1, 1, 1]}>
      <planeGeometry args={[0.75, 0.75]} /><meshStandardMaterial color="#cdd5e2" roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0.45, -0.25, 0.07]} scale={0.4 + 0.6 * sello}>
      <circleGeometry args={[0.24, 32]} /><meshBasicMaterial color={VERDE.clone().multiplyScalar(1 + sello)} transparent opacity={sello} toneMapped={false} />
    </mesh>
  </group>
);

const Escena: React.FC<{entraEn: number; t: number[]}> = ({entraEn, t}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const x = interpolate(f, [entraEn, t[0], t[1], t[2], t[2] + 40], [-3.4, XS[0], XS[1], XS[2], 2.6], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const sello = interpolate(x, [2.0, 2.6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 6]} intensity={2.4} />
      <pointLight position={[x, 0.5, 2]} intensity={20} distance={8} color="#9cc4ff" />
      <group rotation={[0.2, -0.45 + Math.sin(f / 70) * 0.06, 0]} scale={0.75 + 0.25 * ent}>
        {XS.map((gx, k) => {
          const pasado = interpolate(x, [gx - 0.2, gx + 0.4], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
          const col = GRIS.clone().lerp(VERDE, pasado);
          return (
            <group key={k} position={[gx, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <mesh><ringGeometry args={[1.05, 1.18, 48]} /><meshBasicMaterial color={col.clone().multiplyScalar(1 + pasado)} side={THREE.DoubleSide} toneMapped={false} /></mesh>
              <mesh><circleGeometry args={[1.05, 48]} /><meshBasicMaterial color={col} transparent opacity={0.08 + 0.14 * pasado} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
            </group>
          );
        })}
        <group position={[x, Math.sin(f / 9) * 0.05, 0]} rotation={[0, 0.5, Math.sin(f / 14) * 0.06]}>
          <Sobre sello={sello} />
        </group>
      </group>
    </>
  );
};
export const Sello3D: React.FC<{entraEn: number; t: number[]}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 42, position: [0, 0.4, 7.6]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
