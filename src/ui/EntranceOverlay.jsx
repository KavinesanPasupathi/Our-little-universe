import { AnimatePresence, motion } from 'framer-motion';
import content from '../config/content';
import { useStory } from '../store/useStory';
import { flyTo } from '../components3d/CameraRig';
import { sfx } from '../audio/audioManager';

export default function EntranceOverlay() {
  const phase = useStory((s) => s.phase), entering = useStory((s) => s.entering);
  const enter = () => { // camera travels to the gate, doors swing open, then we fade into the museum
    useStory.setState({ entering: true, doorsOpen: true }); sfx.whoosh(); sfx.chime();
    flyTo({ pos: [0, 2.4, 3], look: [0, 2.4, -4] }, { duration: 2.8, ease: 'power2.in' });
    setTimeout(() => useStory.getState().go('museum', 900), 2300);
  };
  return (
    <AnimatePresence>
      {phase === 'entrance' && !entering && (
        <motion.div className="entrance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.6 } }} transition={{ delay: 0.5, duration: 1.8 }}>
          <div className="entrance-top">
            <h1 className="title">Welcome to Our Little Universe ❤️</h1>
            <p className="sub">A little world I created just for you.</p>
            <p className="her-name">{content.herName}</p>
          </div>
          <button className="btn primary big" onClick={enter}>ENTER OUR WORLD</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
