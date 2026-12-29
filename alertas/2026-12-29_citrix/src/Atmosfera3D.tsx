import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, random, Easing, spring} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {EffectComposer, Bloom, DepthOfField, Vignette, Noise} from '@react-three/postprocessing';
import {Sparkles} from '@react-three/drei';
import {cl, fb, fp, BI} from './base';

// Mundo 3D de todo el vídeo (Citrix, 29 dic): red de dispositivos gestionados que brillan desenfocados sobre una
// rejilla; en «qué se llevó» la nube 3D se parte y escupe llaves y certificados hacia la cámara (único «wow»).
const CIAN = new THREE.Color('#40C4FF');
const ROJO = new THREE.Color('#FF3B30');
const NODOS = Array.from({length: 70}, (_, i) => ({
  p: [(random(`x${i}`) - 0.5) * 18, -3 + random(`y${i}`) * 7, -8 - random(`z${i}`) * 26] as [number, number, number],
  tel: random(`t${i}`) < 0.6,
  fase: random(`f${i}`) * 80,
}));
const SALEN = Array.from({length: 46}, (_, i) => ({
  llave: i % 3 === 0,
  dir: [(random(`dx${i}`) - 0.5) * 7, (random(`dy${i}`) - 0.65) * 5, 3 + random(`dz${i}`) * 5] as [number, number, number],
  giro: [random(`gx${i}`) * 6, random(`gy${i}`) * 6, random(`gz${i}`) * 6],
}));
const BOLAS: [number, number, number, number][] = [[-0.85, -0.1, 0, 0.55], [-0.3, 0.2, 0.1, 0.72], [0.35, 0.25, 0, 0.8], [0.95, -0.05, 0.05, 0.55], [0.0, -0.25, 0.2, 0.6], [-0.55, -0.3, 0.25, 0.45], [0.6, -0.3, 0.25, 0.5]];

const Llave: React.FC<{mat: THREE.Material}> = ({mat}) => (
  <group scale={0.32}>
    <mesh material={mat} position={[0, 0.55, 0]}><torusGeometry args={[0.32, 0.11, 10, 24]} /></mesh>
    <mesh material={mat} position={[0, -0.15, 0]}><cylinderGeometry args={[0.08, 0.08, 1.0, 10]} /></mesh>
    <mesh material={mat} position={[0.15, -0.5, 0]}><boxGeometry args={[0.22, 0.1, 0.08]} /></mesh>
  </group>
);
const Certificado: React.FC<{mat: THREE.Material; borde: THREE.Material}> = ({mat, borde}) => (
  <group scale={0.36}>
    <mesh material={mat}><boxGeometry args={[1.0, 0.7, 0.03]} /></mesh>
    <mesh material={borde} position={[0, 0.18, 0.02]}><boxGeometry args={[0.7, 0.08, 0.01]} /></mesh>
    <mesh material={borde} position={[-0.1, 0.0, 0.02]}><boxGeometry args={[0.5, 0.05, 0.01]} /></mesh>
    <mesh material={borde} position={[0.3, -0.2, 0.02]}><cylinderGeometry args={[0.1, 0.1, 0.02, 16]} /></mesh>
  </group>
);

const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  camera.position.set(Math.sin(f / 150) * 0.4, Math.sin(f / 200) * 0.2, 8.2);
  camera.lookAt(0, 0, -6);
  const iC = BI('como'), iR = BI('robado'), iX = BI('xenmobile');
  const tTomo = fp(iC, 'Tomó') - 6;
  const r0 = fb(iR), r1 = fb(iX);
  const tLlevo = fp(iR, 'llevó') - 2;
  const tClav = fp(iR, 'claves') - 6;
  const alarma = interpolate(f, [tTomo, tTomo + 12, r1, r1 + 30], [0, 1, 1, 0.25], cl);
  const avance = (f * 0.03) % 1;
  const rejilla = useMemo(() => new THREE.GridHelper(80, 80, '#40C4FF', '#40C4FF'), []);
  (rejilla.material as THREE.Material).transparent = true;
  (rejilla.material as THREE.Material).opacity = 0.13;
  const colNodo = CIAN.clone().lerp(ROJO, alarma);
  // nube 3D (solo en «qué se llevó»)
  const entra = f < r0 - 4 ? 0 : spring({frame: f - (r0 - 4), fps: 30, config: {damping: 14, mass: 0.8}});
  const sale = interpolate(f, [r1 - 8, r1 + 6], [1, 0], {...cl, easing: Easing.bezier(0.7, 0, 0.84, 0)});
  const parte = interpolate(f, [tClav, tClav + 18], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const verNube = f >= r0 - 6 && f <= r1 + 8;
  const matNube = useMemo(() => new THREE.MeshStandardMaterial({color: '#0d2238', emissive: '#40C4FF', emissiveIntensity: 0.3, roughness: 0.35, metalness: 0.1, transparent: true, opacity: 0.92}), []);
  matNube.emissive = CIAN.clone().lerp(ROJO, Math.min(1, parte + interpolate(f, [tLlevo, tLlevo + 20], [0, 0.4], cl)));
  matNube.emissiveIntensity = 0.3 + parte * 0.35;
  const matLlave = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color('#FF5A4E').multiplyScalar(2.2), toneMapped: false}), []);
  const matCert = useMemo(() => new THREE.MeshStandardMaterial({color: '#f4f6fa', roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.25}), []);
  const matBorde = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color('#FF3B30').multiplyScalar(1.8), toneMapped: false}), []);
  return (
    <>
      <color attach="background" args={['#060a12']} />
      <fog attach="fog" args={['#060a12', 10, 36]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} />
      <pointLight position={[0, 1.2, 2]} intensity={alarma * 35} distance={14} color="#FF3B30" />
      <primitive object={rejilla} position={[0, -3.2, avance]} />
      {NODOS.map((n, i) => {
        const on = 0.55 + 0.45 * Math.sin((f + n.fase) / 11);
        const col = colNodo.clone().multiplyScalar(0.5 + on * 0.9);
        return (
          <mesh key={i} position={n.p}>
            <boxGeometry args={n.tel ? [0.07, 0.13, 0.02] : [0.17, 0.11, 0.02]} />
            <meshBasicMaterial color={col} toneMapped={false} />
          </mesh>
        );
      })}
      <Sparkles count={150} scale={[13, 9, 10]} position={[0, 0, 1]} size={3} speed={0} noise={0} color="#9FE3FF" opacity={0.65} />
      {verNube && (
        <group position={[0, 1.05, 0]} scale={0.62 * entra * sale} rotation={[0.1, Math.sin(f / 40) * 0.25, 0]}>
          <pointLight position={[0, 0, 0.6]} intensity={parte * 18} distance={4} color="#FF3B30" />
          {BOLAS.map(([x, y, z, r], i) => {
            const lado = x < 0 ? -1 : 1;
            return (
              <mesh key={i} material={matNube} position={[x + lado * parte * 0.22, y - Math.abs(x) * parte * 0.12, z]} rotation={[0, 0, -lado * parte * 0.15]}>
                <icosahedronGeometry args={[r, 3]} />
              </mesh>
            );
          })}
          {/* grieta luminosa */}
          <mesh position={[0, 0, 0.9]} scale={[parte, 1, 1]}>
            <planeGeometry args={[0.1, 1.4]} />
            <meshBasicMaterial color={new THREE.Color('#FF5A4E').multiplyScalar(3)} toneMapped={false} transparent opacity={parte} />
          </mesh>
          {/* llaves y certificados que salen */}
          {SALEN.map((s, i) => {
            const nace = tLlevo + (i < 10 ? i * 6 : (tClav - tLlevo) + (i - 10) * 3);
            const v = (f - nace) / 50;
            if (v <= 0 || v >= 1) return null;
            const e = 1 - Math.pow(1 - v, 2);
            return (
              <group key={i} position={[s.dir[0] * e, s.dir[1] * e, s.dir[2] * e]} rotation={[s.giro[0] * v, s.giro[1] * v, s.giro[2] * v]} scale={Math.min(1, v * 6)}>
                {s.llave ? <Llave mat={matLlave} /> : <Certificado mat={matCert} borde={matBorde} />}
              </group>
            );
          })}
        </group>
      )}
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.008} focalLength={0.02} bokehScale={2} />
        <Bloom intensity={1.0} luminanceThreshold={0.45} luminanceSmoothing={0.2} mipmapBlur />
        <Noise opacity={0.03} />
        <Vignette darkness={0.55} offset={0.3} />
      </EffectComposer>
    </>
  );
};

export const Atmosfera3D: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 0, 8.2], near: 0.1, far: 1000}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Mundo />
  </ThreeCanvas>
);
