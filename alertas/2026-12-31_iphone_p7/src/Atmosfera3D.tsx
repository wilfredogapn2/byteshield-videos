import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate, random, Easing, spring} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {EffectComposer, Bloom, DepthOfField, Vignette, Noise} from '@react-three/postprocessing';
import {Sparkles, Environment, Lightformer, RoundedBox} from '@react-three/drei';
import {fb, fp, BI} from './base';
import {texWeb, pixelesLogo} from './Texturas';

// Escenas 3D (P7, 31 dic):
//  · «¿Cómo entra?»: un iPhone real en el centro y, detrás, decenas de webs falsas de series y libros que van apareciendo;
//    al decir «basta con entrar», un rayo rojo de una web al móvil y su pantalla se tiñe de rojo.
//  · «Logos»: tres logos hechos de píxeles 3D (Nike, Facebook, Telegram); la cámara entra en el de Telegram, algunos píxeles se
//    encienden en rojo, se despegan y salen volando: ahí iba escondida la dirección del servidor (único «wow»).
const ROJO = new THREE.Color('#FF3B30');
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const CARTAS = Array.from({length: 44}, (_, i) => ({
  p: [(random(`cx${i}`) - 0.5) * 11, (random(`cy${i}`) - 0.5) * 9 + 0.6, -3 - random(`cz${i}`) * 9] as [number, number, number],
  r: (random(`cr${i}`) - 0.5) * 0.5,
}));

const Estudio: React.FC = () => (
  <Environment resolution={256} frames={1}>
    <Lightformer intensity={2.4} position={[0, 5, 3]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
    <Lightformer intensity={1.4} color="#ff7aa8" position={[-5, 1, 2]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
    <Lightformer intensity={1.2} color="#7fb7ff" position={[5, 0, 2]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
  </Environment>
);

const Webs: React.FC<{f: number}> = ({f}) => {
  const iC = BI('como');
  const c0 = fb(iC);
  const tAnun = fp(iC, 'anuncios') - 6;
  const t107 = fp(iC, '107') - 8;
  const tEntrar = fp(iC, 'entrar') - 6;
  const texs = useMemo(() => [0, 1, 2, 3].map((k) => texWeb(k)), []);
  const mats = useMemo(() => texs.map((t) => new THREE.MeshBasicMaterial({map: t, toneMapped: false})), [texs]);
  const matCuerpo = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#1a1b20', metalness: 0.8, roughness: 0.22, clearcoat: 1}), []);
  const ent = f < c0 - 6 ? 0 : spring({frame: f - (c0 - 6), fps: 30, config: {damping: 15, mass: 0.9}});
  const rojo = interpolate(f, [tEntrar + 10, tEntrar + 20], [0, 1], cl);
  const rayo = interpolate(f, [tEntrar, tEntrar + 12], [0, 1], cl);
  return (
    <group>
      {CARTAS.map((cc, i) => {
        const nace = i < 8 ? c0 + 10 + i * 6 : i < 20 ? tAnun + (i - 8) * 3 : t107 + (i - 20) * 1.5;
        const s = f < nace ? 0 : spring({frame: f - nace, fps: 30, config: {damping: 14, mass: 0.6}});
        if (s <= 0) return null;
        const flota = Math.sin((f + i * 17) / 40) * 0.12;
        return (
          <mesh key={i} material={mats[i % 4]} position={[cc.p[0], cc.p[1] + flota, cc.p[2]]} rotation={[0, cc.r, 0]} scale={s}>
            <planeGeometry args={[1.0, 1.75]} />
          </mesh>
        );
      })}
      <group position={[0, 0.5, 1.2]} scale={ent} rotation={[0.08, -0.35 + Math.sin(f / 60) * 0.25 + (1 - ent) * 2, 0.03]}>
        <RoundedBox args={[1.6, 3.2, 0.13]} radius={0.17} smoothness={4} material={matCuerpo} />
        <mesh position={[0, 0, 0.067]} material={mats[0]}><planeGeometry args={[1.47, 3.0]} /></mesh>
        {rojo > 0 && <mesh position={[0, 0, 0.07]}><planeGeometry args={[1.47, 3.0]} /><meshBasicMaterial color={ROJO.clone().multiplyScalar(1.3)} toneMapped={false} transparent opacity={rojo * (0.55 + 0.15 * Math.sin(f / 3))} /></mesh>}
      </group>
      {rayo > 0 && rayo < 1.01 && f < tEntrar + 40 && (
        <mesh position={[1.6 - rayo * 0.8, 1.6 - rayo * 0.5, -1.5 + rayo * 1.3]} rotation={[0, 0, 0.6]}>
          <cylinderGeometry args={[0.04, 0.04, 3.4 * rayo, 8]} />
          <meshBasicMaterial color={ROJO.clone().multiplyScalar(3)} toneMapped={false} />
        </mesh>
      )}
      <pointLight position={[0, 0.5, 2.5]} intensity={rojo * 25} distance={8} color="#FF3B30" />
    </group>
  );
};

const Logos: React.FC<{f: number}> = ({f}) => {
  const iL = BI('logos');
  const l0 = fb(iL);
  const tPix = fp(iL, 'píxeles') - 10;
  const tAnt = fp(iL, 'antiguos') - 10;
  const logos = useMemo(() => (['nike', 'facebook', 'telegram'] as const).map((k) => pixelesLogo(k, 30)), []);
  const geo = useMemo(() => new THREE.BoxGeometry(0.9, 0.9, 0.9), []);
  const mallas = useMemo(() => logos.map((lg) => {
    const m = new THREE.InstancedMesh(geo, new THREE.MeshPhysicalMaterial({color: lg.color === '#111111' ? '#e8e8e8' : lg.color, roughness: 0.3, metalness: 0.2, clearcoat: 1}), lg.pts.length);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m;
  }), [logos, geo]);
  const rojos = useMemo(() => {
    const pts = logos[2].pts; const set = new Set<number>();
    for (let k = 0; set.size < 26 && k < 400; k++) set.add(Math.floor(random(`r${k}`) * pts.length));
    return set;
  }, [logos]);
  const matRojo = useMemo(() => new THREE.MeshBasicMaterial({color: ROJO.clone().multiplyScalar(2.5), toneMapped: false}), []);
  const mallaRoja = useMemo(() => new THREE.InstancedMesh(geo, matRojo, 26), [geo, matRojo]);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const SS = [0.045, 0.045, 0.11];
  const POS: [number, number][] = [[-1.15, 3.0], [1.15, 3.0], [0, 0.1]];
  logos.forEach((lg, li) => {
    lg.pts.forEach(([x, y], k) => {
      const nace = l0 - 6 + li * 8 + ((x + y + 40) % 12);
      const s = f < nace ? 0 : Math.min(1, (f - nace) / 10);
      const esRojo = li === 2 && rojos.has(k);
      tmp.position.set(POS[li][0] + x * SS[li], POS[li][1] + y * SS[li], 0); tmp.scale.setScalar(esRojo && f >= tPix ? 0.0001 : s * SS[li]); tmp.rotation.set(0, 0, 0); tmp.updateMatrix();
      mallas[li].setMatrixAt(k, tmp.matrix);
    });
    mallas[li].instanceMatrix.needsUpdate = true;
  });
  let j = 0;
  logos[2].pts.forEach(([x, y], k) => {
    if (!rojos.has(k)) return;
    const v = Math.max(0, (f - tPix - j * 1.5) / 60);
    const e = 1 - Math.pow(1 - Math.min(1, v), 2);
    const S = SS[2];
    tmp.position.set(x * S + e * (2 + (j % 5) * 0.6), 0.1 + y * S + e * ((j % 7) - 3) * 0.4, e * (2 + (j % 4)));
    tmp.rotation.set(e * j, e * j * 0.7, 0);
    tmp.scale.setScalar(f < tPix ? 0.0001 : S * (1 + Math.sin(f / 4 + j) * 0.15));
    tmp.updateMatrix(); mallaRoja.setMatrixAt(j, tmp.matrix); j++;
  });
  mallaRoja.instanceMatrix.needsUpdate = true;
  const {camera} = useThree();
  const zoom = interpolate(f, [l0 + 30, tPix], [0, 1], {...cl, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const vuelve = interpolate(f, [tAnt, tAnt + 30], [0, 1], {...cl, easing: Easing.bezier(0.65, 0, 0.35, 1)});
  const z = 11.5 - zoom * 6.5 + vuelve * 5;
  camera.position.set(Math.sin(f / 70) * 0.3, 0.9 - zoom * 0.8 + vuelve * 0.6 + Math.sin(f / 90) * 0.1, z);
  camera.lookAt(0, 0.6 - zoom * 0.5 + vuelve * 0.4, 0);
  return (
    <group>
      {mallas.map((m, i) => <primitive key={i} object={m} />)}
      <primitive object={mallaRoja} />
      <pointLight position={[0, 0.1, 2]} intensity={f >= tPix ? 20 : 0} distance={6} color="#FF3B30" />
    </group>
  );
};

const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const {camera} = useThree();
  const enLogos = f >= fb(BI('logos')) - 20;
  if (!enLogos) {
    camera.position.set(Math.sin(f / 90) * 0.4, 0.4 + Math.sin(f / 120) * 0.12, 8.5);
    camera.lookAt(0, -0.4, 0);
  }
  return (
    <>
      <color attach="background" args={['#07060c']} />
      <fog attach="fog" args={['#07060c', 12, 32]} />
      <Estudio />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 5, 6]} intensity={1.1} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, 0]}><planeGeometry args={[60, 60]} /><meshPhysicalMaterial color="#08070e" roughness={0.2} metalness={0.5} clearcoat={1} /></mesh>
      {enLogos ? <Logos f={f} /> : <Webs f={f} />}
      <Sparkles count={60} scale={[14, 9, 10]} position={[0, 0.5, 0]} size={2.2} speed={0} noise={0} color="#ffd6e4" opacity={0.45} />
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.01} focalLength={0.03} bokehScale={2.5} />
        <Bloom intensity={1.0} luminanceThreshold={0.55} luminanceSmoothing={0.2} mipmapBlur />
        <Noise opacity={0.03} />
        <Vignette darkness={0.6} offset={0.3} />
      </EffectComposer>
    </>
  );
};

export const Atmosfera3D: React.FC = () => (
  <ThreeCanvas width={1080} height={1920} camera={{fov: 38, position: [0, 0, 8.5], near: 0.1, far: 1000}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
    <Mundo />
  </ThreeCanvas>
);
