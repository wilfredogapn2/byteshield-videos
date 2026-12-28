// Momento clave en Three.js: el script (núcleo verde) vive dentro de una caja de cristal (sandbox).
// Llega la petición del atacante (barra roja), la caja estalla en esquirlas y el núcleo pasa a rojo: código del atacante ejecutado.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const VERDE = new THREE.Color('#62D84E');
const ROJO = new THREE.Color('#FF3B3B');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Escena: React.FC<{tEnt: number; tPaq: number; tRomper: number}> = ({tEnt, tPaq, tRomper}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [tEnt, tEnt + 24], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const paq = interpolate(f, [tPaq, tRomper], [0, 1], {...cl, easing: Easing.bezier(0.7, 0, 0.84, 0)});
  const rot = f >= tRomper;
  const t = Math.max(0, f - tRomper);
  const roja = interpolate(f, [tRomper, tRomper + 8], [0, 1], cl);
  const caja = React.useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), []);
  const esquirlas = React.useMemo(
    () =>
      Array.from({length: 34}).map((_, k) => {
        const cara = k % 6;
        const u = rnd(k) * 1.8 - 0.9;
        const v = rnd(k + 50) * 1.8 - 0.9;
        const p = [u, v, 1] as number[];
        const ejes = [[0, 1, 2], [0, 1, 2], [2, 1, 0], [2, 1, 0], [0, 2, 1], [0, 2, 1]][cara];
        const signo = cara % 2 ? -1 : 1;
        const pos = new THREE.Vector3();
        pos.setComponent(ejes[0], p[0]);
        pos.setComponent(ejes[1], p[1]);
        pos.setComponent(ejes[2], signo);
        const vel = pos.clone().normalize().multiplyScalar(0.05 + rnd(k + 9) * 0.06);
        vel.y += 0.01;
        return {pos, vel, s: 0.18 + rnd(k + 3) * 0.32, r: [rnd(k + 5) * 3, rnd(k + 6) * 3, rnd(k + 7) * 3], ejes, signo};
      }),
    []
  );
  const giro = f / 90;
  const nucleoCol = VERDE.clone().lerp(ROJO, roja);
  const escNucleo = 1 + roja * 0.35 + (rot ? 0.06 * Math.sin(t / 3) * Math.exp(-t / 30) : 0);
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 6]} intensity={2.0} />
      <pointLight position={[0, 0, 0]} intensity={(4 + roja * 30) * ent} distance={6} color={nucleoCol} />
      <group scale={0.8 + 0.2 * ent} rotation={[0.42, 0.6 + giro * 0.5, 0]}>
        {/* caja de cristal intacta */}
        {!rot && (
          <>
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshPhysicalMaterial color="#cfeee0" transparent opacity={0.16 * ent} roughness={0.05} metalness={0.1} clearcoat={1} side={THREE.DoubleSide} />
            </mesh>
            <lineSegments geometry={caja}>
              <lineBasicMaterial color={VERDE.clone().multiplyScalar(1.3)} transparent opacity={ent} toneMapped={false} />
            </lineSegments>
          </>
        )}
        {/* esquirlas tras romperse */}
        {rot &&
          esquirlas.map((e, k) => {
            const p = e.pos.clone().add(e.vel.clone().multiplyScalar(t * (1 + 0.3 * Math.min(1, t / 6))));
            p.y -= 0.0009 * t * t;
            const op = interpolate(t, [0, 40, 70], [0.55, 0.35, 0], cl);
            const dims: [number, number, number] = [e.s, e.s * 0.8, 0.02];
            return (
              <mesh key={k} position={p} rotation={[e.r[0] * t * 0.04 + (e.ejes[2] === 0 ? Math.PI / 2 : 0), e.r[1] * t * 0.04 + (e.ejes[2] === 1 ? Math.PI / 2 : 0), e.r[2] * t * 0.04]}>
                <boxGeometry args={dims} />
                <meshPhysicalMaterial color="#ffd6d6" transparent opacity={op} roughness={0.1} emissive={ROJO} emissiveIntensity={0.25} />
              </mesh>
            );
          })}
        {/* núcleo: el script */}
        <mesh scale={escNucleo * ent} rotation={[giro, giro * 1.3, 0]}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color={nucleoCol} emissive={nucleoCol} emissiveIntensity={0.9} flatShading />
        </mesh>
        <mesh scale={escNucleo * ent * 1.5} rotation={[-giro, giro, 0]}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshBasicMaterial color={nucleoCol.clone().multiplyScalar(1.4)} wireframe transparent opacity={0.6} toneMapped={false} />
        </mesh>
      </group>
      {/* la petición del atacante: barra roja que entra desde la derecha */}
      {!rot && paq > 0 && (
        <group position={[lerp(5.2, 1.25, paq), 0.05, 0.6]}>
          <mesh>
            <boxGeometry args={[1.5, 0.22, 0.22]} />
            <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={0.8} />
          </mesh>
          {[0.9, 1.25, 1.6].map((x, k) => (
            <mesh key={k} position={[x, 0, 0]}>
              <boxGeometry args={[0.18, 0.08, 0.08]} />
              <meshBasicMaterial color={ROJO} transparent opacity={0.6 - k * 0.18} />
            </mesh>
          ))}
        </group>
      )}
    </>
  );
};
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const Caja3D: React.FC<{tEnt: number; tPaq: number; tRomper: number; h?: number}> = ({h = 820, ...p}) => (
  <ThreeCanvas width={1080} height={h} camera={{fov: 38, position: [0, 0.3, 5.4]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
