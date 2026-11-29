import { useEffect } from 'react';
import { Sparkles, Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { tier } from '../hooks/useDeviceTier';
import { rig, setShot } from '../components3d/CameraRig';
import { sfx } from '../audio/audioManager';
import SkyDome from '../components3d/SkyDome';
import Heart from '../components3d/Heart';
import Rose from '../components3d/Rose';
import Falling from '../components3d/Falling';
import Fireworks from '../components3d/Fireworks';
import HeartBurst from '../components3d/HeartBurst';

export default function Celebration() {
  useEffect(() => { rig.sway = 0; setShot({ pos: [0, 4, 18], look: [0, 3.4, 0] }); sfx.celebrate(); }, []);
  useFrame(({ clock }) => { // slow orbit around the heart
    const t = clock.elapsedTime, r = 12 + Math.max(0, 3 - t) * 2.5, s = rig.state;
    s.px = Math.sin(t * 0.16) * r; s.pz = Math.cos(t * 0.16) * r; s.py = 3.6 + Math.sin(t * 0.3) * 0.8; s.lx = 0; s.ly = 3.4; s.lz = 0;
  });
  return (
    <>
      <color attach="background" args={['#1a0828']} />
      <SkyDome top="#14052a" mid="#7a2a68" bottom="#ff8fb0" />
      <Stars radius={110} depth={40} count={tier.stars} factor={5} fade speed={1.5} />
      <ambientLight intensity={0.7} color="#ffc7dc" />
      <pointLight position={[0, 4, 0]} color="#ff4f7b" intensity={220} distance={30} decay={2} />
      <pointLight position={[0, 9, 6]} color="#ffd9a0" intensity={90} distance={30} decay={2} />
      <mesh position={[0, -0.1, 0]}><cylinderGeometry args={[9, 9.6, 0.2, 40]} /><meshStandardMaterial color="#4a1030" roughness={0.3} metalness={0.2} /></mesh>
      <Heart position={[0, 3.4, 0]} scale={3} spin={0.5} pulse={0.1} glow={1.1} />
      <HeartBurst count={tier.heartPts} size={7} position={[0, 3.6, 0]} />
      {Array.from({ length: tier.low ? 6 : 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <Rose key={i} position={[Math.sin(a) * 6.5, 0.5, Math.cos(a) * 6.5]} scale={1.8} />; })}
      <Fireworks bursts={tier.bursts} n={tier.burstN} />
      <Falling count={tier.petals} area={[22, 14, 22]} center={[0, 0, 0]} speed={0.8} />
      <Falling count={tier.confetti} kind="confetti" colors={['#ff6f9f', '#ffd27a', '#b99be0', '#ffffff', '#ff4f7b']} area={[22, 16, 22]} center={[0, 0, 0]} speed={1.4} />
      <Sparkles count={tier.sparkles * 2} scale={[20, 12, 20]} size={6} speed={0.6} color="#ffe2a6" position={[0, 5, 0]} />
    </>
  );
}
