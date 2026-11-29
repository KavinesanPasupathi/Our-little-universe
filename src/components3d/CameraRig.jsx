import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
// One shared camera state. Scenes call flyTo()/setShot(); the rig applies it every frame.
export const rig = { state: { px: 0, py: 3, pz: 20, lx: 0, ly: 2, lz: 0 }, tw: null, sway: 0.12 };
const conv = (s) => ({ px: s.pos[0], py: s.pos[1], pz: s.pos[2], lx: s.look[0], ly: s.look[1], lz: s.look[2] });
export function setShot(s) { rig.tw?.kill(); Object.assign(rig.state, conv(s)); }
export function flyTo(s, { duration = 2, ease = 'power2.inOut', delay = 0 } = {}) {
  rig.tw?.kill();
  rig.tw = gsap.to(rig.state, { ...conv(s), duration, ease, delay });
  return rig.tw;
}
// Wider field of view on portrait phones so more of each gallery fits on screen
export const fovFor = (aspect) => (aspect < 1 ? 72 : 58);
export function useFit() {
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  return (halfW, halfH) => { const t = Math.tan((fovFor(aspect) * Math.PI) / 360); return Math.max(halfW / (t * aspect), halfH / t); };
}
export default function CameraRig() {
  useFrame(({ camera, clock, size }) => {
    const f = fovFor(size.width / size.height);
    if (camera.fov !== f) { camera.fov = f; camera.updateProjectionMatrix(); }
    const s = rig.state, t = clock.elapsedTime;
    camera.position.set(s.px + Math.sin(t * 0.3) * rig.sway, s.py + Math.cos(t * 0.4) * rig.sway * 0.6, s.pz);
    camera.lookAt(s.lx, s.ly, s.lz);
  });
  return null;
}
