// Momento clave en Three.js: un ataque en varios pasos. Un pulso magenta salta de nodo en nodo (cada paso que la IA encadena)
// y cada nodo pasa de cian a magenta; el último es el servidor de impresión, que se enciende en magenta al caer.
import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing} from 'remotion';
import * as THREE from 'three';

const CIAN = new THREE.Color('#00AEEF');
const MAG = new THREE.Color('#EC008C');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const P = [new THREE.Vector3(-2.3, -1.0, 0.2), new THREE.Vector3(-0.85, 0.75, -0.2), new THREE.Vector3(0.6, -0.7, 0.25), new THREE.Vector3(2.15, 0.55, 0)];
const PASO = 20;

const Conector: React.FC<{a: THREE.Vector3; b: THREE.Vector3; p: number; col: THREE.Color}> = ({a, b, p, col}) => {
  const dir = b.clone().sub(a);
  const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const L = Math.max(0.001, len * p);
  const mid = a.clone().add(dir.clone().normalize().multiplyScalar(L / 2));
  return (
    <mesh position={mid} quaternion={q}>
      <cylinderGeometry args={[0.035, 0.035, L, 10]} />
      <meshBasicMaterial color={col} toneMapped={false} />
    </mesh>
  );
};

const Escena: React.FC<{tEnt: number; tPulso: number}> = ({tEnt, tPulso}) => {
  const f = useCurrentFrame();
  const giro = f / 160;
  const ent = (k: number) => interpolate(f, [tEnt + k * 4, tEnt + k * 4 + 16], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  // posición del pulso a lo largo de los 3 tramos
  const s = interpolate(f, [tPulso, tPulso + 3 * PASO], [0, 3], cl);
  const tramo = Math.min(2, Math.floor(s));
  const u = Easing.bezier(0.65, 0, 0.35, 1)(s - tramo);
  const pos = P[tramo].clone().lerp(P[tramo + 1], s >= 3 ? 1 : u);
  const llegado = (k: number) => (k === 0 ? interpolate(f, [tPulso - 6, tPulso], [0, 1], cl) : interpolate(s, [k - 0.15, k], [0, 1], cl));
  const cae = interpolate(f, [tPulso + 3 * PASO, tPulso + 3 * PASO + 10], [0, 1], cl);
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.8} />
      <group rotation={[0.12, Math.sin(giro) * 0.25, 0]}>
        {/* conectores: gris tenue; se rellenan en magenta al paso del pulso */}
        {[0, 1, 2].map((k) => (
          <React.Fragment key={k}>
            <Conector a={P[k]} b={P[k + 1]} p={ent(k + 1)} col={new THREE.Color('#3a3550')} />
            {s > k && <Conector a={P[k]} b={P[k + 1]} p={Math.min(1, s - k)} col={MAG} />}
          </React.Fragment>
        ))}
        {P.slice(0, 3).map((p, k) => {
          const c = CIAN.clone().lerp(MAG, llegado(k));
          const e = ent(k);
          return (
            <group key={k} position={p} scale={e * (1 + 0.18 * llegado(k) * Math.exp(-Math.max(0, s - k) * 2))} rotation={[giro * 2 + k, giro * 3, 0]}>
              <mesh>
                <boxGeometry args={[0.62, 0.62, 0.62]} />
                <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} roughness={0.35} />
              </mesh>
              <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(0.66, 0.66, 0.66)]} />
                <lineBasicMaterial color={c.clone().multiplyScalar(1.4)} toneMapped={false} />
              </lineSegments>
            </group>
          );
        })}
        {/* el servidor de impresión */}
        <group position={P[3]} scale={ent(3) * (1 + 0.12 * cae)}>
          <mesh>
            <boxGeometry args={[0.9, 1.4, 0.8]} />
            <meshStandardMaterial color={new THREE.Color('#1b1a24').lerp(MAG, cae * 0.55)} emissive={MAG} emissiveIntensity={cae * 0.6} roughness={0.4} />
          </mesh>
          {[0.42, 0.14, -0.14, -0.42].map((y, k) => (
            <mesh key={k} position={[0, y, 0.41]}>
              <boxGeometry args={[0.7, 0.06, 0.02]} />
              <meshBasicMaterial color={CIAN.clone().lerp(MAG, cae)} toneMapped={false} />
            </mesh>
          ))}
        </group>
        {/* pulso */}
        {f >= tPulso - 6 && s < 3.02 && (
          <mesh position={pos}>
            <sphereGeometry args={[0.16, 24, 24]} />
            <meshBasicMaterial color={MAG.clone().multiplyScalar(1.6)} toneMapped={false} />
          </mesh>
        )}
        <pointLight position={pos} intensity={f >= tPulso ? 6 : 0} distance={3} color={MAG} />
        <pointLight position={P[3]} intensity={cae * 25} distance={4} color={MAG} />
      </group>
    </>
  );
};

export const Cadena3D: React.FC<{tEnt: number; tPulso: number; h?: number}> = ({h = 760, ...p}) => (
  <ThreeCanvas width={1080} height={h} camera={{fov: 38, position: [0, 0.2, 7.2]}} gl={{antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Escena {...p} />
  </ThreeCanvas>
);
