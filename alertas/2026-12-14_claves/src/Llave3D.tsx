// Momento clave en Three.js: un escudo verde (el parche) protege el servidor; una llave dorada (la clave robada)
// avanza desde `entraEn`, lo atraviesa sin romperlo y el escudo pasa a rojo: el parche no la detiene.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const VERDE = new THREE.Color('#22c55e');
const ROJO = new THREE.Color('#ff2a3a');

const Llave: React.FC<{brillo: number}> = ({brillo}) => {
  const oro = <meshStandardMaterial color="#e0b04a" metalness={1} roughness={0.22} emissive="#ffb020" emissiveIntensity={brillo} />;
  return (
    <group>
      <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.55, 0.15, 24, 48]} />{oro}</mesh>
      <mesh position={[1.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.11, 0.11, 1.8, 20]} />{oro}</mesh>
      <mesh position={[1.95, -0.22, 0]}><boxGeometry args={[0.16, 0.34, 0.12]} />{oro}</mesh>
      <mesh position={[1.62, -0.18, 0]}><boxGeometry args={[0.14, 0.26, 0.12]} />{oro}</mesh>
    </group>
  );
};

const Escena: React.FC<{entraEn: number}> = ({entraEn}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 24], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const avance = interpolate(f, [entraEn, entraEn + 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const cruzado = interpolate(avance, [0.55, 0.75], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const col = VERDE.clone().lerp(ROJO, cruzado);
  const x = -4.2 + avance * 6.2;
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 6]} intensity={2.8} />
      <pointLight position={[0, 0, 3]} intensity={30 + 30 * cruzado} distance={12} color={col} />
      <group rotation={[0.15, -0.95 + Math.sin(f / 60) * 0.08, 0]} scale={0.7 + 0.3 * ent}>
        {/* escudo / parche */}
        <group position={[0.4, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh><circleGeometry args={[1.9, 6]} /><meshBasicMaterial color={col} transparent opacity={0.18} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
          <mesh><ringGeometry args={[1.82, 1.95, 6]} /><meshBasicMaterial color={col.clone().multiplyScalar(2)} side={THREE.DoubleSide} toneMapped={false} /></mesh>
          <mesh><ringGeometry args={[1.1, 1.16, 6]} /><meshBasicMaterial color={col.clone().multiplyScalar(1.5)} transparent opacity={0.6} side={THREE.DoubleSide} toneMapped={false} /></mesh>
        </group>
        {/* llave robada */}
        <group position={[x, 0, 0]} rotation={[f / 30, 0, 0]}>
          <Llave brillo={0.15 + 0.5 * cruzado} />
        </group>
      </group>
    </>
  );
};
export const Llave3D: React.FC<{entraEn: number}> = (p) => (
  <ThreeCanvas width={1080} height={820} camera={{fov: 40, position: [0, 0.3, 9]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
