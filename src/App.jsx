import { Component, Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { useStory } from './store/useStory';
import { tier, webglSupported } from './hooks/useDeviceTier';
import CameraRig from './components3d/CameraRig';
import Entrance from './scenes/Entrance';
import Museum from './scenes/Museum';
import Corridor from './scenes/Corridor';
import ProposalRoom from './scenes/ProposalRoom';
import Celebration from './scenes/Celebration';
import Fade from './ui/Fade';
import LoadingScreen from './ui/LoadingScreen';
import EntranceOverlay from './ui/EntranceOverlay';
import GalleryNav, { changeGallery } from './ui/GalleryNav';
import PhotoModal from './ui/PhotoModal';
import CorridorText from './ui/CorridorText';
import ProposalOverlay from './ui/ProposalOverlay';
import CelebrationOverlay from './ui/CelebrationOverlay';
import MusicToggle from './ui/MusicToggle';
import MenuButton from './ui/MenuButton';
import WebGLFallback from './ui/WebGLFallback';

class Boundary extends Component { // any 3D crash -> show the 2D story instead of a blank screen
  state = { err: false };
  static getDerivedStateFromError() { return { err: true }; }
  componentDidCatch(e) { console.error(e); }
  render() { return this.state.err ? <WebGLFallback /> : this.props.children; }
}
const supported = webglSupported();

export default function App() {
  const phase = useStory((s) => s.phase), lost = useStory((s) => s.webglError);
  const down = useRef(null);
  if (!supported || lost) return <WebGLFallback />;
  // Swipe left/right to walk between galleries
  const onDown = (e) => { down.current = { x: e.clientX, y: e.clientY }; };
  const onUp = (e) => {
    const d = down.current; down.current = null; if (!d || useStory.getState().phase !== 'museum') return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 60) changeGallery(useStory.getState().galleryIndex + (dx < 0 ? 1 : -1));
  };
  return (
    <Boundary>
      <div className="app" onPointerDown={onDown} onPointerUp={onUp}>
        <Canvas className="canvas" dpr={[1, tier.dpr]} camera={{ fov: 58, near: 0.1, far: 400, position: [0, 3, 22] }}
          gl={{ antialias: !tier.low, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); useStory.setState({ webglError: true }); })}>
          <Suspense fallback={null}>
            <CameraRig />
            {(phase === 'loading' || phase === 'entrance') && <Entrance />}
            {phase === 'museum' && <Museum />}
            {phase === 'corridor' && <Corridor />}
            {phase === 'proposal' && <ProposalRoom />}
            {phase === 'celebration' && <Celebration />}
          </Suspense>
        </Canvas>
        <div className="ui">
          <EntranceOverlay /><GalleryNav /><PhotoModal /><CorridorText /><ProposalOverlay /><CelebrationOverlay />
          <MenuButton /><MusicToggle />
        </div>
        <Fade />
        <LoadingScreen />
      </div>
    </Boundary>
  );
}
