import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { glowTexture } from '../utils/textures';
const PALETTE = ['#ff6f9f', '#ffd27a', '#b99be0', '#ff4f7b', '#ffffff', '#ffa8c8'];
function Burst({ n, color, delay, area }) {
  const ref = useRef(); const mat = useRef();
  const st = useRef({ age: -delay, life: 2.6, init: false });
  const { pos, vel } = useMemo(() => ({ pos: new Float32Array(n * 3), vel: new Float32Array(n * 3) }), [n]);
  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05), s = st.current; s.age += dt;
    if (s.age < 0) { ref.current.visible = false; return; }
    if (!s.init || s.age > s.life) { // launch a new burst somewhere up in the sky
      const ox = (Math.random() - 0.5) * area[0], oy = 5 + Math.random() * area[1], oz = -4 - Math.random() * area[2];
      for (let i = 0; i < n; i++) {
        const th = Math.random() * 6.283, ph = Math.acos(2 * Math.random() - 1), sp = 2.5 + Math.random() * 3;
        pos.set([ox, oy, oz], i * 3); vel.set([Math.sin(ph) * Math.cos(th) * sp, Math.sin(ph) * Math.sin(th) * sp, Math.cos(ph) * sp], i * 3);
      }
      s.age = s.init ? -Math.random() * 1.2 : 0; s.init = true; ref.current.visible = s.age >= 0; return;
    }
    ref.current.visible = true;
    for (let i = 0; i < n; i++) {
      vel[i * 3 + 1] -= 2.4 * dt; pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      vel[i * 3] *= 0.985; vel[i * 3 + 2] *= 0.985;
    }
    ref.current.geometry.attributes.position.needsUpdate = true; mat.current.opacity = Math.max(0, 1 - s.age / s.life);
  });
  return (
    <points ref={ref} frustumCulled={false} visible={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" array={pos} count={n} itemSize={3} /></bufferGeometry>
      <pointsMaterial ref={mat} map={glowTexture()} color={color} size={0.5} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </points>
  );
}
export default function Fireworks({ bursts = 4, n = 100, area = [26, 8, 14] }) {
  return Array.from({ length: bursts }, (_, i) => <Burst key={i} n={n} color={PALETTE[i % PALETTE.length]} delay={i * 0.7} area={area} />);
}
