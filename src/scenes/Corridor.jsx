import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Sparkles } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import content, { allPhotos } from '../config/content';
import { useStory } from '../store/useStory';
import { tier } from '../hooks/useDeviceTier';
import { flyTo, rig, setShot } from '../components3d/CameraRig';
import { sfx } from '../audio/audioManager';
import Frame from '../components3d/Frame';
import Heart from '../components3d/Heart';
import Falling from '../components3d/Falling';
import { loadPhoto } from '../utils/textures';

const LEN = 72, STEP = 4.6; // corridor length, seconds per message

export default function Corridor() {
  const doors = useStory((s) => s.doorsOpen);
  const L = useRef(), R = useRef(), lamp = useRef();
  const photos = allPhotos().slice(0, 8);
  useEffect(() => { // the whole sequence: camera glides forward while messages appear
    rig.sway = 0.06;
    const msgs = content.corridorMessages, dur = msgs.length * STEP, { setState, getState } = useStory;
    setShot({ pos: [0, 1.7, 6], look: [0, 1.7, -12] }); sfx.whoosh();
    const tl = gsap.timeline();
    tl.add(() => flyTo({ pos: [0, 1.7, -LEN + 12], look: [0, 1.7, -LEN] }, { duration: dur, ease: 'none' }), 0);
    msgs.forEach((_, i) => tl.call(() => { setState({ corridorStep: i }); if (i) sfx.chime(); }, null, 0.4 + i * STEP));
    tl.call(() => { setState({ doorsOpen: true }); sfx.whoosh(); }, null, dur - 1);
    tl.call(() => flyTo({ pos: [0, 1.7, -LEN - 12], look: [0, 1.9, -LEN - 30] }, { duration: 3.2, ease: 'power1.in' }), null, dur);
    tl.call(() => getState().go('proposal', 1000), null, dur + 2.4);
    return () => tl.kill();
  }, []);
  useFrame(({ camera }, dt) => {
    lamp.current.position.set(0, 3, camera.position.z - 4);
    const k = Math.min(1, dt * 2), a = doors ? 1.5 : 0;
    L.current.rotation.y += (a - L.current.rotation.y) * k; R.current.rotation.y += (-a - R.current.rotation.y) * k;
  });
  const lights = Array.from({ length: 12 }, (_, i) => -4 - i * 6);
  return (
    <>
      <color attach="background" args={['#1a0714']} />
      <fog attach="fog" args={['#1a0714', 8, 46]} />
      <ambientLight intensity={0.55} color="#ffd1e3" />
      <hemisphereLight args={['#ffc7dc', '#3a1030', 0.7]} />
      <pointLight ref={lamp} color="#ffd2a0" intensity={50} distance={24} decay={2} />
      {/* tunnel */}
      <mesh position={[0, -0.05, -LEN / 2]}><boxGeometry args={[6, 0.1, LEN + 10]} /><meshStandardMaterial color="#4a1236" roughness={0.4} metalness={0.2} /></mesh>
      <mesh position={[0, 0.02, -LEN / 2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.6, LEN + 10]} /><meshStandardMaterial color="#a02a62" /></mesh>
      <mesh position={[0, 5, -LEN / 2]}><boxGeometry args={[6, 0.1, LEN + 10]} /><meshStandardMaterial color="#2b0a1f" /></mesh>
      {[-3, 3].map((x) => <mesh key={x} position={[x, 2.5, -LEN / 2]}><boxGeometry args={[0.1, 5, LEN + 10]} /><meshStandardMaterial color="#5b1740" /></mesh>)}
      {[-2.9, 2.9].map((x) => <mesh key={x} position={[x, 3.5, -LEN / 2]}><boxGeometry args={[0.1, 0.08, LEN + 10]} /><meshBasicMaterial color="#ffd27a" toneMapped={false} /></mesh>)}
      {lights.map((z, i) => <mesh key={i} position={[i % 2 ? 2.7 : -2.7, 3.2, z]}><sphereGeometry args={[0.14, 8, 8]} /><meshBasicMaterial color="#ffd98a" toneMapped={false} /></mesh>)}
      {/* floating photographs */}
      {photos.map((p, i) => (
        <Frame key={i} size={[1.3, 1.7]} position={[i % 2 ? 2.7 : -2.7, 2, -8 - i * 8]} rotation={[0, i % 2 ? -Math.PI / 2 + 0.25 : Math.PI / 2 - 0.25, 0]} disabled factory={() => loadPhoto(p.src)} deps={[p.src]} />
      ))}
      {/* slowly rotating hearts */}
      {Array.from({ length: 10 }, (_, i) => <Heart key={i} position={[Math.sin(i * 2.1) * 1.4, 3.6 + (i % 3) * 0.3, -6 - i * 6.5]} scale={0.5} spin={0.7 + (i % 3) * 0.3} />)}
      <Falling count={tier.petals} area={[5, 5, LEN]} center={[0, 0, -LEN / 2]} />
      <Sparkles count={tier.sparkles} scale={[5, 4, LEN]} size={4} speed={0.3} color="#ffe2a6" position={[0, 2.5, -LEN / 2]} />
      {/* doors to the proposal room */}
      <group position={[0, 0, -LEN]}>
        <mesh position={[0, 2.5, -0.6]}><planeGeometry args={[7, 6]} /><meshBasicMaterial color="#fff0cc" toneMapped={false} /></mesh>
        <group ref={L} position={[-3, 0, 0]}><mesh position={[1.5, 2.5, 0]}><boxGeometry args={[3, 5, 0.15]} /><meshStandardMaterial color="#7a1f4d" metalness={0.4} roughness={0.35} /></mesh></group>
        <group ref={R} position={[3, 0, 0]}><mesh position={[-1.5, 2.5, 0]}><boxGeometry args={[3, 5, 0.15]} /><meshStandardMaterial color="#7a1f4d" metalness={0.4} roughness={0.35} /></mesh></group>
        <pointLight position={[0, 2.5, 1.5]} color="#fff0cc" intensity={doors ? 160 : 30} distance={20} decay={2} />
      </group>
    </>
  );
}
