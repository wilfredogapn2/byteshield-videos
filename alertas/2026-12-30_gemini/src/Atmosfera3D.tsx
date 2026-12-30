import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, random, Easing, spring} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {EffectComposer, Bloom, DepthOfField, Vignette, Noise, ChromaticAberration} from '@react-three/postprocessing';
import {Sparkles, Environment, Lightformer} from '@react-three/drei';
import {fb, fp, BI} from './base';
import {texCodigo} from './Texturas';

// «¿Por qué preocupa?» (Gemini 4, 30 dic): el cristal de Carbon (vidrio real con núcleo violeta) gira en una sala oscura;
// al hablar de cuánto código se llevaron, se abre una grieta y salen placas de código que vuelan hacia la cámara (único «wow»).
const VIOLETA = new THREE.Color('#A06BFF');
const ROJO = new THREE.Color('#FF3B30');
const estrellaGeo = (r: number, prof: number) => {
  const pos: number[] = [];
  const anillo: [number, number][] = [];
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4 + Math.PI / 2;
    const rr = k % 2 === 0 ? r : r * 0.24;
    anillo.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  for (let k = 0; k < 8; k++) {
    const [ax, ay] = anillo[k]; const [bx, by] = anillo[(k + 1) % 8];
    pos.push(ax, ay, 0, bx, by, 0, 0, 0, prof);
    pos.push(bx, by, 0, ax, ay, 0, 0, 0, -prof);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
};
const PLACAS = Array.from({length: 30}, (_, i) => ({
  dir: [1.2 + random(`dx${i}`) * 3.5, (random(`dy${i}`) - 0.5) * 4.5, 2 + random(`dz${i}`) * 5] as [number, number, number],
  giro: [(random(`gx${i}`) - 0.5) * 2, (random(`gy${i}`) - 0.5) * 3, (random(`gz${i}`) - 0.5) * 2],
}));

const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  const iC = BI('carbon'), iK = BI('calma');
  const c0 = fb(iC), c1 = fb(iK);
  const tEnc = fp(iC, 'encuentra') - 4;
  const tCod = fp(iC, 'código') - 8;
  const z = interpolate(f, [c0 - 20, c1], [9.5, 7.6]);
  camera.position.set(Math.sin(f / 90) * 0.5, 0.2 + Math.sin(f / 120) * 0.15, z);
  camera.lookAt(0, -0.5, 0);
  const ent = f < c0 - 10 ? 0 : spring({frame: f - (c0 - 10), fps: 30, config: {damping: 15, mass: 1}});
  const grieta = interpolate(f, [tCod, tCod + 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const pulso = interpolate(f, [tEnc, tEnc + 8, tEnc + 30], [0, 1, 0.3], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const geo = useMemo(() => estrellaGeo(1.5, 0.45), []);
  const geoN = useMemo(() => estrellaGeo(0.7, 0.2), []);
  const matCristal = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#e9e2ff', metalness: 0, roughness: 0.05, transmission: 1, thickness: 0.8, ior: 1.6, clearcoat: 1, iridescence: 0.6, iridescenceIOR: 1.3, envMapIntensity: 1.6, flatShading: true}), []);
  const colN = VIOLETA.clone().lerp(ROJO, grieta).multiplyScalar(2.2 + pulso * 2 + grieta * 1.5);
  const texs = useMemo(() => Array.from({length: 6}, (_, i) => texCodigo(i)), []);
  const mats = useMemo(() => texs.map((t) => new THREE.MeshBasicMaterial({map: t, transparent: true, toneMapped: false, side: THREE.DoubleSide})), [texs]);
  return (
    <>
      <color attach="background" args={['#05040b']} />
      <fog attach="fog" args={['#05040b', 12, 30]} />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} position={[0, 5, 2]} scale={[8, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={2} color="#b48cff" position={[-5, 0, 1]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.6} color="#7fb7ff" position={[5, 1, 1]} scale={[2, 8, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer intensity={0.8} position={[0, 0, -5]} scale={[10, 6, 1]} />
      </Environment>
      <ambientLight intensity={0.1} />
      {/* suelo pulido que refleja el cristal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.3, 0]}><planeGeometry args={[40, 40]} /><meshPhysicalMaterial color="#07060d" roughness={0.18} metalness={0.6} clearcoat={1} /></mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 5, 1, -6]}><boxGeometry args={[0.08, 8, 0.08]} /><meshBasicMaterial color={new THREE.Color('#6b4bd6').multiplyScalar(1.5)} toneMapped={false} /></mesh>
      ))}
      <pointLight position={[0, 0.6, 1.5]} intensity={12 + grieta * 30} distance={10} color={VIOLETA.clone().lerp(ROJO, grieta)} />
      <group position={[0, 0.6, 0]} scale={ent} rotation={[0.15, f / 70, 0.05]}>
        <mesh geometry={geo} material={matCristal} />
        <mesh geometry={geoN}><meshBasicMaterial color={colN} toneMapped={false} /></mesh>
        {grieta > 0 && (
          <mesh position={[0.1, 0.1, 0.47]} rotation={[0, 0, 0.6]} scale={[grieta, 1, 1]}>
            <planeGeometry args={[0.07, 2.2]} />
            <meshBasicMaterial color={new THREE.Color('#FF6A5E').multiplyScalar(3)} toneMapped={false} />
          </mesh>
        )}
      </group>
      {PLACAS.map((p, i) => {
        const nace = tCod + i * 4;
        const v = (f - nace) / 55;
        if (v <= 0 || v >= 1) return null;
        const e = 1 - Math.pow(1 - v, 2.2);
        return (
          <mesh key={i} material={mats[i % 6]} position={[p.dir[0] * e, 0.6 + p.dir[1] * e, p.dir[2] * e]} rotation={[p.giro[0] * v, -0.5 + p.giro[1] * v, p.giro[2] * v]} scale={Math.min(1, v * 5) * 0.95}>
            <planeGeometry args={[1.28, 0.8]} />
          </mesh>
        );
      })}
      <Sparkles count={70} scale={[12, 8, 8]} position={[0, 0.5, 0]} size={2.2} speed={0} noise={0} color="#d9c8ff" opacity={0.5} />
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.009} focalLength={0.025} bokehScale={2.5} />
        <Bloom intensity={1.1} luminanceThreshold={0.55} luminanceSmoothing={0.2} mipmapBlur />
        <ChromaticAberration offset={new THREE.Vector2(0.0008, 0.0008)} radialModulation={false} modulationOffset={0} />
        <Noise opacity={0.03} />
        <Vignette darkness={0.6} offset={0.3} />
      </EffectComposer>
    </>
  );
};

export const Atmosfera3D: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 0, 9], near: 0.1, far: 1000}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Mundo />
  </ThreeCanvas>
);
