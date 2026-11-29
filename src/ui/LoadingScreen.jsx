import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import content, { allPhotos } from '../config/content';
import { useStory } from '../store/useStory';
import { audio } from '../audio/audioManager';
import { ensureFonts, loadPhoto } from '../utils/textures';

export default function LoadingScreen() {
  const phase = useStory((s) => s.phase);
  const [p, setP] = useState(0), [ready, setReady] = useState(false);
  useEffect(() => { // preload photos + fonts, report progress
    const srcs = [...new Set(allPhotos().map((x) => x.src))], total = srcs.length + 1; let done = 0;
    const tick = () => { done++; setP(done / total); if (done >= total) setTimeout(() => setReady(true), 500); };
    srcs.forEach((s) => loadPhoto(s).then(tick)); ensureFonts().then(tick);
    const safety = setTimeout(() => setReady(true), 9000); return () => clearTimeout(safety);
  }, []);
  // The first tap also unlocks audio (browsers block sound before a tap)
  const begin = (withMusic) => { audio.begin(withMusic); useStory.setState({ phase: 'entrance' }); };
  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div className="loading" exit={{ opacity: 0, transition: { duration: 1 } }}>
          <Heart className="beat" size={54} fill="#ff7aa8" color="#ff7aa8" />
          <h1 className="load-title">Our Little Universe</h1>
          <p className="load-sub">{ready ? `Made for ${content.herName}` : 'Gathering our memories…'}</p>
          {!ready ? (
            <div className="bar" role="progressbar" aria-valuenow={Math.round(p * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${Math.max(6, p * 100)}%` }} /></div>
          ) : (
            <motion.div className="choices" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <button className="btn primary" onClick={() => begin(true)}>Begin with music ♪</button>
              <button className="btn ghost" onClick={() => begin(false)}>Begin without music</button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
