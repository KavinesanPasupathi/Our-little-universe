import { useEffect, useMemo, useRef } from 'react';
import { Float, Sparkles, Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useStory } from '../store/useStory';
import { tier } from '../hooks/useDeviceTier';
import { flyTo, rig, setShot } from '../components3d/CameraRig';
import SkyDome from '../components3d/SkyDome';
import Rose from '../components3d/Rose';
import Heart from '../components3d/Heart';

function Clouds({ count = 14 }) {
  const g = useRef();
  const clusters = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + Math.random(), r = 16 + Math.random() * 22;
    return { p: [Math.sin(a) * r, -5 + Math.random() * 9, -Math.cos(a) * r - 6], s: 1.5 + Math.random() * 2.2 };
  }), [count]);
  useFrame((_, dt) => { g.current.rotation.y += dt * 0.012; });
  return (
    <group ref={g}>
      {clusters.map((c, i) => (
        <group key={i} position={c.p} scale={c.s}>
          {[[0, 0, 0, 1.4], [1.3, -0.15, 0.2, 1], [-1.3, -0.2, 0, 1.05], [0.5, 0.45, -0.2, 0.9]].map(([x, y, z, r], j) => (
            <mesh key={j} position={[x, y, z]} scale={[1.4, 0.8, 1]}><icosahedronGeometry args={[r, 1]} /><meshBasicMaterial color="#ffd3e2" transparent opacity={0.82} /></mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export default function Entrance() {
  const doors = useStory((s) => s.doorsOpen);
  const L = useRef(), R = useRef(), isl = useRef();
  useEffect(() => { // slow cinematic approach
    rig.sway = 0.15;
    setShot({ pos: [0, 5, 26], look: [0, 2.6, 0] });
    flyTo({ pos: [0, 3.4, 15], look: [0, 3, 0] }, { duration: 18, ease: 'sine.out' });
  }, []);
  useFrame(({ clock }, dt) => {
    const k = Math.min(1, dt * 2.2), a = doors ? 1.55 : 0;
    L.current.rotation.y += (a - L.current.rotation.y) * k; R.current.rotation.y += (-a - R.current.rotation.y) * k;
    isl.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.25;
  });
  const trees = [[-4.5, 1.5], [4.6, 2], [-5.2, -3.5], [5, -4], [-2.5, 4.5], [2.8, 5]];
  return (
    <>
      <color attach="background" args={['#3b1a52']} />
      <fog attach="fog" args={['#e58aa0', 40, 120]} />
      <SkyDome />
      <Stars radius={110} depth={40} count={tier.stars} factor={5} fade speed={1} />
      <ambientLight intensity={0.7} color="#ffd1e3" />
      <directionalLight position={[-10, 8, 12]} intensity={2.2} color="#ffb27a" />
      <hemisphereLight args={['#ffc4dc', '#4a2a6a', 0.6]} />
      <Clouds count={tier.low ? 10 : 16} />
      <Sparkles count={tier.sparkles * 2} scale={[34, 14, 34]} size={5} speed={0.35} color="#ffe2a6" position={[0, 3, 0]} />

      <group ref={isl}>
        {/* floating island */}
        <mesh position={[0, -0.4, 0]}><cylinderGeometry args={[7, 6.2, 0.8, 24]} /><meshStandardMaterial color="#c79ad8" flatShading /></mesh>
        <mesh position={[0, -4.2, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[6.2, 7, 9]} /><meshStandardMaterial color="#5a3a5f" flatShading /></mesh>
        <mesh position={[0, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[2.2, 9]} /><meshStandardMaterial color="#f3c9d8" /></mesh>
        {trees.map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.12, 0.16, 1, 5]} /><meshStandardMaterial color="#6b3a4a" /></mesh>
            <mesh position={[0, 1.5, 0]}><icosahedronGeometry args={[0.85, 0]} /><meshStandardMaterial color="#ff9fc0" emissive="#ff6f9f" emissiveIntensity={0.25} flatShading /></mesh>
          </group>
        ))}

        {/* the glowing gate */}
        <group position={[0, 0, -1]}>
          <mesh position={[0, 2.3, -0.5]}><planeGeometry args={[4.8, 4.8]} /><meshBasicMaterial color="#ffe0a0" toneMapped={false} /></mesh>
          {[-2.65, 2.65].map((x) => <mesh key={x} position={[x, 2.6, 0]}><cylinderGeometry args={[0.34, 0.4, 5.2, 10]} /><meshStandardMaterial color="#fbe9ef" emissive="#ffb0cc" emissiveIntensity={0.2} /></mesh>)}
          <mesh position={[0, 5.2, 0]}><torusGeometry args={[2.65, 0.3, 8, 24, Math.PI]} /><meshStandardMaterial color="#e3b963" metalness={0.8} roughness={0.3} emissive="#6a4500" emissiveIntensity={0.4} /></mesh>
          <group ref={L} position={[-2.35, 0, 0]}><mesh position={[1.17, 2.3, 0]}><boxGeometry args={[2.3, 4.6, 0.14]} /><meshStandardMaterial color="#7a1f4d" metalness={0.3} roughness={0.4} /></mesh></group>
          <group ref={R} position={[2.35, 0, 0]}><mesh position={[-1.17, 2.3, 0]}><boxGeometry args={[2.3, 4.6, 0.14]} /><meshStandardMaterial color="#7a1f4d" metalness={0.3} roughness={0.4} /></mesh></group>
          <pointLight position={[0, 3, 2.5]} color="#ffd9a0" intensity={90} distance={16} decay={2} />
          <Heart position={[0, 6.4, 0]} scale={0.9} spin={0.8} />
        </group>
      </group>

      {/* floating roses and hearts */}
      {Array.from({ length: tier.low ? 6 : 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2, r = 9 + (i % 3) * 2.5;
        return <Float key={i} speed={1.2} floatIntensity={2} rotationIntensity={1.2}><Rose position={[Math.sin(a) * r, 2 + (i % 4) * 1.4, -Math.cos(a) * r + 1]} scale={1.4} rotation={[0.4, 0, 0.3]} /></Float>;
      })}
      {[[-7, 5, 4], [8, 6.5, 2], [-9, 8, -6]].map((p, i) => <Float key={i} floatIntensity={2}><Heart position={p} scale={0.8} /></Float>)}
    </>
  );
}
