import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, spring} from 'remotion';
import * as THREE from 'three';
import {Environment, Lightformer, RoundedBox} from '@react-three/drei';
import {texActualiza} from './Texturas';

// Objeto 3D realista sobre lienzo transparente (sin postprocesado): iPhone con «Actualización de software · iOS 27.3.1»
// cuya barra se llena y acaba en «Actualizado ✓».
const Estudio: React.FC = () => (
  <Environment resolution={256} frames={1}>
    <Lightformer intensity={2.4} position={[0, 4, 4]} scale={[8, 3, 1]} />
    <Lightformer intensity={1.4} color="#9fd0ff" position={[-5, 1, 3]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
    <Lightformer intensity={1.0} color="#ffd9b0" position={[5, 0, 3]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
  </Environment>
);
export const MovilActualiza3D: React.FC<{tEnt: number; tFin: number; h?: number}> = ({tEnt, tFin, h = 600}) => {
  const f = useCurrentFrame();
  const texs = useMemo(() => Array.from({length: 11}, (_, k) => texActualiza(k / 10)), []);
  const mats = useMemo(() => texs.map((t) => new THREE.MeshBasicMaterial({map: t, toneMapped: false})), [texs]);
  const matCuerpo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#2b2c31', metalness: 0.9, roughness: 0.2, clearcoat: 1}), []);
  const matCam = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0b0b0d', metalness: 0.5, roughness: 0.1, clearcoat: 1}), []);
  const ent = f < tEnt ? 0 : spring({frame: f - tEnt, fps: 30, config: {damping: 14, mass: 0.9}});
  const pct = interpolate(f, [tEnt + 15, tFin], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const idx = Math.min(10, Math.floor(pct * 10 + 0.0001));
  return (
    <ThreeCanvas width={1080} height={h} camera={{fov: 32, position: [0, 0, 7]}} gl={{alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
      <Estudio />
      <ambientLight intensity={0.25} />
      <directionalLight position={[2, 4, 5]} intensity={1.2} />
      <group scale={ent} rotation={[0.06, -0.3 + Math.sin(f / 50) * 0.25 + (1 - ent) * 2.2, 0.04]}>
        <RoundedBox args={[1.5, 3.0, 0.12]} radius={0.16} smoothness={4} material={matCuerpo} />
        <mesh position={[0, 0, 0.062]} material={mats[idx]}><planeGeometry args={[1.38, 2.82]} /></mesh>
        <mesh position={[-0.45, 1.15, -0.07]} rotation={[Math.PI / 2, 0, 0]} material={matCam}><cylinderGeometry args={[0.16, 0.16, 0.04, 24]} /></mesh>
      </group>
      {idx >= 10 && <pointLight position={[0, 0, 2]} intensity={5} color="#34c759" distance={5} />}
    </ThreeCanvas>
  );
};
