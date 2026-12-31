// Momento clave en Three.js: el servidor de Microsoft (torre blanca, derecha) entrega la «cookie» de sesión (galleta dorada)
// al usuario (portátil cian, izquierda), pero el atacante en medio (esfera roja) la atrapa y se queda con ella.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#22d3ee');
const ROJO = new THREE.Color('#ef4444');
const VERDE = new THREE.Color('#34d399');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Escena: React.FC<{tViaje: number; tRobo: number}> = ({tViaje, tRobo}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [0, 22], [0, 1], {...cl, easing: Easing.out(Easing.cubic)});
  const atac = interpolate(f, [tViaje - 20, tViaje], [0, 1], cl);
  // la galleta sale del servidor (x=2.3) hacia el usuario (x=-2.3) pero se queda en el centro (x=0)
  const x = interpolate(f, [tViaje, tRobo], [2.3, 0], {...cl, easing: Easing.inOut(Easing.cubic)});
  const robada = interpolate(f, [tRobo, tRobo + 10], [0, 1], cl);
  const y = 0.25 * Math.sin(interpolate(f, [tViaje, tRobo], [0, Math.PI], cl)) + robada * 0.15 * Math.sin(f / 8);
  const ok = interpolate(f, [tViaje - 30, tViaje - 18], [0, 1], cl);
  const lineaCol = CIAN.clone().lerp(ROJO, robada);
  const chips = React.useMemo(() => [[0.12, 0.1], [-0.15, 0.05], [0.02, -0.16], [-0.06, 0.18], [0.18, -0.08], [-0.17, -0.12]], []);
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[2, 4, 6]} intensity={2.2} />
      <pointLight position={[0, 0.4, 1.6]} intensity={atac * (12 + robada * 20)} distance={4} color="#ff3344" />
      <group scale={0.85 + 0.15 * ent} rotation={[0.12, Math.sin(f / 80) * 0.08, 0]}>
        {/* cable de la conexión */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 4.6, 12]} />
          <meshBasicMaterial color={lineaCol} transparent opacity={0.55} />
        </mesh>
        {/* usuario: portátil cian */}
        <group position={[-2.3, -0.1, 0]}>
          <mesh position={[0, 0.32, -0.25]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.95, 0.62, 0.04]} />
            <meshStandardMaterial color={CIAN} emissive={CIAN} emissiveIntensity={0.6} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.0, 0.05, 0.62]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
          </mesh>
          {/* tic verde del doble factor */}
          {ok > 0 && (
            <mesh position={[0, 0.95, 0]} scale={ok}>
              <torusGeometry args={[0.16, 0.035, 12, 32]} />
              <meshBasicMaterial color={VERDE.clone().multiplyScalar(1.4)} toneMapped={false} />
            </mesh>
          )}
        </group>
        {/* servidor: torre blanca */}
        <group position={[2.3, 0.05, 0]}>
          <mesh>
            <boxGeometry args={[0.7, 1.4, 0.7]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.3} roughness={0.4} />
          </mesh>
          {[0.4, 0.15, -0.1, -0.35].map((yy, k) => (
            <mesh key={k} position={[0, yy, 0.36]}>
              <boxGeometry args={[0.5, 0.06, 0.01]} />
              <meshBasicMaterial color={k % 2 ? '#22d3ee' : '#34d399'} />
            </mesh>
          ))}
        </group>
        {/* atacante en medio */}
        {atac > 0.01 && (
          <group position={[0, 0, 0]} scale={atac}>
            <mesh>
              <sphereGeometry args={[0.42, 32, 20]} />
              <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={0.7 + robada} transparent opacity={0.85} />
            </mesh>
            <mesh rotation={[f / 25, f / 18, 0]}>
              <octahedronGeometry args={[0.62, 0]} />
              <meshBasicMaterial color={new THREE.Color('#ff6b6b').multiplyScalar(1.3)} toneMapped={false} wireframe />
            </mesh>
          </group>
        )}
        {/* la cookie de sesión */}
        {f >= tViaje && (
          <group position={[x, y + robada * 0.75, 0.2 + robada * 0.2]} rotation={[Math.PI / 2 - 0.4, 0, f / 20]} scale={1 + robada * 0.25}>
            <mesh>
              <cylinderGeometry args={[0.3, 0.3, 0.07, 36]} />
              <meshStandardMaterial color="#b7793a" roughness={0.8} emissive="#5a3510" emissiveIntensity={0.3} />
            </mesh>
            {chips.map(([cx, cz], k) => (
              <mesh key={k} position={[cx, 0.04, cz]}>
                <sphereGeometry args={[0.04, 10, 8]} />
                <meshStandardMaterial color="#2a1408" />
              </mesh>
            ))}
          </group>
        )}
      </group>
    </>
  );
};
export const Sesion3D: React.FC<{tViaje: number; tRobo: number}> = (p) => (
  <ThreeCanvas width={1080} height={760} camera={{fov: 40, position: [0, 0.6, 6.2]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
