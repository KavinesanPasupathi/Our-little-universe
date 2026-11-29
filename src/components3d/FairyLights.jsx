import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { glowTexture } from '../utils/textures';
// Swags of twinkling lights hung around a circular room, drawn as one Points object.
export default function FairyLights({ radius = 10.8, swags = 6, perSwag = 16, height = 7.6, sag = 1.4 }) {
  const mat = useRef();
  const positions = useMemo(() => {
    const p = [];
    for (let k = 0; k < swags; k++) for (let i = 0; i < perSwag; i++) {
      const u = i / (perSwag - 1), a = ((k + u) / swags) * Math.PI * 2;
      p.push(Math.sin(a) * radius, height - Math.sin(u * Math.PI) * sag, -Math.cos(a) * radius);
    }
    return new Float32Array(p);
  }, []);
  useFrame(({ clock }) => { mat.current.opacity = 0.75 + Math.sin(clock.elapsedTime * 3) * 0.25; });
  return (
    <points frustumCulled={false}>
      <bufferGeometry><bufferAttribute attach="attributes-position" array={positions} count={positions.length / 3} itemSize={3} /></bufferGeometry>
      <pointsMaterial ref={mat} map={glowTexture()} color="#ffd98a" size={0.55} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
    </points>
  );
}
