// Momento clave en Three.js: una tarjeta bancaria; al teclearla «a mano», sus 16 cifras salen volando hacia
// una esfera roja (el ladrón) y se vuelven rojas. Después, la tarjeta «guardada»: una burbuja verde la envuelve
// y aparecen cifras verdes cifradas (el token), que nadie puede llevarse.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ef4444');
const VERDE = new THREE.Color('#34d399');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Escena: React.FC<{tMano: number; tGuard: number}> = ({tMano, tGuard}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 24], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const g = interpolate(f, [tGuard, tGuard + 24], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const ladron = interpolate(f, [tMano - 10, tMano + 10], [0, 1], cl) * (1 - g);
  const cifras = [];
  for (let i = 0; i < 16; i++) {
    const grp = Math.floor(i / 4), j = i % 4;
    const x0 = -1.3 + grp * 0.78 + j * 0.16, y0 = -0.15, z0 = 0.06;
    const k = interpolate(f, [tMano + i * 2, tMano + i * 2 + 26], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
    const tx = 2.55, ty = 1.35, tz = 0.6;
    const arco = Math.sin(k * Math.PI) * 0.8;
    const pos: [number, number, number] = [x0 + (tx - x0) * k, y0 + (ty - y0) * k + arco, z0 + (tz - z0) * k + arco * 0.5];
    const col = CIAN.clone().lerp(ROJO, k);
    const vis = 1 - interpolate(k, [0.85, 1], [0, 1], cl);
    if (vis <= 0.01) continue;
    cifras.push(
      <mesh key={i} position={pos} rotation={[k * 3, k * 2, 0]} scale={vis}>
        <boxGeometry args={[0.12, 0.2, 0.04]} />
        <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.8 + k} />
      </mesh>
    );
  }
  const tokens = [];
  for (let i = 0; i < 16; i++) {
    const grp = Math.floor(i / 4), j = i % 4;
    const a = interpolate(f, [tGuard + 6 + i, tGuard + 16 + i], [0, 1], cl);
    if (a <= 0) continue;
    tokens.push(
      <mesh key={i} position={[-1.3 + grp * 0.78 + j * 0.16, -0.15, 0.06]} scale={a}>
        <boxGeometry args={[0.12, 0.2, 0.04]} />
        <meshStandardMaterial color={VERDE} emissive={VERDE} emissiveIntensity={0.9} />
      </mesh>
    );
  }
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 4, 6]} intensity={2.4} />
      <pointLight position={[2.55, 1.35, 1.6]} intensity={ladron * 30} distance={5} color="#ff3344" />
      <group scale={0.8 + 0.2 * ent} rotation={[-0.25 + Math.sin(f / 60) * 0.04, -0.3 + Math.sin(f / 80) * 0.08, 0.04]}>
        {/* cuerpo de la tarjeta */}
        <mesh>
          <boxGeometry args={[3.4, 2.14, 0.05]} />
          <meshStandardMaterial color="#1e3a8a" metalness={0.5} roughness={0.3} emissive="#0b1a44" emissiveIntensity={0.4} />
        </mesh>
        {/* chip */}
        <mesh position={[-1.05, 0.45, 0.04]}>
          <boxGeometry args={[0.46, 0.36, 0.03]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.25} />
        </mesh>
        {/* banda de caducidad y CVV */}
        <mesh position={[-0.9, -0.65, 0.035]}>
          <boxGeometry args={[0.9, 0.14, 0.02]} />
          <meshStandardMaterial color="#93c5fd" emissive="#1e40af" emissiveIntensity={0.3} />
        </mesh>
        {cifras}
        {tokens}
        {/* burbuja verde: tarjeta guardada / token cifrado */}
        {g > 0 && (
          <mesh scale={[1.25 * g + 0.001, 0.85 * g + 0.001, 0.5 * g + 0.001]}>
            <sphereGeometry args={[1.9, 40, 24]} />
            <meshStandardMaterial color={VERDE} emissive={VERDE} emissiveIntensity={0.5} transparent opacity={0.16} wireframe={false} />
          </mesh>
        )}
        {g > 0 && (
          <mesh scale={[1.25 * g + 0.001, 0.85 * g + 0.001, 0.5 * g + 0.001]}>
            <sphereGeometry args={[1.92, 20, 12]} />
            <meshBasicMaterial color={VERDE} wireframe transparent opacity={0.35 * g} />
          </mesh>
        )}
      </group>
      {/* el ladrón: esfera roja con anillo */}
      {ladron > 0.01 && (
        <group position={[2.55, 1.35, 0.6]} scale={ladron * (1 + Math.sin(f / 5) * 0.05)}>
          <group rotation={[0, 0, -2.2]}>
            <mesh>
              <coneGeometry args={[0.55, 1.0, 40, 1, true]} />
              <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={1.1} side={THREE.DoubleSide} transparent opacity={0.85} />
            </mesh>
            <mesh rotation={[0, f / 10, 0]} position={[0, -0.5, 0]}>
              <coneGeometry args={[0.56, 0.02, 40, 1, true]} />
              <meshBasicMaterial color={new THREE.Color('#ff8080').multiplyScalar(1.6)} toneMapped={false} wireframe />
            </mesh>
          </group>
        </group>
      )}
    </>
  );
};
export const Tarjeta3D: React.FC<{tMano: number; tGuard: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 42, position: [0.3, 0.3, 6.4]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
