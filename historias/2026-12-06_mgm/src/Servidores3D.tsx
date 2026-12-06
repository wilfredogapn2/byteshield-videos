import React, {useMemo} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {useCurrentFrame, interpolate} from 'remotion';
import * as THREE from 'three';

// 10 x 10 servidores (racks) que se van "cifrando": de cian a rojo, en oleada desde el centro.
const N = 10;
const Racks: React.FC<{inicio: number}> = ({inicio}) => {
  const f = useCurrentFrame();
  const items = useMemo(() => {
    const arr: {x: number; z: number; d: number; h: number}[] = [];
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const x = (i - (N - 1) / 2) * 1.25;
        const z = (j - (N - 1) / 2) * 1.25;
        const d = Math.sqrt(x * x + z * z) + ((i * 7 + j * 13) % 5) * 0.35;
        arr.push({x, z, d, h: 1.6 + ((i * 3 + j * 5) % 4) * 0.25});
      }
    return arr;
  }, []);
  const cian = new THREE.Color('#22D3EE');
  const rojo = new THREE.Color('#FF2E44');
  return (
    <group rotation={[0, interpolate(f, [inicio - 60, inicio + 200], [-0.5, 0.35]), 0]}>
      {items.map((it, k) => {
        const t = interpolate(f, [inicio + it.d * 6, inicio + it.d * 6 + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const col = cian.clone().lerp(rojo, t);
        const pulse = t > 0.99 ? 0.8 + 0.4 * Math.abs(Math.sin((f + k * 3) / 6)) : 1;
        return (
          <group key={k} position={[it.x, it.h / 2, it.z]}>
            <mesh>
              <boxGeometry args={[0.9, it.h, 0.9]} />
              <meshStandardMaterial color="#0c1222" metalness={0.6} roughness={0.35} />
            </mesh>
            {/* frontal luminoso */}
            {[0.25, 0, -0.25].map((dy, q) => (
              <mesh key={q} position={[0, dy * it.h, 0.46]}>
                <planeGeometry args={[0.7, 0.07]} />
                <meshBasicMaterial color={col} toneMapped={false} transparent opacity={0.95 * pulse} />
              </mesh>
            ))}
            <mesh position={[0, it.h / 2 + 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.9, 0.9]} />
              <meshBasicMaterial color={col} toneMapped={false} transparent opacity={0.25 * pulse} blending={THREE.AdditiveBlending} />
            </mesh>
          </group>
        );
      })}
      {/* suelo con reflejo tenue */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[9, 64]} />
        <meshStandardMaterial color="#05070f" transparent opacity={0.6} metalness={0.8} roughness={0.5} />
      </mesh>
    </group>
  );
};

export const Servidores3D: React.FC<{inicio: number}> = ({inicio}) => {
  const f = useCurrentFrame();
  const camY = 12;
  return (
    <ThreeCanvas width={1080} height={760} gl={{alpha: true, antialias: true}} style={{background: 'transparent'}} camera={{position: [0, camY, 20], fov: 38}} onCreated={({camera}) => camera.lookAt(0, 0.5, 0)}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 6]} intensity={1.2} />
      <pointLight position={[0, 4, 0]} intensity={30} color="#FF2E44" distance={14} />
      <pointLight position={[-6, 3, 6]} intensity={20} color="#22D3EE" distance={14} />
      <Racks inicio={inicio} />
    </ThreeCanvas>
  );
};
