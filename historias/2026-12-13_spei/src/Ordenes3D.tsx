import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate} from 'remotion';
import * as THREE from 'three';

// Órdenes falsas (rojas) que salen de la entidad, pasan por la firma (se vuelven "válidas"),
// cruzan el anillo del SPEI y se reparten en cuentas reales.
const CUENTAS = 7;
const Escena: React.FC<{inicio: number}> = ({inicio}) => {
  const f = useCurrentFrame();
  const t = f - inicio;
  const curva = useMemo(() => {
    const arr: THREE.CatmullRomCurve3[] = [];
    for (let k = 0; k < CUENTAS; k++) {
      const y = (k - (CUENTAS - 1) / 2) * 0.95;
      arr.push(new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6.2, 0, 0), new THREE.Vector3(-3.4, 0, 0), new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(2.4, y * 0.6, 0.3), new THREE.Vector3(5.6, y, 0),
      ]));
    }
    return arr;
  }, []);
  const ordenes = Array.from({length: 26}, (_, k) => k);
  const rojo = new THREE.Color('#FF3B4E'), verde = new THREE.Color('#2BD67B'), oro = new THREE.Color('#F2C14E');
  return (
    <group rotation={[0.18, interpolate(t, [-40, 200], [-0.35, 0.25]), 0]}>
      {/* entidad */}
      <mesh position={[-6.2, 0, 0]}>
        <boxGeometry args={[1.3, 1.6, 1.3]} />
        <meshStandardMaterial color="#14213b" metalness={0.5} roughness={0.35} emissive="#0b1630" />
      </mesh>
      <mesh position={[-6.2, 0, 0.66]}>
        <planeGeometry args={[1.0, 0.12]} />
        <meshBasicMaterial color={rojo} toneMapped={false} />
      </mesh>
      {/* anillo de firma */}
      <mesh position={[-3.4, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.85, 0.06, 16, 64]} />
        <meshBasicMaterial color={verde} toneMapped={false} />
      </mesh>
      {/* SPEI */}
      <mesh rotation={[0, Math.PI / 2, t * 0.02]}>
        <torusGeometry args={[1.5, 0.14, 24, 96]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.2} toneMapped={false} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <ringGeometry args={[0, 1.36, 64]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.12} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
      </mesh>
      {/* cuentas destino (reales) */}
      {curva.map((c, k) => {
        const p = c.getPoint(1);
        const llegadas = ordenes.filter((o) => o % CUENTAS === k && t - o * 6 > 75).length;
        return (
          <group key={k} position={[p.x, p.y, p.z]}>
            <mesh>
              <sphereGeometry args={[0.28 + 0.05 * Math.min(4, llegadas), 24, 24]} />
              <meshStandardMaterial color={oro} emissive={oro} emissiveIntensity={0.35 + 0.25 * Math.min(4, llegadas)} toneMapped={false} />
            </mesh>
          </group>
        );
      })}
      {/* órdenes en vuelo */}
      {ordenes.map((o) => {
        const u = (t - o * 6) / 75;
        if (u < 0 || u > 1) return null;
        const c = curva[o % CUENTAS];
        const pos = c.getPoint(u);
        const firmada = u > 0.25;
        const col = firmada ? verde : rojo;
        return (
          <group key={o} position={[pos.x, pos.y, pos.z]}>
            <mesh>
              <boxGeometry args={[0.42, 0.26, 0.04]} />
              <meshBasicMaterial color={col} toneMapped={false} />
            </mesh>
            <mesh>
              <planeGeometry args={[1.0, 0.7]} />
              <meshBasicMaterial color={col} transparent opacity={0.22} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const Ordenes3D: React.FC<{inicio: number}> = ({inicio}) => (
  <ThreeCanvas width={1080} height={620} gl={{alpha: true, antialias: true}} style={{background: 'transparent'}} camera={{position: [0, 1.0, 8.2], fov: 50}}>
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 6, 8]} intensity={1.2} />
    <pointLight position={[0, 2, 3]} intensity={25} color="#22D3EE" distance={12} />
    <Escena inicio={inicio} />
  </ThreeCanvas>
);
