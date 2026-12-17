// Momento clave en Three.js: el cortafuegos como un muro de ladrillos azules; una petición (esfera roja) lo atraviesa,
// los ladrillos del centro salen despedidos y el muro se tiñe de rojo.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const AZUL = new THREE.Color('#3b82f6');
const ROJO = new THREE.Color('#ef4444');
const COLS = 7, FILAS = 6, BW = 0.62, BH = 0.3;

const Escena: React.FC<{tImpacto: number}> = ({tImpacto}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const viaje = interpolate(f, [tImpacto - 40, tImpacto], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)});
  const tras = interpolate(f, [tImpacto, tImpacto + 45], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const rojo = interpolate(f, [tImpacto, tImpacto + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const zP = -4 + viaje * 4 + tras * 3;
  const ladrillos = [];
  for (let r = 0; r < FILAS; r++) for (let c = 0; c < COLS; c++) {
    const off = r % 2 ? BW / 2 : 0;
    const x = (c - (COLS - 1) / 2) * (BW + 0.04) + off - BW / 4, y = (r - (FILAS - 1) / 2) * (BH + 0.04);
    const d = Math.hypot(x, y * 1.6);
    const sale = d < 0.85 ? tras : 0;
    const dir = new THREE.Vector3(x || 0.1, y || 0.1, 1.2).normalize();
    const col = AZUL.clone().lerp(ROJO, Math.max(0, rojo - d * 0.25));
    ladrillos.push(
      <mesh key={`${r}-${c}`} position={[x + dir.x * sale * 2.2, y + dir.y * sale * 2.2 - sale * sale * 0.8, dir.z * sale * 2.6]} rotation={[sale * 2 * dir.y, sale * 2.5 * dir.x, sale * (c - 3) * 0.4]}>
        <boxGeometry args={[BW, BH, 0.22]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35 + 0.4 * rojo} roughness={0.4} metalness={0.2} transparent opacity={1 - sale * 0.6} />
      </mesh>
    );
  }
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} />
      <pointLight position={[0, 0, zP + 0.4]} intensity={viaje > 0 ? 25 : 0} distance={5} color="#ff3b3b" />
      <group scale={0.85 + 0.15 * ent} rotation={[0.1, -0.28 + Math.sin(f / 70) * 0.06, 0]}>
        {ladrillos}
        {viaje > 0 && (
          <group position={[0, 0, zP]}>
            <mesh><sphereGeometry args={[0.22, 32, 32]} /><meshBasicMaterial color={ROJO.clone().multiplyScalar(2)} toneMapped={false} /></mesh>
            <mesh><sphereGeometry args={[0.42, 32, 32]} /><meshBasicMaterial color={ROJO} transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
          </group>
        )}
      </group>
    </>
  );
};
export const Muro3D: React.FC<{tImpacto: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 42, position: [0, 0.2, 5.4]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
