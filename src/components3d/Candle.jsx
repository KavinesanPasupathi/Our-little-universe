import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { glowTexture } from '../utils/textures';
export default function Candle({ light = false, h = 0.5, ...props }) {
  const flame = useRef(); const seed = useRef(Math.random() * 10);
  useFrame(({ clock }) => { const t = clock.elapsedTime + seed.current; flame.current.scale.set(0.8 + Math.sin(t * 9) * 0.08, 1.3 + Math.sin(t * 7) * 0.15, 0.8); });
  return (
    <group {...props}>
      <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[0.09, 0.1, h, 8]} /><meshStandardMaterial color="#fff1dd" emissive="#ffcf9a" emissiveIntensity={0.25} /></mesh>
      <mesh ref={flame} position={[0, h + 0.1, 0]}><sphereGeometry args={[0.06, 6, 6]} /><meshBasicMaterial color="#ffd27a" toneMapped={false} /></mesh>
      <sprite position={[0, h + 0.12, 0]} scale={[0.7, 0.7, 1]}><spriteMaterial map={glowTexture()} color="#ffb04a" blending={THREE.AdditiveBlending} transparent depthWrite={false} opacity={0.7} /></sprite>
      {light && <pointLight position={[0, h + 0.3, 0]} color="#ffb067" intensity={6} distance={7} decay={2} />}
    </group>
  );
}
