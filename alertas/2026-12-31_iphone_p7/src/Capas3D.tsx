// Momento clave en Three.js: el sistema del iPhone como capas (visor, caja, núcleo). Una «felicitación» PDF llega volando
// y en los pasos 3, 4 y 5 atraviesa cada capa, que pasa a rojo, hasta el núcleo.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const AZUL = new THREE.Color('#0A84FF');
const ROJO = new THREE.Color('#FF453A');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EIO = Easing.bezier(0.65, 0, 0.35, 1);

const Capa: React.FC<{r: number; col: THREE.Color; rota: number; ent: number; roja: number; flash: number}> = ({r, col, rota, ent, roja, flash}) => {
  const c = col.clone().lerp(ROJO, roja);
  return (
    <group scale={ent * (1 + 0.06 * flash)} rotation={[rota * 0.6, rota, 0]}>
      <mesh>
        <icosahedronGeometry args={[r, 1]} />
        <meshPhysicalMaterial color={c} transparent opacity={0.1 + 0.08 * roja} roughness={0.2} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[r, 1]} />
        <meshBasicMaterial color={c.clone().multiplyScalar(1.3)} wireframe transparent opacity={0.55 + 0.4 * flash} toneMapped={false} />
      </mesh>
    </group>
  );
};

const Escena: React.FC<{tEnt: number; tPdf: number; t3: number; t4: number; t5: number}> = ({tEnt, tPdf, t3, t4, t5}) => {
  const f = useCurrentFrame();
  const g = f / 140;
  const ent = (k: number) => interpolate(f, [tEnt + k * 5, tEnt + k * 5 + 18], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const R = [2.2, 1.45, 0.75];
  // recorrido del PDF: llega desde arriba a la derecha hasta la superficie exterior, y luego entra capa a capa
  const d0 = interpolate(f, [tPdf, tPdf + 24], [6.0, R[0] + 0.25], {...cl, easing: EIO});
  const d1 = interpolate(f, [t3, t3 + 10], [0, 1], cl);
  const d2 = interpolate(f, [t4, t4 + 10], [0, 1], cl);
  const d3 = interpolate(f, [t5, t5 + 10], [0, 1], cl);
  const dist = d0 - (R[0] + 0.25 - (R[1] + 0.2)) * d1 - (R[1] + 0.2 - (R[2] + 0.15)) * d2 - (R[2] + 0.15) * d3;
  const dir = new THREE.Vector3(0.75, 0.5, 0.45).normalize();
  const pos = dir.clone().multiplyScalar(dist);
  const flash = (t: number) => Math.max(0, 1 - Math.abs(f - t - 8) / 10);
  const roja = (t: number) => interpolate(f, [t + 4, t + 12], [0, 1], cl);
  const nucleo = roja(t5);
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 6]} intensity={1.6} />
      <Capa r={R[0]} col={AZUL} rota={g} ent={ent(0)} roja={roja(t3)} flash={flash(t3)} />
      <Capa r={R[1]} col={new THREE.Color('#FFD60A')} rota={-g * 1.3} ent={ent(1)} roja={roja(t4)} flash={flash(t4)} />
      <mesh scale={ent(2) * (1 + 0.25 * nucleo + 0.05 * Math.sin(f / 4) * nucleo)} rotation={[g * 2, g * 2.5, 0]}>
        <icosahedronGeometry args={[R[2] * 0.7, 0]} />
        <meshStandardMaterial color={new THREE.Color('#F5F5F7').lerp(ROJO, nucleo)} emissive={new THREE.Color('#F5F5F7').lerp(ROJO, nucleo)} emissiveIntensity={0.35 + nucleo * 0.6} flatShading />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={nucleo * 30} distance={6} color={ROJO} />
      {f >= tPdf && d3 < 1 && (
        <group position={pos} rotation={[0.3, -0.6 + g, 0.2]}>
          <mesh>
            <boxGeometry args={[0.5, 0.66, 0.02]} />
            <meshStandardMaterial color="#faf8f4" />
          </mesh>
          <mesh position={[0, 0.24, 0.012]}>
            <boxGeometry args={[0.5, 0.16, 0.005]} />
            <meshBasicMaterial color={ROJO} toneMapped={false} />
          </mesh>
        </group>
      )}
    </>
  );
};

export const Capas3D: React.FC<{tEnt: number; tPdf: number; t3: number; t4: number; t5: number; h?: number}> = ({h = 760, ...p}) => (
  <ThreeCanvas width={1080} height={h} camera={{fov: 38, position: [0, 0.2, 7.4]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
