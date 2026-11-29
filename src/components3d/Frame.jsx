import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useCanvasTexture } from '../utils/useCanvasTexture';
import { glowTexture } from '../utils/textures';
// A clickable golden picture frame (or, with card=true, a floating glowing card).
// `factory` is an (async) function returning the <canvas> to display.
export default function Frame({ position, rotation = [0, 0, 0], size = [2, 2.6], factory, deps, onSelect, disabled, card = false }) {
  const [w, h] = size; const g = useRef(); const [hover, setHover] = useState(false);
  const tex = useCanvasTexture(factory, deps, card ? 0 : w / h);
  useFrame((_, dt) => { const s = g.current.scale.x, t = hover ? 1.05 : 1; g.current.scale.setScalar(s + (t - s) * Math.min(1, dt * 8)); });
  return (
    <group ref={g} position={position} rotation={rotation}
      onClick={(e) => { e.stopPropagation(); if (!disabled) onSelect?.(); }}
      onPointerOver={(e) => { e.stopPropagation(); if (!disabled) { setHover(true); document.body.style.cursor = 'pointer'; } }}
      onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}>
      {!card && (<>
        <mesh position={[0, 0, -0.04]}><boxGeometry args={[w + 0.34, h + 0.34, 0.14]} /><meshStandardMaterial color="#d9ae52" metalness={0.85} roughness={0.3} emissive="#5a3a00" emissiveIntensity={0.5} /></mesh>
        <mesh position={[0, 0, 0.02]}><boxGeometry args={[w + 0.1, h + 0.1, 0.12]} /><meshStandardMaterial color="#3a1020" /></mesh>
      </>)}
      {card && <mesh position={[0, 0, -0.08]}><planeGeometry args={[w * 1.55, h * 1.9]} /><meshBasicMaterial map={glowTexture()} color="#ff6f9f" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>}
      <mesh position={[0, 0, 0.09]}>
        <planeGeometry args={[w, h]} />
        {tex ? <meshBasicMaterial map={tex} toneMapped={false} transparent={card} /> : <meshBasicMaterial color="#3a1530" />}
      </mesh>
    </group>
  );
}
