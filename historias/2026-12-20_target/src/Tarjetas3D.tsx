import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate} from 'remotion';
import * as THREE from 'three';

// Remolino de tarjetas que suben en espiral, se vuelven rojas y son absorbidas hacia arriba (exfiltración).
const N = 90;
const Remolino: React.FC<{inicio: number}> = ({inicio}) => {
  const f = useCurrentFrame();
  const t = f - inicio;
  const cartas = useMemo(() => Array.from({length: N}, (_, k) => ({
    fase: (k / N) * Math.PI * 2 * 5,
    retraso: k * 2.2,
    r0: 2.6 + ((k * 37) % 10) / 10,
    giro: ((k * 13) % 7) / 7,
  })), []);
  const azul = new THREE.Color('#2b6fd6'), rojo = new THREE.Color('#E8333F'), oro = new THREE.Color('#F4C152');
  return (
    <group rotation={[0.12, 0, 0]}>
      {cartas.map((c, k) => {
        const u = (t - c.retraso) / 110; // 0..1 subida
        if (u < 0) return null;
        const uu = Math.min(u, 1.2);
        const ang = c.fase + uu * 9;
        const r = c.r0 * (1 - 0.82 * Math.min(1, uu));
        const y = -3.2 + uu * 6.4;
        const col = azul.clone().lerp(rojo, Math.min(1, Math.max(0, (uu - 0.25) * 2.2)));
        const op = uu > 1 ? Math.max(0, 1 - (uu - 1) * 5) : 1;
        return (
          <group key={k} position={[Math.cos(ang) * r, y, Math.sin(ang) * r]} rotation={[0.4 + c.giro, -ang, 0.3]}>
            <mesh>
              <boxGeometry args={[0.86, 0.54, 0.02]} />
              <meshStandardMaterial color={col} emissive={col} emissiveIntensity={0.55} metalness={0.4} roughness={0.35} transparent opacity={op} toneMapped={false} />
            </mesh>
            <mesh position={[-0.22, 0.04, 0.012]}>
              <planeGeometry args={[0.16, 0.12]} />
              <meshStandardMaterial color={oro} metalness={0.9} roughness={0.25} transparent opacity={op} />
            </mesh>
          </group>
        );
      })}
      {/* punto de fuga (servidor de los atacantes) */}
      <mesh position={[0, 3.4, 0]}>
        <sphereGeometry args={[0.32 + 0.06 * Math.sin(t / 5), 32, 32]} />
        <meshBasicMaterial color={rojo} toneMapped={false} />
      </mesh>
      <mesh position={[0, 3.4, 0]}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color={rojo} transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
};

export const Tarjetas3D: React.FC<{inicio: number}> = ({inicio}) => (
  <ThreeCanvas width={1080} height={700} gl={{alpha: true, antialias: true}} style={{background: 'transparent'}} camera={{position: [0, 0.4, 9.5], fov: 50}}>
    <ambientLight intensity={0.5} />
    <directionalLight position={[3, 5, 6]} intensity={1.4} />
    <pointLight position={[0, 3.4, 0]} intensity={30} color="#E8333F" distance={10} />
    <pointLight position={[-4, -2, 4]} intensity={15} color="#2b6fd6" distance={12} />
    <Remolino inicio={inicio} />
  </ThreeCanvas>
);
