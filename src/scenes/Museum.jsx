import { useEffect, useRef } from 'react';
import { Sparkles } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import content from '../config/content';
import { useStory } from '../store/useStory';
import { tier } from '../hooks/useDeviceTier';
import { flyTo, rig, setShot, useFit } from '../components3d/CameraRig';
import { sfx } from '../audio/audioManager';
import Frame from '../components3d/Frame';
import Label from '../components3d/Label';
import { cardCanvas, dreamCanvas, loadPhoto } from '../utils/textures';

export const SPACING = 18; // distance between galleries along X
// Where every item sits inside a gallery, and what the camera should frame.
export function layoutFor(g) {
  const n = g.items.length;
  if (g.type === 'reasons') {
    const items = g.items.map((_, i) => ({ x: (i % 2 - 0.5) * 2.9, y: 4.3 - Math.floor(i / 2) * 1.8, z: -3, w: 2.5, h: 1.45 }));
    return { items, halfW: 3.0, halfH: 2.9, y: 2.6, z: -3 };
  }
  const gap = n > 3 ? 2.3 : 2.45;
  const items = g.items.map((_, i) => ({ x: (i - (n - 1) / 2) * gap, y: 2.5, z: -5.8, w: 2, h: 2.6 }));
  return { items, halfW: ((n - 1) * gap + 2.4) / 2 + 0.3, halfH: 3.0, y: 2.5, z: -5.8 };
}

function Hall() {
  const L = SPACING * content.galleries.length, cx = L / 2 - SPACING / 2;
  return (
    <group>
      <mesh position={[cx, -0.1, 8]}><boxGeometry args={[L + 14, 0.2, 34]} /><meshStandardMaterial color="#3a0f2a" roughness={0.35} metalness={0.2} /></mesh>
      <mesh position={[cx, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[L + 14, 5]} /><meshStandardMaterial color="#8a2556" roughness={0.6} /></mesh>
      <mesh position={[cx, 4, -6.4]}><boxGeometry args={[L + 14, 9, 0.4]} /><meshStandardMaterial color="#4b1233" roughness={0.8} /></mesh>
      <mesh position={[cx, 0.35, -6.15]}><boxGeometry args={[L + 14, 0.7, 0.2]} /><meshStandardMaterial color="#e3b963" metalness={0.8} roughness={0.35} /></mesh>
      <mesh position={[cx, 8.6, 8]}><boxGeometry args={[L + 14, 0.4, 34]} /><meshStandardMaterial color="#2b0a1f" /></mesh>
      {Array.from({ length: content.galleries.length + 1 }, (_, k) => {
        const x = k * SPACING - SPACING / 2;
        return (
          <group key={k} position={[x, 0, 0]}>
            {[-5.4, 6.5].map((z) => <mesh key={z} position={[0, 4.2, z]}><cylinderGeometry args={[0.45, 0.55, 8.4, 12]} /><meshStandardMaterial color="#f6e6ea" roughness={0.4} emissive="#ffb8d0" emissiveIntensity={0.08} /></mesh>)}
            <mesh position={[0, 8.2, 0.5]}><boxGeometry args={[0.6, 0.5, 14]} /><meshStandardMaterial color="#e3b963" metalness={0.8} roughness={0.35} /></mesh>
          </group>
        );
      })}
    </group>
  );
}

function Gallery({ g, gi, active, onSelect }) {
  const X = gi * SPACING, L = layoutFor(g);
  const disabled = !!active;
  return (
    <group position={[X, 0, 0]}>
      <pointLight position={[0, 6, -1]} color="#ffd9a8" intensity={140} distance={30} decay={2} />
      <Label text={`${String(gi + 1).padStart(2, '0')}  ·  ${g.title}`} position={[0, 5.9, -5.9]} width={9.5} />
      <Sparkles count={tier.low ? 18 : 40} scale={[12, 6, 10]} size={4} speed={0.3} color="#ffe2a6" position={[0, 3.2, -2]} />
      {g.items.map((item, i) => {
        const p = L.items[i], pos = [p.x, p.y, p.z], sel = () => { sfx.pop(); onSelect(i); };
        if (g.type === 'photos') return <Frame key={i} position={pos} size={[p.w, p.h]} factory={() => loadPhoto(item.src)} deps={[item.src]} onSelect={sel} disabled={disabled} />;
        if (g.type === 'dreams') return <Frame key={i} position={pos} size={[p.w, p.h]} factory={() => item.src ? loadPhoto(item.src) : dreamCanvas(item)} deps={[item.src, item.title, item.kind]} onSelect={sel} disabled={disabled} />;
        return (
          <Float key={i} speed={1.4} floatIntensity={0.6} rotationIntensity={0.15}>
            <Frame card position={pos} size={[p.w, p.h]} factory={() => cardCanvas(item.text)} deps={[item.text]} onSelect={sel} disabled={disabled} />
          </Float>
        );
      })}
    </group>
  );
}

export default function Museum() {
  const gi = useStory((s) => s.galleryIndex), active = useStory((s) => s.active), setActive = useStory((s) => s.setActive);
  const aspect = useThree((s) => s.size.width / s.size.height), fit = useFit(), first = useRef(true);
  useEffect(() => {
    rig.sway = 0.1;
    const g = content.galleries[gi], L = layoutFor(g), X = gi * SPACING;
    if (active && active.g === gi) { // zoom to the chosen photo (shifted so the message card fits below it)
      const it = L.items[active.i], d = Math.max(fit(it.w / 2 + 0.35, it.h / 2 + 0.9), 3.2);
      flyTo({ pos: [X + it.x, it.y - 0.8, it.z + d], look: [X + it.x, it.y - 0.8, it.z] }, { duration: 1.3 });
    } else {
      const d = Math.min(Math.max(fit(L.halfW, L.halfH), 5.5), 22), shot = { pos: [X, L.y, L.z + d], look: [X, L.y, L.z] };
      if (first.current) { first.current = false; setShot({ pos: [X, L.y + 1, L.z + d + 12], look: shot.look }); flyTo(shot, { duration: 2.6 }); }
      else flyTo(shot, { duration: 1.8 });
    }
    // eslint-disable-next-line
  }, [gi, active, aspect]);
  return (
    <>
      <color attach="background" args={['#1a0714']} />
      <fog attach="fog" args={['#1a0714', 30, 110]} />
      <ambientLight intensity={0.45} color="#ffd1e3" />
      <hemisphereLight args={['#ffc7dc', '#3a1030', 0.8]} />
      <Hall />
      {content.galleries.map((g, i) => <Gallery key={i} g={g} gi={i} active={active} onSelect={(idx) => setActive({ g: i, i: idx })} />)}
    </>
  );
}
