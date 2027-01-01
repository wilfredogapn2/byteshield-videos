import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, Easing, spring, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {EffectComposer, Bloom, DepthOfField, Vignette, Noise} from '@react-three/postprocessing';
import {Environment, RoundedBox, Sparkles} from '@react-three/drei';
import {fb, fp, BI} from './base';
import {texPaso, texApp} from './Texturas';

// Escena 3D (Zapier, 1 ene 2027), luz HDRI real de Poly Haven:
//  · «¿Qué vio?»: una automatización de 3 pasos (bloques de cristal unidos por tubos de luz). Al decir «las claves que los clientes
//    escribieron a mano», aparecen LLAVES DORADAS a la vista dentro de los pasos de webhook y de código (el «wow»).
//  · «Peligro» (si no llega el clip 2 de Gemini, la escena sigue): la caja fuerte de Zapier (verde, cerrada) queda a un lado; las llaves
//    salen volando de los pasos hacia las aplicaciones conectadas, que se abren en rojo; al final la caja fuerte se ilumina en verde.
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const EIO = Easing.bezier(0.65, 0, 0.35, 1);

const Llave: React.FC<{brillo: number; rojo?: number}> = ({brillo, rojo = 0}) => {
  const oro = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#f2c14e', metalness: 1, roughness: 0.22, clearcoat: 0.6}), []);
  oro.emissive = new THREE.Color('#ff9d00').lerp(new THREE.Color('#ff3b30'), rojo);
  oro.emissiveIntensity = brillo;
  return (
    <group>
      <mesh material={oro} position={[0, 0.34, 0]}><torusGeometry args={[0.2, 0.065, 20, 40]} /></mesh>
      <mesh material={oro} position={[0, -0.12, 0]}><cylinderGeometry args={[0.045, 0.045, 0.72, 20]} /></mesh>
      <mesh material={oro} position={[0.08, -0.36, 0]}><boxGeometry args={[0.13, 0.07, 0.07]} /></mesh>
      <mesh material={oro} position={[0.06, -0.24, 0]}><boxGeometry args={[0.09, 0.06, 0.07]} /></mesh>
    </group>
  );
};

const PASOS = [
  {t: 'Disparador', s: 'nuevo_pedido()', c: '#3b82f6', pos: [-1.3, 2.3, 0] as const, llave: false},
  {t: 'Webhook', s: 'Bearer sk_••••••', c: '#ff6b2b', pos: [1.2, 0.9, 0.2] as const, llave: true},
  {t: 'Código', s: 'api_key = "••••"', c: '#8b5cf6', pos: [-1.0, -0.6, 0.1] as const, llave: true},
];
const APPS: [string, string, [number, number, number]][] = [
  ['correo', 'Correo', [-1.7, 4.0, -0.6]], ['pago', 'Pagos', [1.8, 3.8, -0.6]], ['empresa', 'Tienda', [2.0, -2.2, -0.4]], ['persona', 'Clientes', [-2.0, -2.5, -0.4]],
];

const Zap: React.FC<{f: number}> = ({f}) => {
  const b = BI('roba');
  const p = BI('peligro');
  const t0 = fb(b);
  const tLlaves = fp(b, 'claves') - 6;
  const tGrave = fp(b, 'grave') - 6;
  const tSalen = fp(p, 'cada') - 8;
  const tCaja = fp(p, 'conexiones') - 6;
  const {camera} = useThree();
  const texs = useMemo(() => PASOS.map((s, i) => texPaso(i + 1, s.t, s.s, s.c)), []);
  const apps = useMemo(() => APPS.map(([t, e]) => texApp(t, e)), []);
  const vidrio = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#cfe8ff', transmission: 0.9, thickness: 0.3, roughness: 0.05, ior: 1.4, clearcoat: 1, transparent: true, opacity: 0.6}), []);
  const t = (f - t0) / 30;
  const acerca = interpolate(f, [tGrave, tGrave + 40], [0, 1], {...cl, easing: EIO}) * (1 - interpolate(f, [tSalen - 20, tSalen + 20], [0, 1], {...cl, easing: EIO}));
  const lejos = new THREE.Vector3(Math.sin(t * 0.13) * 2.4, 0.7 + Math.sin(t * 0.21) * 0.3, 15.5);
  const cerca = new THREE.Vector3(1.9, 1.0, 8.2);
  camera.position.copy(lejos.lerp(cerca, acerca));
  camera.lookAt(new THREE.Vector3(0, 0.5, 0).lerp(new THREE.Vector3(1.1, 0.8, 0), acerca));
  // pulso de luz por los tubos
  const pulso = ((f - t0) % 45) / 45;
  const salen = interpolate(f, [tSalen, tSalen + 30], [0, 1], {...cl, easing: Easing.bezier(0.16, 1, 0.3, 1)});
  const caja = interpolate(f, [tCaja, tCaja + 14], [0, 1], cl);
  const tubos = [[PASOS[0].pos, PASOS[1].pos], [PASOS[1].pos, PASOS[2].pos]] as const;
  return (
    <group>
      {tubos.map(([a, c], i) => {
        const va = new THREE.Vector3(...a), vc = new THREE.Vector3(...c);
        const mid = va.clone().add(vc).multiplyScalar(0.5);
        const len = va.distanceTo(vc);
        const dir = vc.clone().sub(va).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        const pp = va.clone().lerp(vc, (pulso + i * 0.5) % 1);
        return (
          <group key={i}>
            <mesh position={mid} quaternion={q}><cylinderGeometry args={[0.06, 0.06, len, 16]} /><meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.8} transparent opacity={0.7} /></mesh>
            <mesh position={pp}><sphereGeometry args={[0.11, 16, 16]} /><meshBasicMaterial color="#e0f7ff" toneMapped={false} /></mesh>
          </group>
        );
      })}
      {PASOS.map((s, i) => {
        const en = t0 + i * 8;
        const pop = f < en ? 0 : spring({frame: f - en, fps: 30, config: {damping: 14, mass: 0.7}});
        const kIn = s.llave ? spring({frame: Math.max(0, f - tLlaves - (i - 1) * 6), fps: 30, config: {damping: 11, mass: 0.6}}) * (f >= tLlaves ? 1 : 0) : 0;
        const kFly = s.llave ? salen : 0;
        const app = APPS[i === 1 ? 1 : 0][2];
        const dest = new THREE.Vector3(...app).sub(new THREE.Vector3(...s.pos));
        return (
          <group key={i} position={s.pos as unknown as THREE.Vector3Tuple} scale={0.6 + pop * 0.4} rotation={[0, Math.sin(t * 0.3 + i) * 0.12, 0]}>
            <RoundedBox args={[2.3, 1.45, 0.7]} radius={0.12} smoothness={4} material={vidrio} />
            <mesh position={[0, 0.0, 0.02]}><planeGeometry args={[2.0, 1.17]} /><meshStandardMaterial map={texs[i]} roughness={0.5} emissive="#ffffff" emissiveMap={texs[i]} emissiveIntensity={0.2} /></mesh>
            {s.llave && kIn > 0 && (
              <group position={[0.75 + dest.x * kFly, 0.15 + dest.y * kFly, 0.55 + dest.z * kFly]} rotation={[0.3, (f - tLlaves) / 18, 0.5]} scale={0.9 * kIn * (1 - kFly * 0.3)}>
                <Llave brillo={0.35 + Math.sin((f - tLlaves) / 6) * 0.15 + kFly * 0.6} rojo={kFly} />
              </group>
            )}
          </group>
        );
      })}
      {/* aplicaciones conectadas (aparecen con el peligro) */}
      {APPS.map(([, , pos], i) => {
        const en = fp(p, 'cada') - 14 + i * 4;
        if (f < en) return null;
        const pop = spring({frame: f - en, fps: 30, config: {damping: 14}});
        const abierta = interpolate(f, [tSalen + 18 + i * 5, tSalen + 30 + i * 5], [0, 1], cl);
        return (
          <group key={i} position={pos} scale={pop * 0.9}>
            <mesh position={[0, 0, -0.02]}><planeGeometry args={[1.3, 1.3]} /><meshBasicMaterial color={new THREE.Color('#1b2a44').lerp(new THREE.Color('#ff3b30'), abierta)} toneMapped={false} /></mesh>
            <group position={[-0.6, 0, 0]} rotation={[0, -abierta * 1.2, 0]}>
              <mesh position={[0.6, 0, 0]}><planeGeometry args={[1.2, 1.2]} /><meshStandardMaterial map={apps[i]} roughness={0.5} side={THREE.DoubleSide} /></mesh>
            </group>
          </group>
        );
      })}
      {/* caja fuerte de Zapier (conexiones normales): queda cerrada, en verde al final */}
      {f >= tSalen - 20 && (
        <group position={[0.1, -3.2, 0.6]} scale={spring({frame: f - (tSalen - 20), fps: 30, config: {damping: 16}}) * 0.9}>
          <RoundedBox args={[2.0, 1.5, 1.4]} radius={0.1}><meshPhysicalMaterial color="#5b6678" metalness={0.95} roughness={0.3} clearcoat={0.7} /></RoundedBox>
          <mesh position={[0, 0, 0.71]}><circleGeometry args={[0.38, 48]} /><meshStandardMaterial color="#d5dbe5" metalness={1} roughness={0.2} emissive="#34C759" emissiveIntensity={caja * 1.8} /></mesh>
          <mesh position={[0, 0, 0.73]}><torusGeometry args={[0.28, 0.04, 12, 40]} /><meshStandardMaterial color="#e9fff1" emissive="#34C759" emissiveIntensity={0.4 + caja * 2} /></mesh>
          <pointLight position={[0, 0, 1.6]} intensity={caja * 10} distance={4} color="#34C759" />
        </group>
      )}
      <pointLight position={[1.5, 1.2, 2.5]} intensity={(f >= tLlaves ? 8 : 0) + salen * 6} distance={7} color={salen > 0.2 ? '#ff3b30' : '#ffb347'} />
    </group>
  );
};

const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <color attach="background" args={['#05070d']} />
      <fog attach="fog" args={['#05070d', 12, 28]} />
      <Environment files={staticFile('hdri/studio_small_09_1k.hdr')} environmentIntensity={0.75} />
      <ambientLight intensity={0.08} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4.3, 0]}><planeGeometry args={[60, 60]} /><meshPhysicalMaterial color="#080a11" roughness={0.2} metalness={0.6} clearcoat={1} /></mesh>
      <Zap f={f} />
      <Sparkles count={60} scale={[12, 10, 8]} position={[0, 0.5, -1]} size={2} speed={0} noise={0} color="#bfe3ff" opacity={0.3} />
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.015} focalLength={0.05} bokehScale={2.2} />
        <Bloom intensity={0.8} luminanceThreshold={0.6} luminanceSmoothing={0.2} mipmapBlur />
        <Noise opacity={0.035} />
        <Vignette darkness={0.65} offset={0.3} />
      </EffectComposer>
    </>
  );
};

export const Atmosfera3D: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 1, 11.5], near: 0.1, far: 1000}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Mundo />
  </ThreeCanvas>
);
