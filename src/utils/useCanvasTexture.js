import { useEffect, useState } from 'react';
import * as THREE from 'three';
import { coverTexture, ensureFonts } from './textures';
// Builds a CanvasTexture from an (async) canvas factory and disposes it on unmount.
export function useCanvasTexture(factory, deps, planeAspect) {
  const [tex, setTex] = useState(null);
  useEffect(() => {
    let alive = true, t;
    (async () => {
      await ensureFonts();
      const c = await factory();
      if (!alive) return;
      t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      if (planeAspect) coverTexture(t, planeAspect);
      setTex(t);
    })();
    return () => { alive = false; if (t) t.dispose(); };
    // eslint-disable-next-line
  }, deps);
  return tex;
}
