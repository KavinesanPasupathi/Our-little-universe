import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
// Instanced falling rose petals / confetti: one draw call, cheap on phones.
export default function Falling({ count = 60, area = [10, 8, 10], center = [0, 0, 0], kind = 'petal', colors = ['#ff7aa8', '#ff4f7b', '#ffc2d6'], speed = 1, size = 1 }) {
  const ref = useRef(); const dummy = useMemo(() => new THREE.Object3D(), []);
  const data = useMemo(() => Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * area[0], y: Math.random() * area[1], z: (Math.random() - 0.5) * area[2],
    sp: (0.35 + Math.random() * 0.6) * speed, ph: Math.random() * 6.28, s: (0.6 + Math.random() * 0.7) * size })), [count]);
  useEffect(() => { data.forEach((_, i) => ref.current.setColorAt(i, new THREE.Color(colors[i % colors.length]))); ref.current.instanceColor.needsUpdate = true; }, []);
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    data.forEach((p, i) => {
      p.y -= p.sp * Math.min(dt, 0.05); if (p.y < 0) p.y += area[1];
      dummy.position.set(center[0] + p.x + Math.sin(t * 0.6 + p.ph) * 0.6, center[1] + p.y, center[2] + p.z + Math.cos(t * 0.5 + p.ph) * 0.4);
      dummy.rotation.set(t * p.sp + p.ph, t * 0.8 + p.ph, 0);
      kind === 'petal' ? dummy.scale.set(p.s * 0.7, p.s, p.s) : dummy.scale.setScalar(p.s);
      dummy.updateMatrix(); ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, count]} frustumCulled={false}>
      {kind === 'petal' ? <circleGeometry args={[0.12, 6]} /> : <planeGeometry args={[0.1, 0.18]} />}
      <meshBasicMaterial side={THREE.DoubleSide} toneMapped={false} />
    </instancedMesh>
  );
}
