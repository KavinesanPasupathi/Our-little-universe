import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
let geo;
export function heartGeometry() {
  if (!geo) {
    const s = new THREE.Shape();
    s.moveTo(0.25, 0.25); s.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0); s.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
    s.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95); s.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
    s.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0); s.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
    geo = new THREE.ExtrudeGeometry(s, { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.08, bevelSegments: 2, curveSegments: 10 });
    geo.center();
    // The path above follows Three.js's Shape example, whose point faces +Y.
    // Turn the geometry so the point faces down and the lobes sit above it.
    geo.rotateZ(Math.PI);
  }
  return geo;
}
// Extruded 3D heart. spin = radians/sec, pulse = heartbeat amount
export default function Heart({ color = '#ff3d6e', emissive = '#ff1e56', glow = 0.6, spin = 0.6, pulse = 0, scale = 1, ...props }) {
  const g = useRef(); const geometry = useMemo(heartGeometry, []);
  useFrame(({ clock }, dt) => {
    g.current.rotation.y += spin * dt;
    if (pulse) g.current.scale.setScalar(scale * (1 + Math.pow(Math.max(0, Math.sin(clock.elapsedTime * 3)), 6) * pulse));
  });
  return (
    <group ref={g} scale={scale} {...props}>
      <mesh geometry={geometry}><meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={glow} roughness={0.35} metalness={0.15} /></mesh>
    </group>
  );
}
