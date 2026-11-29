import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { glowTexture } from '../utils/textures';
// Thousands of glowing particles that burst out of the centre and settle into a heart.
export default function HeartBurst({ count = 1500, size = 6, ...props }) {
  const g = useRef(); const t0 = useRef(null);
  const positions = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = Math.random() * Math.PI * 2, k = Math.sqrt(Math.random()) * 0.2 + 0.8 * (Math.random() < 0.6 ? 1 : Math.random());
      // The standard parametric heart equation points down with Three.js's
      // positive-up Y axis, so invert its Y coordinate to keep the tip below.
      const x = 16 * Math.pow(Math.sin(t), 3), y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      a.set([(x / 17) * size * k, (y / 17) * size * k, (Math.random() - 0.5) * 1.6], i * 3);
    }
    return a;
  }, [count, size]);
  useFrame(({ clock }) => {
    if (t0.current === null) t0.current = clock.elapsedTime;
    const t = clock.elapsedTime - t0.current, p = Math.min(t / 2.4, 1), e = 1 - Math.pow(1 - p, 3);
    g.current.scale.setScalar(0.02 + e * (1 + Math.sin(t * 3) * 0.03 * p));
    g.current.rotation.y = Math.sin(t * 0.5) * 0.5;
  });
  return (
    <points ref={g} frustumCulled={false} {...props}>
      <bufferGeometry><bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} /></bufferGeometry>
      <pointsMaterial map={glowTexture()} color="#ff5c8a" size={0.28} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </points>
  );
}
