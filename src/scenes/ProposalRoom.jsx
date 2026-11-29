import { useEffect, useRef } from 'react';
import { Sparkles, Stars } from '@react-three/drei';
import content, { allPhotos } from '../config/content';
import { tier } from '../hooks/useDeviceTier';
import { flyTo, rig, setShot } from '../components3d/CameraRig';
import { sfx } from '../audio/audioManager';
import Frame from '../components3d/Frame';
import Heart from '../components3d/Heart';
import Rose from '../components3d/Rose';
import Candle from '../components3d/Candle';
import FairyLights from '../components3d/FairyLights';
import Falling from '../components3d/Falling';
import { loadPhoto } from '../utils/textures';

const R = 11;
export default function ProposalRoom() {
  const photos = allPhotos().slice(0, tier.low ? 5 : 7);
  useEffect(() => { // slow glide to the centre of the room
    rig.sway = 0.08; sfx.chime();
    setShot({ pos: [0, 2.6, 8.8], look: [0, 3, -4] });
    flyTo({ pos: [0, 2.1, 4.4], look: [0, 2.9, -5] }, { duration: 14, ease: 'power1.inOut' });
  }, []);
  const ring = (n, r, f) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return f(Math.sin(a) * r, -Math.cos(a) * r, a, i); });
  return (
    <>
      <color attach="background" args={['#14050f']} />
      <fog attach="fog" args={['#14050f', 18, 60]} />
      <Stars radius={70} depth={30} count={tier.low ? 600 : 1500} factor={4} fade />
      <ambientLight intensity={0.5} color="#ffc7dc" />
      <hemisphereLight args={['#ffc0d8', '#2a0a20', 0.6]} />
      <pointLight position={[0, 4.5, -6]} color="#ff3d6e" intensity={140} distance={26} decay={2} />
      <pointLight position={[0, 5, 0]} color="#ffd9a0" intensity={90} distance={22} decay={2} />

      {/* room shell */}
      <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[R, R, 0.2, 40]} /><meshStandardMaterial color="#4a1030" roughness={0.25} metalness={0.25} /></mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[6.6, 6.8, 48]} /><meshBasicMaterial color="#e3b963" /></mesh>
      <mesh position={[0, 4.5, 0]}><cylinderGeometry args={[R, R, 9, 40, 1, true]} /><meshStandardMaterial color="#3a0f2a" side={1} roughness={0.9} /></mesh>

      {/* central platform */}
      <mesh position={[0, 0.1, -1]}><cylinderGeometry args={[2.7, 2.9, 0.2, 32]} /><meshStandardMaterial color="#f6dce6" roughness={0.4} /></mesh>
      <mesh position={[0, 0.3, -1]}><cylinderGeometry args={[2.1, 2.3, 0.2, 32]} /><meshStandardMaterial color="#e3b963" metalness={0.85} roughness={0.28} emissive="#5a3a00" emissiveIntensity={0.4} /></mesh>

      {/* the great heart */}
      <Heart position={[0, 4.6, -6.5]} scale={4.2} spin={0.25} pulse={0.08} glow={0.9} />
      <Sparkles count={tier.sparkles} scale={[14, 8, 14]} size={5} speed={0.35} color="#ffd9a0" position={[0, 4, -1]} />

      {/* roses, candles, lights */}
      {ring(tier.roses, 4.1, (x, z, a, i) => <Rose key={i} position={[x, 0.45, z - 1]} scale={1.6} rotation={[0, a, 0.1]} color={i % 3 ? '#c8102e' : '#ff3d6e'} />)}
      {ring(tier.candles, 7.6, (x, z, a, i) => <Candle key={i} position={[x, 0, z]} light={i % 5 === 0} h={0.5 + (i % 3) * 0.2} />)}
      {ring(6, 3.3, (x, z, a, i) => <Candle key={i} position={[x, 0.4, z - 1]} h={0.3} />)}
      <FairyLights radius={R - 0.2} swags={6} perSwag={tier.low ? 12 : 18} />
      <Falling count={tier.petals} area={[18, 9, 18]} center={[0, 0, 0]} speed={0.7} />

      {/* photographs around the wall, facing the centre */}
      {photos.map((p, i) => {
        const th = ((i - (photos.length - 1) / 2) / photos.length) * 2.2;
        return <Frame key={i} size={[1.5, 2]} disabled position={[Math.sin(th) * (R - 0.6), 3.2, -Math.cos(th) * (R - 0.6)]} rotation={[0, -th, 0]} factory={() => loadPhoto(p.src)} deps={[p.src]} />;
      })}
    </>
  );
}
