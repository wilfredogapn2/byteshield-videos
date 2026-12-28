// Momento clave en Three.js: el paquete de software (una caja) que todo el mundo instala confiando en él.
// Gira tranquila; al decir «root» se abren las solapas y sale una llave roja: el acceso secreto que venía dentro.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing, spring} from 'remotion';
import * as THREE from 'three';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ROJO = new THREE.Color('#FF3B30');
const AMBAR = new THREE.Color('#FFB000');

const Llave: React.FC<{s: number; brillo: number}> = ({s, brillo}) => (
  <group scale={s}>
    <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.32, 0.09, 16, 40]} />
      <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={0.6 + brillo} metalness={0.5} roughness={0.3} />
    </mesh>
    <mesh position={[0, -0.15, 0]}>
      <cylinderGeometry args={[0.07, 0.07, 1.1, 16]} />
      <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={0.6 + brillo} metalness={0.5} roughness={0.3} />
    </mesh>
    {[-0.5, -0.3].map((y, k) => (
      <mesh key={k} position={[0.14, y, 0]}>
        <boxGeometry args={[0.22, 0.09, 0.09]} />
        <meshStandardMaterial color={ROJO} emissive={ROJO} emissiveIntensity={0.6 + brillo} />
      </mesh>
    ))}
  </group>
);

const Escena: React.FC<{tEnt: number; tAbre: number}> = ({tEnt, tAbre}) => {
  const f = useCurrentFrame();
  const ent = interpolate(f, [tEnt, tEnt + 20], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const abre = interpolate(f, [tAbre, tAbre + 14], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const sube = spring({frame: f - tAbre - 6, fps: 30, config: {damping: 11, stiffness: 120, mass: 0.7}});
  const giro = 0.6 + f / 110;
  const carton = new THREE.Color('#8a6038').lerp(new THREE.Color('#6a2a20'), abre);
  const S = 1.5;
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.9} />
      <pointLight position={[0, 1.2, 0]} intensity={abre * 30} distance={5} color={ROJO} />
      <group scale={ent} rotation={[0.35, giro, 0]} position={[0, -0.5, 0]}>
        {/* cuerpo */}
        <mesh>
          <boxGeometry args={[S * 2, S * 1.4, S * 2]} />
          <meshStandardMaterial color={carton} roughness={0.7} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(S * 2.01, S * 1.41, S * 2.01)]} />
          <lineBasicMaterial color={AMBAR.clone().lerp(ROJO, abre)} toneMapped={false} />
        </lineSegments>
        {/* etiqueta */}
        <mesh position={[0, 0.1, S + 0.011]}>
          <planeGeometry args={[S * 1.3, S * 0.45]} />
          <meshBasicMaterial color={AMBAR} toneMapped={false} />
        </mesh>
        {/* solapas: giran hacia fuera al abrirse */}
        {[-1, 1].map((lado) => (
          <group key={lado} position={[lado * S, S * 0.7, 0]} rotation={[0, 0, lado * abre * 2.1]}>
            <mesh position={[-lado * S * 0.5, 0, 0]}>
              <boxGeometry args={[S, 0.05, S * 2]} />
              <meshStandardMaterial color={carton} roughness={0.7} />
            </mesh>
          </group>
        ))}
        {/* la llave que estaba dentro */}
        {f >= tAbre && (
          <group position={[0, S * 0.3 + sube * 1.6, 0]} rotation={[0, -giro + f / 25, 0.15]}>
            <Llave s={Math.min(1, sube * 1.1)} brillo={abre * 0.6} />
          </group>
        )}
      </group>
    </>
  );
};

export const Paquete3D: React.FC<{tEnt: number; tAbre: number; h?: number}> = ({h = 760, ...p}) => (
  <ThreeCanvas width={1080} height={h} camera={{fov: 38, position: [0, 1.2, 8.2]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
