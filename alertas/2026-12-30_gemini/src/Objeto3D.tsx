import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import * as THREE from 'three';
import {Environment, Lightformer, RoundedBox} from '@react-three/drei';
import {texTarjeta, texCorreo} from './Texturas';

// Objetos 3D realistas sobre lienzo transparente (sin postprocesado para conservar la transparencia):
// tarjeta de empleado con cordón, móvil con correo falso y llave de seguridad USB.
const Estudio: React.FC = () => (
  <Environment resolution={256} frames={1}>
    <Lightformer intensity={2.4} position={[0, 4, 4]} scale={[8, 3, 1]} />
    <Lightformer intensity={1.4} color="#9fd0ff" position={[-5, 1, 3]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
    <Lightformer intensity={1.0} color="#ffd9b0" position={[5, 0, 3]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
  </Environment>
);
const Lienzo: React.FC<{children: React.ReactNode; h?: number}> = ({children, h = 900}) => (
  <ThreeCanvas width={1080} height={h} camera={{fov: 32, position: [0, 0, 7]}} gl={{alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Estudio />
    <ambientLight intensity={0.25} />
    <directionalLight position={[2, 4, 5]} intensity={1.2} />
    {children}
  </ThreeCanvas>
);

export const Tarjeta3D: React.FC<{tEnt: number; tRojo: number; h?: number}> = ({tEnt, tRojo, h}) => {
  const f = useCurrentFrame();
  const tex = useMemo(() => texTarjeta(), []);
  const ent = f < tEnt ? 0 : spring({frame: f - tEnt, fps: 30, config: {damping: 14, mass: 0.9}});
  const rojo = interpolate(f, [tRojo, tRojo + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const matBorde = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#f2f4f7', roughness: 0.35, clearcoat: 1}), []);
  const matFrente = useMemo(() => new THREE.MeshPhysicalMaterial({map: tex, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15}), [tex]);
  const matCordon = useMemo(() => new THREE.MeshStandardMaterial({color: '#1d3fa8', roughness: 0.8}), []);
  const matClip = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#c9ced6', metalness: 1, roughness: 0.25}), []);
  const resp = 0.5 + 0.5 * Math.sin(f / 7);
  const geoCordon = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.25, 0), new THREE.Vector3(-0.5, 2.3, -0.3), new THREE.Vector3(0, 3.6, -0.6), new THREE.Vector3(0.5, 2.3, -0.3), new THREE.Vector3(0, 1.25, 0)]), 64, 0.045, 10, true), []);
  return (
    <Lienzo h={h}>
      <group scale={ent} rotation={[0.08 + Math.sin(f / 40) * 0.05, -0.35 + Math.sin(f / 55) * 0.35 + (1 - ent) * 2, Math.sin(f / 30) * 0.05]} position={[0, -0.35, 0]}>
        <RoundedBox args={[1.6, 2.5, 0.05]} radius={0.08} smoothness={4} material={matBorde} />
        <mesh position={[0, 0, 0.027]} material={matFrente}><planeGeometry args={[1.52, 2.42]} /></mesh>
        <mesh position={[0, 1.33, 0]} material={matClip}><boxGeometry args={[0.3, 0.12, 0.08]} /></mesh>
        <mesh material={matCordon} geometry={geoCordon} />
        {rojo > 0 && (
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[1.7, 2.6]} />
            <meshBasicMaterial color={new THREE.Color('#FF3B30')} transparent opacity={rojo * (0.18 + 0.12 * resp)} />
          </mesh>
        )}
      </group>
      <pointLight position={[0, 0, 2]} intensity={rojo * 6} color="#FF3B30" distance={6} />
    </Lienzo>
  );
};

export const MovilYLlave3D: React.FC<{tMovil: number; tLlave: number; h?: number}> = ({tMovil, tLlave, h}) => {
  const f = useCurrentFrame();
  const tex = useMemo(() => texCorreo(), []);
  const ent = f < tMovil ? 0 : spring({frame: f - tMovil, fps: 30, config: {damping: 14, mass: 0.9}});
  const entL = f < tLlave ? 0 : spring({frame: f - tLlave, fps: 30, config: {damping: 12, mass: 0.7}});
  const aparta = interpolate(f, [tLlave - 6, tLlave + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const cruz = interpolate(f, [tMovil + 40, tMovil + 52], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const matCuerpo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#15161a', metalness: 0.7, roughness: 0.25, clearcoat: 1}), []);
  const matPant = useMemo(() => new THREE.MeshBasicMaterial({map: tex, toneMapped: false}), [tex]);
  const matNegro = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0d0e10', roughness: 0.45, clearcoat: 0.6}), []);
  const matOro = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#e2b04a', metalness: 1, roughness: 0.22}), []);
  const matBoton = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color('#3DDC84').multiplyScalar(1.4), toneMapped: false}), []);
  return (
    <Lienzo h={h}>
      <group position={[-aparta * 1.1, -0.1, 0]} scale={ent * (1 - aparta * 0.25)} rotation={[0.05, -0.25 + Math.sin(f / 50) * 0.2 + (1 - ent) * 2, 0.04]}>
        <RoundedBox args={[1.5, 3.0, 0.12]} radius={0.16} smoothness={4} material={matCuerpo} />
        <mesh position={[0, 0, 0.062]} material={matPant}><planeGeometry args={[1.38, 2.82]} /></mesh>
        <group position={[0, 0.15, 0.08]} scale={cruz}>
          <mesh rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[1.6, 0.11, 0.02]} /><meshBasicMaterial color={new THREE.Color('#FF3B30').multiplyScalar(1.3)} toneMapped={false} /></mesh>
          <mesh rotation={[0, 0, -Math.PI / 4]}><boxGeometry args={[1.6, 0.11, 0.02]} /><meshBasicMaterial color={new THREE.Color('#FF3B30').multiplyScalar(1.3)} toneMapped={false} /></mesh>
        </group>
      </group>
      <group position={[1.05, 0.1, 0.4]} scale={entL * 1.1} rotation={[0.3 + Math.sin(f / 40) * 0.15, f / 35, 0.5]}>
        <RoundedBox args={[0.7, 1.7, 0.2]} radius={0.09} smoothness={4} material={matNegro} />
        <mesh position={[0, 1.05, 0]} material={matOro}><boxGeometry args={[0.45, 0.45, 0.07]} /></mesh>
        {[0, 1, 2, 3].map((k) => <mesh key={k} position={[-0.15 + k * 0.1, 1.05, 0.04]} material={matNegro}><boxGeometry args={[0.05, 0.3, 0.01]} /></mesh>)}
        <mesh position={[0, -0.2, 0.102]}><circleGeometry args={[0.14, 32]} /><meshPhysicalMaterial color="#c9a227" metalness={1} roughness={0.3} /></mesh>
        <mesh position={[0, -0.2, 0.106]}><ringGeometry args={[0.15, 0.18, 32]} /><primitive object={matBoton} attach="material" /></mesh>
        <mesh position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.12, 0.035, 10, 24]} /><primitive object={matOro} attach="material" /></mesh>
      </group>
    </Lienzo>
  );
};
