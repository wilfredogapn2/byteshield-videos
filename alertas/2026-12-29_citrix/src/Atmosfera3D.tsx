import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, random, Easing, spring} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {EffectComposer, Bloom, DepthOfField, Vignette, Noise} from '@react-three/postprocessing';
import {Sparkles, Environment, Lightformer, RoundedBox} from '@react-three/drei';
import {cl, fb, fp, BI} from './base';

// Escenas 3D reales (Citrix, 29 dic, versión 2): solo donde no hay plano de Blender.
//  · «¿Qué se llevó?»: nube de vidrio azul con núcleo de luz, seis móviles de empresa en órbita unidos por cables de luz;
//    la nube se parte y escupe llaves y certificados (único «wow»); las pantallas pasan a rojo.
//  · «Qué hacer»: escudo metálico con la marca verde que se va llenando, llaves doradas nuevas en órbita.
// Iluminación de estudio con Environment + Lightformer (reflejos reales), brillo, desenfoque, grano y viñeta.
const CIAN = new THREE.Color('#40C4FF');
const ROJO = new THREE.Color('#FF3B30');
const SALEN = Array.from({length: 46}, (_, i) => ({
  llave: i % 3 === 0,
  dir: [(random(`dx${i}`) - 0.5) * 7, (random(`dy${i}`) - 0.65) * 5, 3 + random(`dz${i}`) * 5] as [number, number, number],
  giro: [random(`gx${i}`) * 6, random(`gy${i}`) * 6, random(`gz${i}`) * 6],
}));
const BOKEH = Array.from({length: 8}, (_, i) => ({
  p: [(random(`bx${i}`) - 0.5) * 22, (random(`by${i}`) - 0.3) * 14, -14 - random(`bz${i}`) * 10] as [number, number, number],
  r: 0.6 + random(`br${i}`) * 0.5,
}));
const BOLAS: [number, number, number, number][] = [[-0.85, -0.1, 0, 0.55], [-0.3, 0.2, 0.1, 0.72], [0.35, 0.25, 0, 0.8], [0.95, -0.05, 0.05, 0.55], [0.0, -0.25, 0.2, 0.6], [-0.55, -0.3, 0.25, 0.45], [0.6, -0.3, 0.25, 0.5]];

const Llave: React.FC<{mat: THREE.Material; s?: number}> = ({mat, s = 0.32}) => (
  <group scale={s}>
    <mesh material={mat} position={[0, 0.55, 0]}><torusGeometry args={[0.32, 0.11, 12, 28]} /></mesh>
    <mesh material={mat} position={[0, -0.15, 0]}><cylinderGeometry args={[0.08, 0.08, 1.0, 12]} /></mesh>
    <mesh material={mat} position={[0.15, -0.5, 0]}><boxGeometry args={[0.22, 0.1, 0.08]} /></mesh>
    <mesh material={mat} position={[0.13, -0.3, 0]}><boxGeometry args={[0.16, 0.08, 0.08]} /></mesh>
  </group>
);
const Certificado: React.FC<{mat: THREE.Material; borde: THREE.Material}> = ({mat, borde}) => (
  <group scale={0.36}>
    <mesh material={mat}><boxGeometry args={[1.0, 0.7, 0.03]} /></mesh>
    <mesh material={borde} position={[0, 0.18, 0.02]}><boxGeometry args={[0.7, 0.08, 0.01]} /></mesh>
    <mesh material={borde} position={[-0.1, 0.0, 0.02]}><boxGeometry args={[0.5, 0.05, 0.01]} /></mesh>
    <mesh material={borde} position={[0.3, -0.2, 0.02]}><cylinderGeometry args={[0.1, 0.1, 0.02, 16]} /></mesh>
  </group>
);

const Estudio: React.FC = () => (
  <Environment resolution={256} frames={1}>
    <Lightformer intensity={2.2} position={[0, 5, 3]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
    <Lightformer intensity={1.6} color="#40C4FF" position={[-5, 1, 2]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
    <Lightformer intensity={1.2} color="#ffd9b0" position={[5, 0, 2]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
    <Lightformer intensity={0.8} position={[0, 0, -6]} scale={[12, 6, 1]} />
  </Environment>
);

// ---------- nube con móviles en órbita ----------
const NubeRota: React.FC<{f: number}> = ({f}) => {
  const iR = BI('robado'), iX = BI('xenmobile');
  const r0 = fb(iR), r1 = fb(iX);
  const tLlevo = fp(iR, 'llevó') - 2;
  const tClav = fp(iR, 'claves') - 6;
  const entra = f < r0 - 6 ? 0 : spring({frame: f - (r0 - 6), fps: 30, config: {damping: 16, mass: 0.9}});
  const sale = interpolate(f, [r1 - 8, r1 + 6], [1, 0], {...cl, easing: Easing.bezier(0.7, 0, 0.84, 0)});
  const parte = interpolate(f, [tClav, tClav + 18], [0, 1], {...cl, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const rojo = Math.min(1, parte + interpolate(f, [tLlevo, tLlevo + 30], [0, 0.45], cl));
  const matNube = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#1b4a78', roughness: 0.18, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.1, transparent: true, opacity: 0.78, emissive: '#0b2a48', emissiveIntensity: 0.4}), []);
  matNube.emissive = new THREE.Color('#0b2a48').lerp(new THREE.Color('#5a0c08'), rojo);
  const nucleoCol = CIAN.clone().lerp(ROJO, rojo).multiplyScalar(2.5 + parte * 2);
  const matCuerpo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0c0d10', roughness: 0.25, metalness: 0.6, clearcoat: 1}), []);
  const matLlave = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color('#FF5A4E').multiplyScalar(2.2), toneMapped: false}), []);
  const matCert = useMemo(() => new THREE.MeshStandardMaterial({color: '#f4f6fa', roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.25}), []);
  const matBorde = useMemo(() => new THREE.MeshBasicMaterial({color: new THREE.Color('#FF3B30').multiplyScalar(1.8), toneMapped: false}), []);
  const giro = f / 90;
  return (
    <group position={[0, 1.35, 0]} scale={0.7 * entra * sale} rotation={[0.12, 0, 0]}>
      <pointLight position={[0, 0, 0.6]} intensity={8 + parte * 30} distance={5} color={CIAN.clone().lerp(ROJO, rojo)} />
      <mesh scale={0.75 + parte * 0.15}><sphereGeometry args={[0.6, 32, 32]} /><meshBasicMaterial color={nucleoCol} toneMapped={false} /></mesh>
      {BOLAS.map(([x, y, z, r], i) => {
        const lado = x < 0 ? -1 : 1;
        return (
          <mesh key={i} material={matNube} position={[x + lado * parte * 0.25, y - Math.abs(x) * parte * 0.12, z]} rotation={[0, 0, -lado * parte * 0.15]}>
            <icosahedronGeometry args={[r, 4]} />
          </mesh>
        );
      })}
      {/* móviles en órbita, unidos a la nube por un cable de luz */}
      {Array.from({length: 6}, (_, i) => {
        const a = giro + (i / 6) * Math.PI * 2;
        const p: [number, number, number] = [Math.cos(a) * 1.75, -0.45 + Math.sin(a * 2) * 0.12, Math.sin(a) * 1.0];
        const tRojo = tLlevo + i * 8;
        const pr = interpolate(f, [tRojo, tRojo + 8], [0, 1], cl);
        const colP = CIAN.clone().lerp(ROJO, pr).multiplyScalar(1.6);
        const largo = Math.hypot(p[0], p[1], p[2]);
        const mid: [number, number, number] = [p[0] / 2, p[1] / 2, p[2] / 2];
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...p).normalize());
        return (
          <group key={i}>
            <mesh position={mid} quaternion={q}><cylinderGeometry args={[0.012, 0.012, largo, 6]} /><meshBasicMaterial color={colP} toneMapped={false} transparent opacity={0.55} /></mesh>
            <group position={p} rotation={[0.2, -a + Math.PI / 2, 0.15]}>
              <RoundedBox args={[0.34, 0.68, 0.04]} radius={0.04} smoothness={3} material={matCuerpo} />
              <mesh position={[0, 0, 0.022]}><planeGeometry args={[0.3, 0.62]} /><meshBasicMaterial color={colP} toneMapped={false} /></mesh>
            </group>
          </group>
        );
      })}
      {/* grieta */}
      <mesh position={[0, 0, 0.9]} scale={[parte, 1, 1]}>
        <planeGeometry args={[0.1, 1.4]} />
        <meshBasicMaterial color={new THREE.Color('#FF5A4E').multiplyScalar(3)} toneMapped={false} transparent opacity={parte} />
      </mesh>
      {SALEN.map((s, i) => {
        const nace = tLlevo + (i < 10 ? i * 6 : (tClav - tLlevo) + (i - 10) * 3);
        const v = (f - nace) / 50;
        if (v <= 0 || v >= 1) return null;
        const e = 1 - Math.pow(1 - v, 2);
        return (
          <group key={i} position={[s.dir[0] * e, s.dir[1] * e, s.dir[2] * e]} rotation={[s.giro[0] * v, s.giro[1] * v, s.giro[2] * v]} scale={Math.min(1, v * 6)}>
            {s.llave ? <Llave mat={matLlave} /> : <Certificado mat={matCert} borde={matBorde} />}
          </group>
        );
      })}
    </group>
  );
};

// ---------- escudo de «qué hacer» ----------
const formaEscudo = () => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.62); s.bezierCurveTo(0.22, 0.5, 0.42, 0.5, 0.5, 0.48); s.lineTo(0.5, 0.05);
  s.bezierCurveTo(0.5, -0.32, 0.25, -0.52, 0, -0.66); s.bezierCurveTo(-0.25, -0.52, -0.5, -0.32, -0.5, 0.05);
  s.lineTo(-0.5, 0.48); s.bezierCurveTo(-0.42, 0.5, -0.22, 0.5, 0, 0.62); return s;
};
const Escudo: React.FC<{f: number}> = ({f}) => {
  const iQ = BI('quehacer'), iC = BI('cierre');
  const q0 = fb(iQ), q1 = fb(iC);
  const pasos = ['Uno', 'Dos', 'tres', 'último'].map((w) => fp(iQ, w) - 4);
  const entra = f < q0 - 4 ? 0 : spring({frame: f - (q0 - 4), fps: 30, config: {damping: 13, mass: 0.8}});
  const sale = interpolate(f, [q1 - 10, q1 + 4], [1, 0], cl);
  const hechos = pasos.filter((t) => f >= t + 10).length;
  const geo = useMemo(() => new THREE.ExtrudeGeometry(formaEscudo(), {depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.035, bevelSegments: 6, curveSegments: 32}), []);
  const geoIn = useMemo(() => new THREE.ExtrudeGeometry(formaEscudo(), {depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 4, curveSegments: 32}), []);
  const matMetal = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#cfd8e3', metalness: 1, roughness: 0.22, clearcoat: 0.6}), []);
  const matFondo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#0a1a14', metalness: 0.4, roughness: 0.35, clearcoat: 1}), []);
  const verde = new THREE.Color('#3DDC84').multiplyScalar(1.2 + hechos * 0.5);
  const matOro = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#e8b64a', metalness: 1, roughness: 0.28}), []);
  // marca de verificación como tubo que se dibuja
  const curva = useMemo(() => new THREE.CatmullRomCurve3([new THREE.Vector3(-0.22, 0.02, 0), new THREE.Vector3(-0.06, -0.16, 0), new THREE.Vector3(0.26, 0.24, 0)], false, 'catmullrom', 0.01), []);
  const dib = interpolate(f, [pasos[0], pasos[3] + 30], [0.05, 1], cl);
  const geoCheck = useMemo(() => new THREE.TubeGeometry(curva, 40, 0.045, 10, false), [curva]);
  geoCheck.setDrawRange(0, Math.floor(geoCheck.index!.count * dib / 6) * 6);
  const rotY = Math.sin(f / 50) * 0.35 + (1 - entra) * 2.5;
  return (
    <group position={[0.95, 2.0, 0]} scale={0.5 * entra * sale}>
      <group rotation={[0.05, rotY, 0]}>
        <mesh geometry={geo} material={matMetal} position={[0, 0, -0.08]} />
        <mesh geometry={geoIn} material={matFondo} position={[0, 0.0, 0.05]} scale={[0.82, 0.82, 1]} />
        <mesh geometry={geoCheck} position={[0, 0, 0.16]}><meshBasicMaterial color={verde} toneMapped={false} /></mesh>
        <pointLight position={[0, 0, 0.6]} intensity={4 + hechos * 4} distance={3} color="#3DDC84" />
      </group>
      {Array.from({length: 4}, (_, i) => {
        const vis = f >= pasos[i] ? spring({frame: f - pasos[i], fps: 30, config: {damping: 12, mass: 0.5}}) : 0;
        const a = f / 45 + (i / 4) * Math.PI * 2;
        return (
          <group key={i} position={[Math.cos(a) * 0.95, Math.sin(a * 1.3) * 0.2, Math.sin(a) * 0.6]} rotation={[0, a * 2, 0.4]} scale={vis}>
            <Llave mat={matOro} s={0.38} />
          </group>
        );
      })}
    </group>
  );
};

const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  camera.position.set(Math.sin(f / 150) * 0.3, Math.sin(f / 200) * 0.15, 8.2);
  camera.lookAt(0, 0.4, -6);
  const iQ = BI('quehacer');
  const verde = f >= fb(iQ) - 10;
  const fondoCol = verde ? '#04100c' : '#070a14';
  const bokehCol = (verde ? new THREE.Color('#3DDC84') : CIAN.clone().lerp(ROJO, 0.6)).multiplyScalar(0.9);
  return (
    <>
      <color attach="background" args={[fondoCol]} />
      <fog attach="fog" args={[fondoCol, 12, 34]} />
      <Estudio />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 5, 6]} intensity={1.0} />
      {BOKEH.map((b, i) => (
        <mesh key={i} position={b.p}><sphereGeometry args={[b.r, 16, 16]} /><meshBasicMaterial color={bokehCol} toneMapped={false} transparent opacity={(verde ? 0.09 : 0.16) + 0.06 * Math.sin((f + i * 23) / 30)} /></mesh>
      ))}
      <Sparkles count={60} scale={[12, 9, 8]} position={[0, 0, 1]} size={2.4} speed={0} noise={0} color={verde ? '#bff5d6' : '#cfeeff'} opacity={0.5} />
      {!verde ? <NubeRota f={f} /> : <Escudo f={f} />}
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.008} focalLength={0.02} bokehScale={2.5} />
        <Bloom intensity={0.9} luminanceThreshold={0.5} luminanceSmoothing={0.2} mipmapBlur />
        <Noise opacity={0.03} />
        <Vignette darkness={0.55} offset={0.3} />
      </EffectComposer>
    </>
  );
};

export const Atmosfera3D: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 0, 8.2], near: 0.1, far: 1000}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Mundo />
  </ThreeCanvas>
);
