// Momento clave en Three.js: la credencial cian del atacante («invitado») cruza el aro de Keycloak (acceso correcto)
// y al salir gira y se convierte en la credencial roja del administrador, con una estrella dorada.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ef4444');
const VERDE = new THREE.Color('#34d399');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Escena: React.FC<{tCruce: number; tCambio: number}> = ({tCruce, tCambio}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  // la credencial avanza de izquierda a derecha y cruza el aro en tCruce
  const x = interpolate(f, [tCruce - 30, tCruce, tCambio + 10], [-3.2, 0, 1.6], {...cl, easing: Easing.inOut(Easing.cubic)});
  const giro = interpolate(f, [tCambio - 4, tCambio + 18], [0, Math.PI * 2], {...cl, easing: Easing.inOut(Easing.cubic)});
  const k = interpolate(f, [tCambio + 2, tCambio + 12], [0, 1], cl);
  const col = CIAN.clone().lerp(ROJO, k);
  const okAro = interpolate(f, [tCruce - 4, tCruce + 6], [0, 1], cl);
  const aroCol = new THREE.Color('#64748b').lerp(VERDE, okAro);
  const estrella = interpolate(f, [tCambio + 10, tCambio + 22], [0, 1], {...cl, easing: Easing.out(Easing.back(2))});
  const star = React.useMemo(() => {
    const s = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 0.12 : 0.28, a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    return s;
  }, []);
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 4, 6]} intensity={2.3} />
      <pointLight position={[x, 0, 1.4]} intensity={k * 22} distance={4} color="#ff3344" />
      <group scale={0.85 + 0.15 * ent} rotation={[-0.12, -0.35 + Math.sin(f / 70) * 0.05, 0]}>
        {/* aro de Keycloak: el control de acceso */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[1.35, 0.07, 20, 72]} />
          <meshStandardMaterial color={aroCol} emissive={aroCol} emissiveIntensity={0.9} metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <circleGeometry args={[1.32, 64]} />
          <meshBasicMaterial color={aroCol} transparent opacity={0.06 + okAro * 0.08} side={THREE.DoubleSide} />
        </mesh>
        {/* credencial */}
        <group position={[x, 0, 0]} rotation={[0, giro, 0]}>
          <mesh>
            <boxGeometry args={[1.25, 1.75, 0.06]} />
            <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.35} metalness={0.3} roughness={0.35} />
          </mesh>
          {/* foto */}
          <mesh position={[0, 0.38, 0.04]}>
            <circleGeometry args={[0.3, 40]} />
            <meshStandardMaterial color="#0b1222" />
          </mesh>
          {/* líneas de texto */}
          {[-0.18, -0.38, -0.56].map((y, i) => (
            <mesh key={i} position={[0, y, 0.04]}>
              <boxGeometry args={[i ? 0.7 : 0.9, 0.08, 0.01]} />
              <meshStandardMaterial color="#e2e8f0" emissive="#e2e8f0" emissiveIntensity={0.3} />
            </mesh>
          ))}
          {estrella > 0 && (
            <mesh position={[0.38, 0.62, 0.05]} scale={estrella}>
              <extrudeGeometry args={[star, {depth: 0.04, bevelEnabled: false}]} />
              <meshStandardMaterial color="#facc15" emissive="#facc15" emissiveIntensity={0.9} metalness={0.8} roughness={0.2} />
            </mesh>
          )}
        </group>
      </group>
    </>
  );
};
export const Identidad3D: React.FC<{tCruce: number; tCambio: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 40, position: [0, 0.2, 6.2]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
