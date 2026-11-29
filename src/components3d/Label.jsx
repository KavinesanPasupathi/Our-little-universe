import { useCanvasTexture } from '../utils/useCanvasTexture';
import { labelCanvas } from '../utils/textures';
// Floating glowing text drawn on a canvas (no external font files needed in 3D)
export default function Label({ text, position, width = 8 }) {
  const tex = useCanvasTexture(() => labelCanvas(text), [text], 0);
  if (!tex) return null;
  return <mesh position={position}><planeGeometry args={[width, width / 8]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthWrite={false} /></mesh>;
}
